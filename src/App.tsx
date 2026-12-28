import Feed from "./pages/Feed";
import Profile from "./pages/Profile";
import UserPage from "./pages/UserPage";
import NotFound from "./components/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import {authHeaders, clearToken, getToken} from "./auth";
import { Link, Routes, Route } from "react-router-dom";
import {useState, useEffect} from "react";
import type {PostData} from "./types";
import {isPostData} from "./types";

function App() {
    const [posts, setPosts] = useState<PostData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [loggedIn, setLoggedIn] = useState(() => getToken() !== null);

    function handleLogin() {
        setError(null);
        setLoggedIn(true);
    }

    function handleLogout() {
        clearToken();
        setError(null);
        setLoggedIn(false);
    }

    // 401 значит, что токена нет или он просрочен: выходим и просим войти снова
    function handleFailure(action: string, status: number) {
        if (status === 401) {
            handleLogout();
            setError(action + " failed: please log in");
        } else {
            setError(action + " failed: " + status);
        }
    }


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


    async function handleAddPost(caption: string): Promise<boolean> {
        setError(null);
        try {
            const response = await fetch("http://localhost:3001/posts", {
                method: "POST",
                headers: {"Content-Type": "application/json", ...authHeaders()},
                body: JSON.stringify({caption}),
            });
            if (!response.ok) {
                handleFailure("Add", response.status);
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
                headers: authHeaders(),
            });
            if (!response.ok) {
                handleFailure("Delete", response.status);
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
                headers: authHeaders(),
            });
            if (!response.ok) {
                handleFailure("Like", response.status);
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
            {loggedIn ? (
                <button type="button" onClick={handleLogout}>Log out</button>
            ) : (
                <>
                    <Link to="/login">Log in</Link>
                    <Link to="/register">Sign up</Link>
                </>
            )}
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
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register onLogin={handleLogin} />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </div>

     )
}

export default App;
