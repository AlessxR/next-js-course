import { getAllPosts, getPostById, type Post } from "@/services/getPosts";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import { redirect } from "next/navigation";

type Props = {
    params: Promise<{
        id: string;
    }>;
};

// using ssg
export async function generateStaticParams() {
    const posts = await getAllPosts();

    return posts.map((post) => ({
        id: post.id.toString(),
    }));
}

export async function generateMetadata({ params }: Props) {
    const { id } = await params;

    return {
        title: id,
    };
}

async function removePost(id: string) {
    "use server";

    await fetch(`http://localhost:3300/posts/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
    });

    revalidatePath("blog");
    redirect("/blog");
}

export default async function Post({ params }: Props) {
    const { id } = await params;
    const post = await getPostById(id);

    return (
        <article className="post-article">
            <Link className="back-link" href="/blog">
                ← Back to all posts
            </Link>
            <Link href="/blog/new">Add new post</Link>
            <h1>{post.title}</h1>
            <p>{post.body}</p>

            <form action={removePost.bind(null, id)}>
                <input type="submit" value="delete post" />
            </form>
        </article>
    );
}
