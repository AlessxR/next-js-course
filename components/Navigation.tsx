"use client";

import { useSession, signIn, signOut } from "next-auth/react";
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
    const session = useSession(); // get session about user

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
            {session?.data && <Link href="/profile">Profile</Link>}
            {session?.data ? (
                <Link href="#" onClick={() => signOut({ callbackUrl: "/" })}>
                    Sign Out
                </Link>
            ) : (
                <Link href="/signin">Sign In</Link>
            )}
        </nav>
    );
};

export default Navigation;
