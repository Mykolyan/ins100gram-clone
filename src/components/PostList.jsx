import Post from "./Post.jsx";

function PostList({ posts, onDelete, onLike }) {
    return (
        <div>
            {posts.map((post) => (
                <Post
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