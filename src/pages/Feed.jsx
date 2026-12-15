import { useState } from "react";
import Post from "../components/Post.jsx";

function Feed({ posts, loading, error, onAddPost, onDelete, likes, onLike }) {
    const [name, setName] = useState("");
    const [caption, setCaption] = useState("");


    function handleSubmit(event) {
        event.preventDefault();

        if (name.trim() === "" || caption.trim() === "") {
            return
        }

        const id = Date.now();
        onAddPost({
            name: name,
            caption: caption,
            img: `https://picsum.photos/400?random=${id}`,
            id: id,
        });
        setName("");
        setCaption("");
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
                    onDelete= {() => onDelete(post.id)}
                    likes={likes}
                    onLike={onLike}
                />
            ))}
        </div>
    )
}

export default Feed;