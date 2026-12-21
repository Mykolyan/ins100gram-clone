import {NavLink} from "react-router-dom";
import type {PostData} from "../types";


interface PostProps extends PostData {
    onLike: (id: number) => void;
    onDelete: (id: number) => void;
}

function Post({ name, img, caption, onDelete, likes, onLike, id}: PostProps) {

    return (
        <div>
            <NavLink to={"/user/" + name}>
                <h3>{name}</h3>
            </NavLink>
            <img src={img} alt="photo image" />
            <p>{caption}</p>
            <button onClick={() => onLike(id)}>Like</button>
            <p> likes: {likes}</p>
            <button onClick={() => onDelete(id)}>delete</button>
        </div>
    )
}

export default Post;