import express from "express";
import type { Request, Response } from "express";

const app = express();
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

app.get("/posts", (req: Request, res: Response) => {
    res.json(posts);
});

app.post("/posts", (req: Request, res: Response) => {
    const { name, caption } = req.body;
    if (!name || !caption) {
        res.status(400).json({ error: "name and caption are required" });
        return;
    }
    const id = posts.length ? Math.max(...posts.map((p) => p.id)) + 1 : 1;
    const newPost: Post = {
        id,
        name,
        caption,
        likes: 0,
        img: `https://picsum.photos/400?random=${id}`,
    };
    posts.push(newPost);
    res.status(201).json(newPost);
});

app.delete("/posts/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!posts.some((p) => p.id === id)) {
        res.status(404).json({ error: "Not found" });
        return;
    }
    posts = posts.filter((p) => p.id !== id);
    res.status(204).send();
});

app.patch("/posts/:id/like", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const post = posts.find((p) => p.id === id);
    if (!post) {
        res.status(404).json({ error: "Not found" });
        return;
    }
    post.likes += 1;
    res.json(post);
});

app.listen(PORT, () => {
    console.log("Server on http://localhost:" + PORT);
});