export default function NewPostForm({ onSuccess }: { onSuccess: (id?: number) => Promise<void> }) {
    async function createPost(data: FormData) {
        "use server";

        const { title, body } = Object.fromEntries(data);

        const response = await fetch("http://localhost:3300/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ title, body, userId: 1 }),
        });

        const post = await response.json();

        onSuccess(post.id);
    }

    return (
        <form className="new-post-form" action={createPost}>
            <div className="new-post-form-field">
                <label htmlFor="post-title">Title</label>
                <input
                    id="post-title"
                    type="text"
                    placeholder="Give your post a title"
                    required
                    name="title"
                />
            </div>
            <div className="new-post-form-field">
                <label htmlFor="post-body">Content</label>
                <textarea
                    id="post-body"
                    placeholder="Write your post..."
                    required
                    name="body"
                    rows={8}
                />
            </div>
            <button type="submit">Add post</button>
        </form>
    );
}
