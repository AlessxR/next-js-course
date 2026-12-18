import Link from "next/link";

const TheHeader = () => {
    return (
        <header className="site-header">
            <div className="site-header-inner container">
                <Link className="brand" href="/" aria-label="Go to home">
                    AlexandrM
                </Link>
                <nav className="site-nav" aria-label="Main navigation">
                    <Link href="/">Home</Link>
                    <Link href="/blog">Blog</Link>
                    <Link href="/about">About</Link>
                </nav>
            </div>
        </header>
    );
};

export { TheHeader };
