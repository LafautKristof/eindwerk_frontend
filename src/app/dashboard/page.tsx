// app/dashboard/page.tsx
"use client";
import { useEffect, useState } from "react";

interface Location {
    id: number;
    name: string;
    city: string;
    image: string;
}

interface Activity {
    location: string;
    date: string;
    points: number;
}

export default function Dashboard() {
    const [user, setUser] = useState({
        name: "Kristof",
        points: 1200,
        visits: 28,
    });
    const [activities, setActivities] = useState<Activity[]>([]);
    const [recommended, setRecommended] = useState<Location[]>([]);

    useEffect(() => {
        // Simuleer data ophalen
        setActivities([
            { location: "Kasteel van Laarne", date: "26 mei 2025", points: 50 },
            {
                location: "Sint-Baafskathedraal",
                date: "20 mei 2025",
                points: 40,
            },
        ]);

        setRecommended([
            {
                id: 1,
                name: "Groot Begijnhof",
                city: "Leuven",
                image: "/begijnhof.jpg",
            },
            {
                id: 2,
                name: "Gravensteen",
                city: "Gent",
                image: "/gravensteen.jpg",
            },
        ]);
    }, []);

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">
                Welkom terug, {user.name}!
            </h1>

            <div className="bg-white rounded-xl shadow p-4 mb-6 flex justify-between">
                <div>
                    <p className="text-xl font-semibold">
                        🏅 {user.points} punten
                    </p>
                    <p className="text-gray-600">
                        {user.visits} bezochte locaties
                    </p>
                </div>
                <div className="flex gap-4">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
                        📍 Kaart bekijken
                    </button>
                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg">
                        🏆 Ranking
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Recente activiteit */}
                <div className="bg-white rounded-xl shadow p-4">
                    <h2 className="text-xl font-bold mb-2">
                        📌 Recente activiteit
                    </h2>
                    <ul>
                        {activities.map((a, i) => (
                            <li key={i} className="mb-2 text-gray-800">
                                ✅ {a.location} - {a.date} (+{a.points} punten)
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Aanbevolen locaties */}
                <div className="bg-white rounded-xl shadow p-4">
                    <h2 className="text-xl font-bold mb-2">
                        🎯 Aanbevolen locaties
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {recommended.map((loc) => (
                            <div
                                key={loc.id}
                                className="border rounded-lg overflow-hidden"
                            >
                                <img
                                    src={loc.image}
                                    alt={loc.name}
                                    className="h-32 w-full object-cover"
                                />
                                <div className="p-2">
                                    <p className="font-semibold">{loc.name}</p>
                                    <p className="text-sm text-gray-500">
                                        {loc.city}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
