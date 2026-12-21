import { NextResponse } from "next/server";
import { posts, type Post } from "./posts";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q")?.trim().toLowerCase();
    const currentPosts = query
        ? posts.filter((post) =>
              `${post.title} ${post.body}`.toLowerCase().includes(query),
          )
        : posts;

    return NextResponse.json(currentPosts);
}

export async function POST(request: Request) {
    const body = (await request.json()) as Partial<Post>;

    if (
        typeof body.title !== "string" ||
        body.title.trim().length === 0 ||
        typeof body.body !== "string" ||
        body.body.trim().length === 0
    ) {
        return NextResponse.json(
            { message: "Title and body are required." },
            { status: 400 },
        );
    }

    const post: Post = {
        id: posts.reduce((largestId, item) => Math.max(largestId, item.id), 0) + 1,
        userId:
            typeof body.userId === "number" && Number.isFinite(body.userId)
                ? body.userId
                : 1,
        title: body.title.trim(),
        body: body.body.trim(),
    };

    posts.push(post);

    return NextResponse.json(post, { status: 201 });
}
