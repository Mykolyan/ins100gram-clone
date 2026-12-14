import {useEffect, useState} from "react";
import Post from "../components/Post.jsx";

function Feed() {
    const [posts, setPosts] = useState([]);
    const [name, setName] = useState("");
    const [caption, setCaption] = useState("");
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
                }
            )))).catch((err) => setError(err.message))
            .finally(() => setLoading(false))
    }, []);

    function handleSubmit(event) {
        event.preventDefault();

        if (name.trim() === "" || caption.trim() === "") {
            return
        }

        const id = Date.now();
        const newPost = {
            name: name,
            caption: caption,
            img: `https://picsum.photos/400?random=${id}`,
            id: id,
        }

        setPosts([newPost, ...posts]);
        setName("");
        setCaption("");
    }

    function handleDelete(id) {
        const deleted = posts.filter((post) => post.id !== id);

        setPosts(deleted);
    }

    return (
        <div>
            <h1>Ins100Gram</h1>
            <form className='form'  onSubmit={handleSubmit}>
                <input
                    type='text'
                    placeholder='Post Name'
                    value={name}
                    onChange={event => setName(event.target.value)}
                /> <br/> <br/>
                <input
                    type='text'
                    placeholder='Caption'
                    value={caption}
                    onChange={event => setCaption(event.target.value)}
                />
                <br/>
                <br/>
                <button type='submit'>Submit</button>
            </form>

            {loading && <p>Loading...</p>}
            { error ?  <p>{error}</p> : null }

            {posts.map((post) => (
                <Post
                    key={post.id}
                    name={post.name}
                    img={post.img}
                    caption={post.caption}
                    onDelete= {() => handleDelete(post.id)}
                />
            ))}
        </div>
    )
}

export default Feed;