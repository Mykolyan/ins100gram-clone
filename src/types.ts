export interface PostData {
    id: number;
    name: string;
    likes: number;
    img: string;
    caption: string;
}


export  function  isPostData(value: unknown): value is PostData {
    return (
        typeof value === "object" &&
        value !== null &&
        "id" in value &&
        typeof value.id === "number" &&
        "name" in value &&
        typeof value.name === "string" &&
        "likes" in value &&
        typeof value.likes === "number" &&
        "img" in value &&
        typeof value.img === "string" &&
        "caption" in value &&
        typeof value.caption === "string"
    );
}