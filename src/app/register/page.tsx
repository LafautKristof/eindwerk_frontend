//app/register/page.tsx
import RegisterForm from "../components/LoginRegister/RegisterForm";
import { Category } from "../type";

const RegisterPage = async () => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/allCategories`,
        {
            cache: "no-store",
        }
    );

    const categories: Category[] = await res.json();
    return (
        <div>
            <RegisterForm categories={categories} />
        </div>
    );
};
export default RegisterPage;
