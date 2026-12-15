import { useState } from "react";
import PostList from "../components/PostList.jsx";

function Feed({ posts, loading, error, onAddPost, onDelete, onLike }) {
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
            likes: 0,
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

                <PostList
                    posts={posts}
                    onDelete={onDelete}
                    onLike={onLike}
                />

        </div>
    )
}

export default Feed;