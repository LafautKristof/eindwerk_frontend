"use client";

import { Button } from "@/app/components/ui/button";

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
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="p-6 rounded-lg shadow-sm">
                            <h3 className="text-2xl font-bold dark:text-white mb-2">
                                100+
                            </h3>
                            <p className="text-muted-foreground">Locaties</p>
                        </div>
                        <div className="p-6 rounded-lg shadow-sm">
                            <h3 className="text-2xl font-bold dark:text-white mb-2">
                                1000+
                            </h3>
                            <p className="text-muted-foreground">Check-ins</p>
                        </div>
                        <div className="p-6 rounded-lg shadow-sm">
                            <h3 className="text-2xl font-bold dark:text-white mb-2">
                                5000+
                            </h3>
                            <p className="text-muted-foreground">
                                Punten Verdiend
                            </p>
                        </div>
                        <div className="p-6 rounded-lg shadow-sm">
                            <h3 className="text-2xl font-bold dark:text-white mb-2">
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
    );
};

export default Home;
