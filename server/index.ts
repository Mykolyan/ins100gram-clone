import express from "express";
import cors from "cors";
import type { Request, Response, NextFunction } from "express";
import pg from "pg";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const app = express();

const pool = new pg.Pool({
    host: "localhost",
    port: 5432,
    user: "postgres",
    password: process.env.DB_PASSWORD,
    database: "ins100gram",
});

app.use(express.json());
app.use(cors());

const PORT = 3001;

interface Post {
    id: number;
    name: string;
    likes: number;
    img: string;
    caption: string;
}

// То, что можно отдавать клиенту: без password_hash
interface PublicUser {
    id: number;
    username: string;
}

app.post("/register", async (req: Request, res: Response) => {
    const { username, password } = req.body ?? {};

    if (typeof username !== "string" || typeof password !== "string" || !username || !password) {
        res.status(400).json({ error: "username and password are required" });
        return;
    }

    try {
        const hash = await bcrypt.hash(password, 10);
        const result = await pool.query<PublicUser>(
            "INSERT INTO users (username, password_hash) VALUES ($1, $2) RETURNING id, username",
            [username, hash]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        // 23505 — код PostgreSQL «нарушено ограничение UNIQUE»
        if (typeof error === "object" && error !== null && "code" in error && error.code === "23505") {
            res.status(409).json({ error: "Username taken" });
            return;
        }
        console.error(error);
        res.status(500).json({ error: "Database error" });
    }
});

// Строка таблицы users целиком — только для сервера, клиенту не отдаём
interface DbUser {
    id: number;
    username: string;
    password_hash: string;
}

app.post("/login", async (req: Request, res: Response) => {
    const { username, password } = req.body ?? {};

    if (typeof username !== "string" || typeof password !== "string" || !username || !password) {
        res.status(400).json({ error: "username and password are required" });
        return;
    }

    try {
        const result = await pool.query<DbUser>("SELECT * FROM users WHERE username = $1", [username]);
        const user = result.rows[0];
        if (!user) {
            res.status(401).json({ error: "Invalid credentials" });
            return;
        }

        const ok = await bcrypt.compare(password, user.password_hash);
        if (!ok) {
            res.status(401).json({ error: "Invalid credentials" });
            return;
        }

        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: "1h" });
        res.json({ token });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
});

// Пускает дальше только с валидным токеном и кладёт id пользователя в res.locals
function requireAuth(req: Request, res: Response, next: NextFunction) {
    const header = req.headers.authorization; // "Bearer eyJhbGci..."

    if (!header || !header.startsWith("Bearer ")) {
        res.status(401).json({ error: "Unauthorized" });
        return;
    }

    const token = header.slice("Bearer ".length);

    try {
        // verify проверяет подпись и срок действия, при нарушении бросает ошибку
        const payload = jwt.verify(token, process.env.JWT_SECRET!);

        if (typeof payload !== "object" || typeof payload.userId !== "number") {
            res.status(401).json({ error: "Unauthorized" });
            return;
        }

        res.locals.userId = payload.userId;
    } catch {
        res.status(401).json({ error: "Unauthorized" });
        return;
    }

    // Вне try, чтобы ошибки следующих обработчиков не превращались в 401
    next();
}

app.get("/me", requireAuth, (req: Request, res: Response) => {
    res.json({ userId: res.locals.userId });
});

app.get("/posts", async (req: Request, res: Response) => {
    try {
        const result = await pool.query<Post>("SELECT * FROM posts ORDER BY id");
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database error" });
    }
});

app.post("/posts", requireAuth, async (req: Request, res: Response) => {
    const { caption } = req.body ?? {};
    if (!caption) {
        res.status(400).json({ error: "caption is required" });
        return;
    }
    try {
        const img = `https://picsum.photos/400?random=${Date.now()}`;
        const userResult = await pool.query<{ username: string }>(
            "SELECT username FROM users WHERE id = $1",
            [res.locals.userId]
        );
        const name = userResult.rows[0]?.username;
        if (!name) {
            res.status(401).json({ error: "Unauthorized" });
            return;
        }
        const result = await pool.query<Post>(
            "INSERT INTO posts (name, caption, img, user_id) VALUES ($1, $2, $3, $4) RETURNING *",
            [name, caption, img, res.locals.userId]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database error" });
    }
});

app.delete("/posts/:id", requireAuth, async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        // Условие по user_id не даёт удалить чужой пост
        const result = await pool.query<Post>(
            "DELETE FROM posts WHERE id = $1 AND user_id = $2",
            [id, res.locals.userId]
        );
        if (result.rowCount === 0) {
            res.status(404).json({ error: "Not found" });
            return;
        }
        res.status(204).send();
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database error" });
    }
});

app.patch("/posts/:id/like", requireAuth, async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const result = await pool.query<Post>(
            "UPDATE posts SET likes = likes + 1 WHERE id = $1 RETURNING *",
            [id]
        );
        if (result.rows.length === 0) {
            res.status(404).json({ error: "Not found" });
            return;
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database error" });
    }
});

app.listen(PORT, () => {
    console.log("Server on http://localhost:" + PORT);
});