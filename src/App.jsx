import Feed from "./pages/Feed.jsx";
import Profile from "./pages/Profile.jsx";
import UserPage from "./pages/UserPage.jsx";
import NotFound from "./components/NotFound.jsx";
import { Link, Routes, Route } from "react-router-dom";
import {useState, useEffect} from "react";

function App() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts?_limit=6")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Load error: " + response.status);
                }
                return response.json();
            })
            .then((data) => setPosts(data.map((item) => (
                {
                    id: item.id,
                    name: 'user' + item.userId,
                    img: `https://picsum.photos/400?random=${item.id}`,
                    caption: item.title,
                    likes: 0,
                }
            )))).catch((err) => setError(err.message))
            .finally(() => setLoading(false))
    }, []);

    function handleAddPost(newPost) {
        setPosts((prev) => [newPost, ...prev]);
    }

    function handleDelete(id) {
        setPosts((prev) => prev.filter((post) => post.id !== id));
    }

    function handleLike(id) {
        setPosts(prev => prev.map(post =>
            post.id === id ? { ...post, likes: post.likes + 1 } : post
        ));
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
