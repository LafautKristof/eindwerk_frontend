export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-black text-center p-6">
            <h1 className="text-4xl font-bold text-pink-500 mb-4">
                Pagina niet gevonden
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                De pagina die je zoekt bestaat niet of is verplaatst.
            </p>
            <a
                href="/"
                className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold py-2 px-6 rounded-full shadow hover:brightness-110"
            >
                Ga terug naar home
            </a>
        </div>
    );
}
