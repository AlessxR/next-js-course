"use client";

import Posts from "@/components/Posts";
import PostSearch from "@/components/PostSearch";
import { usePosts } from "@/store";
import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

export default function Blog() {
    const [posts, loading, getAllPosts] = usePosts(
        useShallow((state) => [state.posts, state.loading, state.getAllPosts] as const),
    );

    useEffect(() => {
        getAllPosts();
    }, [getAllPosts]);

    return (
        <section>
            <div className="page-heading">
                <h1>All posts</h1>
            </div>
            <PostSearch />
            {loading ? <h3>Loading....</h3> : <Posts posts={posts} />}
        </section>
    );
}
