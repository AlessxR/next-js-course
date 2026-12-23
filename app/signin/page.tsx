import { GoogleButton } from "@/components/GoogleButton";
import { SignInForm } from "@/components/SignInForm";
import { Suspense } from "react";

export default function Signin() {
    return (
        <div className="stack">
            <h1>Signin</h1>
            <Suspense fallback={<button disabled>Loading...</button>}>
                <GoogleButton />
            </Suspense>
            <SignInForm />
        </div>
    );
}
