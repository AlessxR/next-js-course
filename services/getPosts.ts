export type Post = {
    id: number;
    title: string;
    body: string;
};

export const JSON_SERVER_URL = "http://localhost:3300";
const POSTS_API_URL = `${JSON_SERVER_URL}/posts`;

export const getAllPosts = async (): Promise<Post[]> => {
    const response = await fetch(POSTS_API_URL);

    if (!response.ok) throw new Error("Unable to fetch posts.");
    return response.json();
};

export const getPostsBySearch = async (search: string): Promise<Post[]> => {
    const params = new URLSearchParams({ q: search });
    const response = await fetch(`${POSTS_API_URL}?${params.toString()}`);

    if (!response.ok) throw new Error("Unable to fetch posts.");
    return response.json();
};

export const getPostById = async (id: string): Promise<Post> => {
    const response = await fetch(`${POSTS_API_URL}/${id}`);

    if (!response.ok) throw new Error("Unable to fetch post.");
    return response.json();
};
