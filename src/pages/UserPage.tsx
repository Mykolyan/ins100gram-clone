import { useParams } from "react-router-dom";
import PostList from "../components/PostList";
import type { PostData } from "../types";

interface UserPageProps {
    posts: PostData[];
    loading: boolean;
    error: string | null;
    onDelete: (id: number) => void;
    onLike: (id: number) => void;
}

function UserPage({ posts, onDelete, onLike, loading, error }: UserPageProps) {
    const { name } = useParams();
    const userPosts = posts.filter(post => post.name === name);

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (userPosts.length === 0) {
        return <p>No such User</p>;
    }

    return (
        <div>
            <h2>Posts by {name}</h2>
            <PostList
                posts={userPosts}
                onDelete={onDelete}
                onLike={onLike}
            />
        </div>
    );
}

export default UserPage;