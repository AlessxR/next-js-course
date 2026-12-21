export type Post = {
    id: number;
    userId: number;
    title: string;
    body: string;
};

export const posts: Post[] = [
    {
        id: 1,
        userId: 1,
        title: "Getting started with Next.js",
        body: "Learn the basics of routing, pages, layouts, and server components in Next.js.",
    },
    {
        id: 2,
        userId: 1,
        title: "Building a blog with React",
        body: "Create reusable components and build a clean, accessible blog interface.",
    },
    {
        id: 3,
        userId: 2,
        title: "Working with Route Handlers",
        body: "Use GET and POST route handlers to expose a simple API from the App Router.",
    },
    {
        id: 4,
        userId: 2,
        title: "State management with Zustand",
        body: "Keep application state predictable with a small and focused Zustand store.",
    },
    {
        id: 5,
        userId: 3,
        title: "Fetching data in client components",
        body: "Load data on the client and handle loading and error states in React.",
    },
    {
        id: 6,
        userId: 3,
        title: "Styling modern web interfaces",
        body: "Build responsive layouts with CSS Grid, Flexbox, and reusable styles.",
    },
    {
        id: 7,
        userId: 4,
        title: "TypeScript essentials",
        body: "Use types, interfaces, and strict checking to make applications more reliable.",
    },
    {
        id: 8,
        userId: 4,
        title: "Search and filtering",
        body: "Implement fast client-side search and case-insensitive post filtering.",
    },
];