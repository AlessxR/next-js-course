import NewPostForm from "@/components/NetPostForm";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
    title: "Blog | Next App",
};

export default async function NewPost() {
    return (
        <>
            <h1>Create new post!</h1>
            <NewPostForm
                onSuccess={async (id) => {
                    "use server";
                    redirect(`/blog/${id}`);
                }}
            />
        </>
    );
}
