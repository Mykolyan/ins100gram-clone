import {useState} from "react";

function Post({ name, img, caption, onDelete}) {
 const [likes, setLikes] = useState(0);
function handleLike() {
    setLikes(prev => prev + 1);
}
    return (
        <div>
            <h3>{name}</h3>
            <img src={img} alt="photo image" />
            <p>{caption}</p>
            <button onClick={handleLike}>Like</button>
            <p> likes: {likes}</p>
            <button onClick={onDelete}>delete</button>
        </div>
    )
}

export default Post;