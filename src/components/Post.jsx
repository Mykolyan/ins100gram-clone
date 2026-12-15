import {NavLink} from "react-router-dom";

function Post({ name, img, caption, onDelete, likes, onLike}) {

    return (
        <div>
            <NavLink to={"/user/" + name}>
                <h3>{name}</h3>
            </NavLink>
            <img src={img} alt="photo image" />
            <p>{caption}</p>
            <button onClick={onLike}>Like</button>
            <p> likes: {likes}</p>
            <button onClick={onDelete}>delete</button>
        </div>
    )
}

export default Post;