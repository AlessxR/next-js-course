import Link from "next/link";

type Props = {
    posts: {
        id: number;
        title: string;
    }[];
};

const Posts = ({ posts }: Props) => {
    return (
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
    );
};

export default Posts;
