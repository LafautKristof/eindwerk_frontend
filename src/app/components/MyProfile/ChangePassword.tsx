import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { changePassword } from "@/app/actions/changePassword";
import LoaderComponent from "../LoaderComponent";
import { useFormStatus } from "react-dom";
const ChangePassword = () => {
    const { pending } = useFormStatus();

    return (
        <form action={changePassword} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="currentPassword">Huidig wachtwoord</Label>
                <Input
                    type="password"
                    id="currentPassword"
                    name="currentPassword"
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="newPassword">Nieuw wachtwoord</Label>
                <Input type="password" id="newPassword" name="newPassword" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="confirmPassword">
                    Bevestig nieuw wachtwoord
                </Label>
                <Input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                />
            </div>
            {pending ? <LoaderComponent /> : <Button>Wijzig wachtwoord</Button>}
        </form>
    );
};
export default ChangePassword;
