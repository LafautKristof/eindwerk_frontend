"use client";

// import { useUser } from "./context/UserContext";
// import Link from "next/link";
import { Button } from "@/app/components/ui/button";
const Home = () => {
    // const { user, loading } = useUser();

    // if (loading) {
    //     return <div className="p-8 text-center">Laden…</div>;
    // }

    // const displayName = user ? user.name : "Gast";
    // const displayPoints = user && user.points !== undefined;

    return (
        <>
            <section className="text-center">
                <h2 className="text-4xl font-['Edu_NSW_ACT_Hand_Pre',sans-serif]mb-2 ">
                    “Wie zijn verleden niet eert, verliest zijn toekomst.”
                </h2>
                <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
                    <h4>
                        Belgian Checkin verzamelt al jouw ervaringen met
                        onroerend erfgoed op één plek. Volg je ontdekkingsreis
                        langs monumenten, ontdek verborgen parels en herbeleef
                        keer op keer de rijke geschiedenis van onze
                        cultuurhistorische locaties.
                    </h4>
                </div>
                <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
                    <form>
                        <Button className="w-50 h-12 sm:w-40 bg-rose-900 hover:bg-rose-700 text-white transition-colors duration-200">
                            Check-in
                        </Button>
                    </form>
                    <form>
                        <Button className="w-50 h-12 sm:w-40 bg-rose-500 hover:bg-rose-300 text-white transition-colors duration-200">
                            Ontdek erfgoed
                        </Button>
                    </form>
                </div>
            </section>
            <section className=" bg-orange-500 ">
                <h3 className="w-full text-3xl font-bold text-white text-center mb-8">
                    Erfgoedexpeditie: Jouw Reis door Monumenten
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white rounded-lg shadow p-6">
                        <h5 className="text-xl font-semibold mb-2">
                            Jouw Complete Erfgoedgids
                        </h5>
                        <p>
                            Documenteer historische gebouwen, leer hun verhalen
                            kennen en creëer een persoonlijke tijdlijn van je
                            ontdekkingen.
                        </p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6">
                        <h5 className="text-xl font-semibold mb-2">
                            Ontdek Nieuw Erfgoed
                        </h5>
                        <p>
                            Verken lokale monumenten, ontdek verborgen parels en
                            krijg aanbevelingen op basis van je interesses en
                            locatie.
                        </p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6">
                        <h5 className="text-xl font-semibold mb-2">
                            Verbind & Bescherm
                        </h5>
                        <p>
                            Deel je vondsten met vrienden, wissel
                            achtergrondinformatie uit en draag samen bij aan het
                            behoud van ons waardevolle onroerend erfgoed.
                        </p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6">
                        <h5 className="text-xl font-semibold mb-2">
                            Beleef & Leer
                        </h5>
                        <p>
                            Duik dieper met multimediagidsen, virtuele
                            rondleidingen en achtergrondartikelen die je
                            meenemen door de rijke geschiedenis achter elk
                            monument.
                        </p>
                    </div>
                </div>
            </section>
            <section className="px-4 py-16">
                <div className="max-w-6xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-6">
                        Jouw Erfgoedavontuur, Beloond
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                        Verken kastelen, kerken, bruggen, oude stadscentra,
                        adembenemende uitzichten en weidse parken in België.
                        Verdien punten en unieke badges elke keer je een
                        historisch monument, schilderachtig panorama of groen
                        toevluchtsoord bezoekt, en volg hoe jouw culturele
                        ontdekkingsreis steeds rijker wordt!
                    </p>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="p-6 rounded-lg bg-background shadow-sm">
                            <h3 className="text-2xl font-bold text-[#0e0d0d] mb-2">
                                100+
                            </h3>
                            <p className="text-muted-foreground">Locaties</p>
                        </div>
                        <div className="p-6 rounded-lg bg-background shadow-sm">
                            <h3 className="text-2xl font-bold text-[#0a0a0a] mb-2">
                                1000+
                            </h3>
                            <p className="text-muted-foreground">Check-ins</p>
                        </div>
                        <div className="p-6 rounded-lg bg-background shadow-sm">
                            <h3 className="text-2xl font-bold text-[#110f10] mb-2">
                                5000+
                            </h3>
                            <p className="text-muted-foreground">
                                Punten Verdiend
                            </p>
                        </div>
                        <div className="p-6 rounded-lg bg-background shadow-sm">
                            <h3 className="text-2xl font-bold text-[#080808] mb-2">
                                100+
                            </h3>
                            <p className="text-muted-foreground">
                                Foto's Gedeeld
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>

        // <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        //     <section className="bg-white rounded-lg shadow p-6">
        //         <h1 className="text-2xl font-bold mb-2">
        //             Welkom, {displayName}!
        //         </h1>
        //         {displayPoints && (
        //             <p className="text-gray-700">Punten: {user!.points}</p>
        //         )}
        //         {!displayPoints && (
        //             <p className="text-gray-600 italic">
        //                 Je bent als gast ingelogd.{" "}
        //                 <Link
        //                     href="/authenticatepage"
        //                     className="text-blue-600 underline"
        //                 >
        //                     Log in
        //                 </Link>{" "}
        //                 om je voortgang op te slaan.
        //             </p>
        //         )}
        //     </section>

        //     <section className="bg-gray-50 rounded-lg shadow p-6">
        //         <h2 className="text-xl font-semibold mb-2">
        //             Doel van het spel
        //         </h2>
        //         <p className="text-gray-700 leading-relaxed">
        //             Ontdek en verken bijzondere locaties in jouw omgeving. Bij
        //             elke locatie kun je inchecken, een foto maken, een
        //             beoordeling geven en een korte beschrijving toevoegen.
        //             Verzamel punten door op zoveel mogelijk locaties een
        //             check-in te doen en door positieve beoordelingen te krijgen
        //             van andere gebruikers.
        //         </p>
        //     </section>

        //     <section className="bg-white rounded-lg shadow p-6">
        //         <h2 className="text-xl font-semibold mb-2">Spelregels</h2>
        //         <ol className="list-decimal list-inside text-gray-700 space-y-2">
        //             <li>
        //                 Je kunt alleen inchecken bij een locatie als je binnen
        //                 een straal van 50 meter ervan bent.
        //             </li>
        //             <li>
        //                 Bij elke nieuwe locatie ontvang je het aantal punten dat
        //                 bij die locatie hoort. Deze punten kun je terugvinden op
        //                 je profiel.
        //             </li>
        //             <li>Je mag per locatie slechts één keer inchecken.</li>
        //             <li>
        //                 Na het inchecken kun je een foto maken of uploaden, een
        //                 korte omschrijving (commentaar) toevoegen en de locatie
        //                 beoordelen met 1 tot 5 sterren.
        //             </li>
        //             <li>
        //                 Andere gebruikers kunnen jouw foto en beoordeling zien,
        //                 en zelf een beoordeling toevoegen.
        //             </li>
        //         </ol>
        //     </section>

        //     <section className="bg-gray-50 rounded-lg shadow p-6">
        //         <h2 className="text-xl font-semibold mb-2">Categorieën</h2>
        //         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
        //             <div>
        //                 <h3 className="font-semibold">Natuur</h3>
        //                 <p className="text-sm">
        //                     Prachtige parken, bossen en watervallen in de buurt.
        //                 </p>
        //             </div>
        //             <div>
        //                 <h3 className="font-semibold">Kunst & Cultuur</h3>
        //                 <p className="text-sm">
        //                     Musea, galerijen en muurschilderingen die je kunt
        //                     ontdekken.
        //                 </p>
        //             </div>
        //             <div>
        //                 <h3 className="font-semibold">Historisch</h3>
        //                 <p className="text-sm">
        //                     Oude monumenten, kastelen en gebouwen met een
        //                     verhaal.
        //                 </p>
        //             </div>
        //             <div>
        //                 <h3 className="font-semibold">Culinair</h3>
        //                 <p className="text-sm">
        //                     Lokale eetplekjes, cafés en foodtrucks om van te
        //                     smullen.
        //                 </p>
        //             </div>
        //         </div>
        //     </section>

        //     <section className="bg-white rounded-lg shadow p-6">
        //         <h2 className="text-xl font-semibold mb-2">
        //             Hoe vind je locaties?
        //         </h2>
        //         <p className="text-gray-700 leading-relaxed mb-4">
        //             Je kunt op de kaart (via de “Locaties”-pagina) alle
        //             beschikbare plekken bekijken. Wanneer je een locatie kiest,
        //             zie je direct:
        //         </p>
        //         <ul className="list-disc list-inside text-gray-700 space-y-2">
        //             <li>Naam van de locatie en een korte beschrijving</li>
        //             <li>Aantal punten dat je krijgt bij inchecken</li>
        //             <li>
        //                 Aantal check-ins en beoordelingen van andere gebruikers
        //             </li>
        //         </ul>
        //         <Link
        //             href="/locations"
        //             className="inline-block mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        //         >
        //             Bekijk alle locaties
        //         </Link>
        //     </section>
        // </div>
    );
};

export default Home;
