import { Metadata } from "next";
import Link from "next/link";

async function getData() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    return response.json();
}

export const metadata: Metadata = {
    title: "Blog | Next App",
};

export default async function NewPost() {
    const posts = await getData();

    return (
        <>
            <h1>Create new post!</h1>;
            <ul>
                {posts.map((post: any) => (
                    <li key={post.id}>
                        <Link href={`/blog/${post.id}`}>{post.title}</Link>
                    </li>
                ))}
            </ul>
        </>
    );
}
