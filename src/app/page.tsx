"use client";
import { useUser } from "./context/UserContext";
const Home = () => {
    const { user, loading } = useUser();
    console.log("home", user);
    if (loading) {
        return <div>Laden…</div>;
    }

    if (!user) {
        return <div>Niet ingelogd</div>;
    }

    return (
        <div>
            <h1>Welkom, {user.name}!</h1>
            {/* rest van je home */}
        </div>
    );
};
export default Home;
