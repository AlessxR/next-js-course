import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    const id = params.id;

    const headerList = headers();
    const type = (await headerList).get("Content-Type"); // get content type
    const cookieList = cookies(); // get cookie
    const coo2 = (await cookieList).get("Cookie_2")?.value; // get cookie
    // logic delete post
    // redirect("/"); // redirect to home page

    return NextResponse.json({ id });
}
