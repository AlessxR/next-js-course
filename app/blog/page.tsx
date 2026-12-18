import Link from "next/link";

type Post = {
    id: number;
    title: string;
};

async function getData() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        next: {
            revalidate: 60,
        },
    });

    return (await response.json()) as Post[];
}

export default async function Blog() {
    const posts = await getData();

    return (
        <section>
            <div className="page-heading">
                <h1>All posts</h1>
            </div>
            <ul className="posts-grid">
                {posts.map((post) => (
                    <li className="post-card" key={post.id}>
                        <Link href={`/blog/${post.id}`}>
                            <span className="post-number">
                                POST / {String(post.id).padStart(2, "0")}
                            </span>
                            <h2>{post.title}</h2>
                            <span className="post-card-footer">Read post →</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
