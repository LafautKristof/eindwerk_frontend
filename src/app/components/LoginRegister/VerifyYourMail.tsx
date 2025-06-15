export default function VerifyEmailPage() {
    return (
        <div className="max-w-md mx-auto p-6 text-center">
            <h1 className="text-2xl font-bold mb-4">Check je e-mail</h1>
            <p>
                We hebben je net een e-mail gestuurd om je adres te verifiëren.
                Klik op de link in je inbox om door te gaan.
            </p>
            <p className="mt-4">
                Niet ontvangen?{" "}
                <a href="#" /* you could implement resend */>Stuur opnieuw</a>
            </p>
        </div>
    );
}
