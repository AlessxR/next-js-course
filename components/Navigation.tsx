"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLink = {
    label: string;
    href: string;
};

type Props = {
    navLinks: NavLink[];
};

const Navigation = ({ navLinks }: Props) => {
    const pathname = usePathname();
    return (
        <nav className="site-nav" aria-label="Main navigation">
            {navLinks.map((link) => {
                const isActive =
                    link.href === "/"
                        ? pathname === "/"
                        : pathname === link.href || pathname.startsWith(`${link.href}/`);

                return (
                    <Link
                        key={link.label}
                        href={link.href}
                        className={isActive ? "active" : ""}
                        aria-current={isActive ? "page" : undefined}
                    >
                        {link.label}
                    </Link>
                );
            })}
        </nav>
    );
};

export default Navigation;
