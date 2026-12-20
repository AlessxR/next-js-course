"use client";
import Link from "next/link";

export default function Home() {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1>My Blog</h1>
                <p>A simple application built with Next.js.</p>
                <Link className="button" href="/blog">
                    Read posts
                </Link>
            </div>
        </section>
    );
}
