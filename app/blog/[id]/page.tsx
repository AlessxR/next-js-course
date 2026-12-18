import Link from "next/link";

type Post = {
    id: number;
    title: string;
    body: string;
};

async function getData(id: string) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        next: {
            revalidate: 60,
        },
    });

    return (await response.json()) as Post;
}

type Props = {
    params: Promise<{
        id: string;
    }>;
};

export async function generateMetadata({ params }: Props) {
    const { id } = await params;

    return {
        title: id,
    };
}

export default async function Post({ params }: Props) {
    const { id } = await params;
    const post = await getData(id);

    return (
        <article className="post-article">
            <Link className="back-link" href="/blog">
                ← Back to all posts
            </Link>
            <h1>{post.title}</h1>
            <p>{post.body}</p>
        </article>
    );
}
