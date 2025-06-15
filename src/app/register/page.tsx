import RegisterForm from "../components/LoginRegister/RegisterForm2";
import { Category } from "../type";
const RegisterPage = async () => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/allCategories`
    );

    const categories: Category[] = await res.json();
    return (
        <div>
            <RegisterForm categories={categories} />
        </div>
    );
};
export default RegisterPage;
