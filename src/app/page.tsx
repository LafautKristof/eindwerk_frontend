"use client";
import { useUser } from "./context/UserContext";
const Home = () => {
    const user = useUser();
    console.log("hom", user);
    return (
        <>
            <h1>Home</h1>
            <p>
                We are home. We are home. We are home. We are home. We are home.
                We are home. We are home. We are home. We are home. We are home.
                We are home. We are home. We are home. We are home. We are home.
                We are home.{" "}
            </p>
        </>
    );
};
export default Home;
