import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Input } from "@/app/components/ui/input";

import { loginUser } from "@/app/actions/loginUser";
import { useFormStatus } from "react-dom";
import { cp } from "fs";
const LoginForm = () => {
    const { pending } = useFormStatus();

    return (
        <form action={loginUser} className="space-y-4">
            <div className="space-y-1">
                <Label htmlFor="login-email">E-mail</Label>
                <Input id="login-email" type="email" name="email" required />
            </div>
            <div className="space-y-1">
                <Label htmlFor="login-password">Wachtwoord</Label>
                <Input
                    id="login-password"
                    name="password"
                    type="password"
                    required
                />
            </div>
            <Button className="w-full">
                {pending ? "Even wachten…" : "Login"}
            </Button>
        </form>
    );
};
export default LoginForm;
