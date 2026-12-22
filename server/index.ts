import express from "express";
import type { Request, Response } from "express";
import pg from "pg";

const app = express();

const pool = new pg.Pool({
    host: "localhost",
    port: 5432,
    user: "postgres",
    password: process.env.DB_PASSWORD,
    database: "ins100gram",
});

app.use(express.json());

const PORT = 3001;

interface Post {
    id: number;
    name: string;
    likes: number;
    img: string;
    caption: string;
}

let posts: Post[] = [
    {
        id: 1,
        name: "Alice",
        likes: 12,
        img: "https://picsum.photos/id/10/600/400",
        caption: "Morning in the forest",
    },
    {
        id: 2,
        name: "Bob",
        likes: 34,
        img: "https://picsum.photos/id/20/600/400",
        caption: "Coffee and code",
    },
    {
        id: 3,
        name: "Carol",
        likes: 7,
        img: "https://picsum.photos/id/30/600/400",
        caption: "Weekend trip to the mountains",
    },
];

app.get("/posts", async (req: Request, res: Response) => {
    try {
        const result = await pool.query("SELECT * FROM posts ORDER BY id");
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database error" });
    }
});

app.post("/posts", async (req: Request, res: Response) => {
    const { name, caption } = req.body ?? {};
    if (!name || !caption) {
        res.status(400).json({ error: "name and caption are required" });
        return;
    }
    try {
        // id генерирует база, поэтому для img берём уникальное число из времени
        const img = `https://picsum.photos/400?random=${Date.now()}`;
        const result = await pool.query(
            "INSERT INTO posts (name, caption, img) VALUES ($1, $2, $3) RETURNING *",
            [name, caption, img]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database error" });
    }
});

app.delete("/posts/:id", async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const result = await pool.query("DELETE FROM posts WHERE id = $1", [id]);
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

app.patch("/posts/:id/like", async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const result = await pool.query(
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