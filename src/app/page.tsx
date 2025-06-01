"use client";

import { useUser } from "./context/UserContext";
import Link from "next/link";

const Home = () => {
    const { user, loading } = useUser();

    if (loading) {
        return <div className="p-8 text-center">Laden…</div>;
    }

    // Bepaal welke naam we tonen: ingelogde gebruiker of “Gast”
    const displayName = user ? user.name : "Gast";
    // Alleen tonen als het echt een gebruiker is met punten
    const displayPoints = user && user.points !== undefined;

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
            {/* --- Welkomstboodschap (ook voor gasten) --- */}
            <section className="bg-white rounded-lg shadow p-6">
                <h1 className="text-2xl font-bold mb-2">
                    Welkom, {displayName}!
                </h1>
                {displayPoints && (
                    <p className="text-gray-700">Punten: {user!.points}</p>
                )}
                {!displayPoints && (
                    <p className="text-gray-600 italic">
                        Je bent als gast ingelogd.{" "}
                        <Link href="/login" className="text-blue-600 underline">
                            Log in
                        </Link>{" "}
                        om je voortgang op te slaan.
                    </p>
                )}
            </section>

            {/* --- Doel van het spel --- */}
            <section className="bg-gray-50 rounded-lg shadow p-6">
                <h2 className="text-xl font-semibold mb-2">
                    Doel van het spel
                </h2>
                <p className="text-gray-700 leading-relaxed">
                    Ontdek en verken bijzondere locaties in jouw omgeving. Bij
                    elke locatie kun je inchecken, een foto maken, een
                    beoordeling geven en een korte beschrijving toevoegen.
                    Verzamel punten door op zoveel mogelijk locaties een
                    check-in te doen en door positieve beoordelingen te krijgen
                    van andere gebruikers.
                </p>
            </section>

            {/* --- Spelregels --- */}
            <section className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-semibold mb-2">Spelregels</h2>
                <ol className="list-decimal list-inside text-gray-700 space-y-2">
                    <li>
                        Je kunt alleen inchecken bij een locatie als je binnen
                        een straal van 50 meter ervan bent.
                    </li>
                    <li>
                        Bij elke nieuwe locatie ontvang je het aantal punten dat
                        bij die locatie hoort. Deze punten kun je terugvinden op
                        je profiel.
                    </li>
                    <li>Je mag per locatie slechts één keer inchecken.</li>
                    <li>
                        Na het inchecken kun je een foto maken of uploaden, een
                        korte omschrijving (commentaar) toevoegen en de locatie
                        beoordelen met 1 tot 5 sterren.
                    </li>
                    <li>
                        Andere gebruikers kunnen jouw foto en beoordeling zien,
                        en zelf een beoordeling toevoegen.
                    </li>
                </ol>
            </section>

            {/* --- Categorieën (voorbeeld statisch) --- */}
            <section className="bg-gray-50 rounded-lg shadow p-6">
                <h2 className="text-xl font-semibold mb-2">Categorieën</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                    <div>
                        <h3 className="font-semibold">Natuur</h3>
                        <p className="text-sm">
                            Prachtige parken, bossen en watervallen in de buurt.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-semibold">Kunst & Cultuur</h3>
                        <p className="text-sm">
                            Musea, galerijen en muurschilderingen die je kunt
                            ontdekken.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-semibold">Historisch</h3>
                        <p className="text-sm">
                            Oude monumenten, kastelen en gebouwen met een
                            verhaal.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-semibold">Culinair</h3>
                        <p className="text-sm">
                            Lokale eetplekjes, cafés en foodtrucks om van te
                            smullen.
                        </p>
                    </div>
                </div>
            </section>

            {/* --- Overzicht van locaties (korte omschrijving) --- */}
            <section className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-semibold mb-2">
                    Hoe vind je locaties?
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                    Je kunt op de kaart (via de “Locaties”-pagina) alle
                    beschikbare plekken bekijken. Wanneer je een locatie kiest,
                    zie je direct:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Naam van de locatie en een korte beschrijving</li>
                    <li>Aantal punten dat je krijgt bij inchecken</li>
                    <li>
                        Aantal check-ins en beoordelingen van andere gebruikers
                    </li>
                </ul>
                <Link
                    href="/locations"
                    className="inline-block mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                    Bekijk alle locaties
                </Link>
            </section>
        </div>
    );
};

export default Home;
