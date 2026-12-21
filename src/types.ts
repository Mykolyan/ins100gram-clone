export interface ApiPost {
    id: number;
    userId: number;
    title: string;
    body: string;
}

export interface PostData {
    id: number;
    name: string;
    likes: number;
    img: string;
    caption: string;
}

export function isApiPost(value: unknown): value is ApiPost {
    return (
        typeof value === "object" &&
        value !== null &&
        "id" in value &&
        typeof value.id === "number" &&
        "userId" in value &&
        typeof value.userId === "number" &&
        "title" in value &&
        typeof value.title === "string" &&
         "body" in value &&
         typeof value.body === "string"
    );
}