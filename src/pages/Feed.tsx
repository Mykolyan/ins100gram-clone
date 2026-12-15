import { useState } from "react";
import type { FormEvent } from "react";
import PostList from "../components/PostList";
import type { PostData } from "../types";

interface FeedProps {
    posts: PostData[];
    loading: boolean;
    error: string | null;
    onAddPost: (post: PostData) => void;
    onDelete: (id: number) => void;
    onLike: (id: number) => void;
}

function Feed({ posts, loading, error, onAddPost, onDelete, onLike }: FeedProps) {
    const [name, setName] = useState("");
    const [caption, setCaption] = useState("");


    function handleSubmit(event: FormEvent<HTMLFormElement>) {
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