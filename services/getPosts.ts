export const getAllPosts = async () => {
    const response = await fetch("/api/posts");

    if (!response.ok) throw new Error("Unable to fetch posts.");

    return response.json();
};

export const getPostsBySearch = async (search: string) => {
    const params = new URLSearchParams({ q: search });
    const response = await fetch(`/api/posts?${params.toString()}`);

    if (!response.ok) throw new Error("Unable to fetch posts.");

    return response.json();
};
