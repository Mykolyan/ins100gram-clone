import Post from "./Post";
import type {PostData} from "../types";

interface PostListProps {
    posts: PostData[];
    onLike: (id: number) => void;
    onDelete: (id: number) => void;
}

function PostList({ posts, onDelete, onLike }: PostListProps) {
    return (
        <div>
            {posts.map((post) => (
                <Post
                    id={post.id}
                    key={post.id}
                    name={post.name}
                    img={post.img}
                    caption={post.caption}
                    onDelete={() => onDelete(post.id)}
                    likes={post.likes}
                    onLike={() =>onLike(post.id)}
                />
            ))}
        </div>
    );
}

export default PostList;