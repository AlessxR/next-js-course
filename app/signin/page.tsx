import { GoogleButton } from "@/components/GoogleButton";
import { SignInForm } from "@/components/SignInForm";

export default async function Signin() {
    return (
        <div className="stack">
            <h1>Signin</h1>
            <GoogleButton />
            <SignInForm />
        </div>
    );
}
