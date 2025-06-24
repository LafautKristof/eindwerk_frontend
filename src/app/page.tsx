import { Button } from "@/app/components/ui/button";
import Link from "next/link";
export const metadata = {
    title: "Belgian Checkin – Beleef Erfgoed Nu",
    description:
        "Check in op erfgoedsites, verdien punten, ontdek monumenten en deel je erfgoedverhaal met Belgian Checkin.",
    openGraph: {
        title: "Belgian Checkin – Beleef Erfgoed Nu",
        description:
            "Ontdek en documenteer het rijke onroerend erfgoed van België. Check in, verzamel punten en deel je ontdekkingsreis!",
        url: "https://www.belgiancheckin.be",
        images: [
            {
                url: "https://www.belgiancheckin.be/clipart2523368.png",
                width: 1200,
                height: 630,
                alt: "Belgian Checkin",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Belgian Checkin",
        description: "Beleef erfgoed zoals nooit tevoren.",
        images: ["https://www.belgiancheckin.be/clipart2523368.png"],
    },
};

const Home = () => {
    return (
        <>
            <section className="text-center">
                <blockquote className="text-4xl mt-20 italic text-center font-['Edu_NSW_ACT_Hand_Pre',sans-serif] mb-6 px-4 border-l-4 border-gray-400 dark:border-gray-600 pl-6">
                    “Beleef erfgoed nu”
                </blockquote>
                <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 mt-16">
                    <h4>
                        Belgian Checkin verzamelt al jouw ervaringen met
                        onroerend erfgoed op één plek. Volg je ontdekkingsreis
                        langs monumenten, ontdek verborgen parels en herbeleef
                        keer op keer de rijke geschiedenis van onze
                        cultuurhistorische locaties.
                    </h4>
                </div>
                <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
                    <Link href="/locations" scroll={false}>
                        <Button
                            className="w-52 h-12 sm:w-44 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 
                   text-white font-semibold rounded-full shadow-lg 
                   hover:brightness-110 transition duration-200"
                        >
                            Check-in
                        </Button>
                    </Link>

                    <Link href="/locationsgrid" scroll={false}>
                        <Button
                            className="w-52 h-12 sm:w-44 bg-gradient-to-r from-rose-500 via-pink-500 to-red-500 
                   text-white font-semibold rounded-full shadow-lg 
                   hover:brightness-110 transition duration-200"
                        >
                            Ontdek erfgoed
                        </Button>
                    </Link>
                </div>
            </section>

            <section>
                <h3 className="w-full text-3xl font-bold text-center mb-8 mt-16">
                    Erfgoedexpeditie: Jouw Reis door Monumenten
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="rounded-lg shadow p-6 flex flex-col items-center justify-center text-center">
                        <h5 className="text-xl font-semibold mb-2">
                            Jouw Complete Erfgoedgids
                        </h5>
                        <p>
                            Documenteer historische gebouwen, leer hun verhalen
                            kennen en creëer een persoonlijke tijdlijn van je
                            ontdekkingen.
                        </p>
                    </div>
                    <div className="rounded-lg shadow p-6 flex flex-col items-center justify-center text-center">
                        <h5 className="text-xl font-semibold mb-2">
                            Ontdek Nieuw Erfgoed
                        </h5>
                        <p>
                            Verken lokale monumenten, ontdek verborgen parels en
                            krijg aanbevelingen op basis van je interesses en
                            locatie.
                        </p>
                    </div>
                    <div className="rounded-lg shadow p-6 flex flex-col items-center justify-center text-center">
                        <h5 className="text-xl font-semibold mb-2">
                            Verbind & Bescherm
                        </h5>
                        <p>
                            Deel je vondsten met vrienden, wissel
                            achtergrondinformatie uit en draag samen bij aan het
                            behoud van ons waardevolle onroerend erfgoed.
                        </p>
                    </div>
                    <div className="rounded-lg shadow p-6 flex flex-col items-center justify-center text-center">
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
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                        {[
                            { value: "100+", label: "Locaties" },
                            { value: "1000+", label: "Check-ins" },
                            { value: "5000+", label: "Punten Verdiend" },
                            { value: "100+", label: "Foto's Gedeeld" },
                        ].map((item, idx) => (
                            <div
                                key={idx}
                                className="p-6 rounded-xl bg-white dark:bg-zinc-900 shadow-md border border-pink-500 dark:border-blue-400"
                            >
                                <h3 className="text-2xl font-bold text-pink-600 dark:text-blue-400 mb-2">
                                    {item.value}
                                </h3>
                                <p className="text-zinc-600 dark:text-zinc-300">
                                    {item.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
