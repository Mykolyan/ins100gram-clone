import Feed from "./pages/Feed";
import Profile from "./pages/Profile";
import UserPage from "./pages/UserPage";
import NotFound from "./components/NotFound";
import { Link, Routes, Route } from "react-router-dom";
import {useState, useEffect} from "react";
import type {PostData} from "./types";
import {isPostData} from "./types";

function App() {
    const [posts, setPosts] = useState<PostData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        fetch("http://localhost:3001/posts")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Load error: " + response.status);
                }
                return response.json();
            })
            .then((data: unknown) => {
                if (!Array.isArray(data) || !data.every(isPostData)) {
                    throw new Error("Bad data from server");
                }
                setPosts(data)
            })
            .catch((err: Error) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);


    async function handleAddPost(name: string, caption: string): Promise<boolean> {
        setError(null);
        try {
            const response = await fetch("http://localhost:3001/posts", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({name, caption}),
            });
            if (!response.ok) {
                setError("Add failed: " + response.status);
                return false;
            }
            const created: unknown = await response.json();
            if (!isPostData(created)) {
                setError("Bad data from server");
                return false;
            }
            setPosts((prev) => [...prev, created]);
            return true;
        } catch {
            setError("Add failed: server is unavailable");
            return false;
        }
    }

    async function handleDelete(id: number) {
        setError(null);
        try {
            const response = await fetch("http://localhost:3001/posts/" + id, {
                method: "DELETE",
            });
            if (!response.ok) {
                setError("Delete failed: " + response.status);
                return;
            }
            setPosts((prev) => prev.filter((post) => post.id !== id));
        } catch {
            setError("Delete failed: server is unavailable");
        }
    }

    async function handleLike(id: number) {
        setError(null);
        try {
            const response = await fetch("http://localhost:3001/posts/" + id + "/like", {
                method: "PATCH",
            });
            if (!response.ok) {
                setError("Like failed: " + response.status);
                return;
            }
            const updated: unknown = await response.json();
            if (!isPostData(updated)) {
                setError("Bad data from server");
                return;
            }
            setPosts((prev) => prev.map((post) => (post.id === id ? updated : post)));
        } catch {
            setError("Like failed: server is unavailable");
        }
    }

 return (
    <div>
        <nav>
            <Link to="/">Feed</Link>
            <Link to='/profile'>Profile</Link>
        </nav>

        <Routes>
            <Route path='/' element={<Feed
                posts={posts}
                loading={loading}
                error={error}
                onAddPost={handleAddPost}
                onDelete={handleDelete}
                onLike={handleLike}
            />} />
            <Route path='/profile' element={<Profile/>} />
            <Route path="/user/:name" element={<UserPage
                posts={posts}
                loading={loading}
                error={error}
                onLike={handleLike}
                onDelete={handleDelete}
            />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </div>

     )
}

export default App;
