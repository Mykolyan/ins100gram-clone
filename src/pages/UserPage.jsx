import { useParams } from "react-router-dom";
import Post from "../components/Post.jsx";

function UserPage({ posts, onDelete, likes, onLike }) {
    const { name } = useParams();
    const userPosts = posts.filter(post => post.name === name);

    if (userPosts.length === 0) {
        return <p>No such User</p>;
    }

    return (
        <div>
            <h2>Posts by {name}</h2>
            {userPosts.map((post) => (
                <Post
                    key={post.id}
                    name={post.name}
                    img={post.img}
                    caption={post.caption}
                    onDelete={() => onDelete(post.id)}
                    likes={likes}
                    onLike={onLike}
                />
            ))}
        </div>
    );
}

export default UserPage;