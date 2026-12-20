import Link from "next/link";
import Navigation from "./Navigation";

const navItems = [
    {
        label: "Home",
        href: "/",
    },
    {
        label: "Blog",
        href: "/blog",
    },
    {
        label: "About",
        href: "/about",
    },
];

const TheHeader = () => {
    return (
        <header className="site-header">
            <div className="site-header-inner container">
                <Link className="brand" href="/" aria-label="Go to home">
                    AlexandrM
                </Link>
                <Navigation navLinks={navItems} />
            </div>
        </header>
    );
};

export { TheHeader };
