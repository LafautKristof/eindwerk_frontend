import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import LoginForm from "../components/LoginRegister/LoginForm";
export default async function LoginPage() {
    return (
        <div className="bg-background">
            <LoginForm />
        </div>
        // <div className="max-w-sm mx-auto mt-24 p-6 border rounded">
        //     <h1 className="text-2xl font-bold mb-6">Inloggen</h1>

        //     <form
        //         action="/api/authenticate"
        //         method="post"
        //         className="space-y-4"
        //     >
        //         <div>
        //             <label htmlFor="email" className="block font-medium">
        //                 E-mail
        //             </label>
        //             <input
        //                 id="email"
        //                 name="email"
        //                 type="email"
        //                 required
        //                 className="w-full border px-2 py-1 rounded"
        //             />
        //         </div>
        //         <div>
        //             <label htmlFor="password" className="block font-medium">
        //                 Wachtwoord
        //             </label>
        //             <input
        //                 id="password"
        //                 name="password"
        //                 type="password"
        //                 required
        //                 className="w-full border px-2 py-1 rounded"
        //             />
        //         </div>
        //         <button
        //             type="submit"
        //             className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        //         >
        //             Inloggen
        //         </button>
        //     </form>
        // </div>
    );
}
