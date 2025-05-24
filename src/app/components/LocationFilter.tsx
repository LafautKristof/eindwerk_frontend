import SliderRange from "./Slider";
import { useUser } from "@/app/context/UserContext";
type Props = {
    selectedCategories: number | null;
    onCategorieChange: (id: number | null) => void;
    allCategories: { id: number; name: string; points: number }[];
    visitedFilter: "all" | "visited" | "notVisited";
    onVisitedChange: (val: "all" | "visited" | "notVisited") => void;
    pointRange: { min: number; max: number }; // ✅ zonder null
    onPointRangeChange: (range: { min: number; max: number }) => void; // ✅ zonder null
    maxDistance: number | null;
    onDistanceChange: (val: number | null) => void;
    onResetFilters: () => void;
};

const LocationFilter: React.FC<Props> = ({
    selectedCategories,
    onCategorieChange,
    allCategories,
    visitedFilter,
    onVisitedChange,
    pointRange,
    onPointRangeChange,
    maxDistance,
    onDistanceChange,
    onResetFilters,
}) => {
    const minPoints = 0;
    const maxPoints = 15;
    const user = useUser();
    console.log(user);
    console.log("MaxDistance ingesteld op:", maxDistance);
    return (
        <div className="mb-6 space-y-4">
            {/* Categorie filter */}
            <div>
                <label
                    htmlFor="category"
                    className="block mb-1 text-sm font-medium text-gray-700"
                >
                    Filter op categorie:
                </label>
                <select
                    id="category"
                    value={selectedCategories ?? ""}
                    onChange={(e) =>
                        onCategorieChange(
                            e.target.value === ""
                                ? null
                                : Number(e.target.value)
                        )
                    }
                    className="w-full border px-3 py-2 rounded"
                >
                    <option value="">-- Toon alle categorieën --</option>
                    {allCategories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                            {cat.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Bezoekstatus filter */}
            {user.user && (
                <div>
                    <label
                        htmlFor="visitedFilter"
                        className="block mb-1 text-sm font-medium text-gray-700"
                    >
                        Bezoekstatus:
                    </label>
                    <select
                        id="visitedFilter"
                        value={visitedFilter}
                        onChange={(e) =>
                            onVisitedChange(
                                e.target.value as
                                    | "all"
                                    | "visited"
                                    | "notVisited"
                            )
                        }
                        className="w-full border px-3 py-2 rounded"
                    >
                        <option value="all">Toon alles</option>
                        <option value="visited">Bezocht</option>
                        <option value="notVisited">Niet bezocht</option>
                    </select>
                </div>
            )}
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Puntenbereik:
                </label>

                <SliderRange
                    value={[pointRange.min, pointRange.max]}
                    onChange={([min, max]) => onPointRangeChange({ min, max })}
                    min={minPoints}
                    max={maxPoints}
                    step={1}
                    minDistance={2}
                />
                <p className="text-sm text-gray-500 mt-1">
                    Punten: {pointRange.min} – {pointRange.max}
                </p>
            </div>
            <div>
                <label
                    htmlFor="distanceFilter"
                    className="block mb-1 text-sm font-medium text-gray-700"
                >
                    Maximale afstand (in km):
                </label>
                <select
                    id="distanceFilter"
                    value={maxDistance ?? ""}
                    onChange={(e) =>
                        onDistanceChange(
                            e.target.value === ""
                                ? null
                                : Number(e.target.value)
                        )
                    }
                    className="w-full border px-3 py-2 rounded"
                >
                    <option value="">-- Geen afstandslimiet --</option>
                    <option value="1">1 km</option>
                    <option value="5">5 km</option>
                    <option value="10">10 km</option>
                    <option value="25">25 km</option>
                    <option value="50">50 km</option>
                </select>
            </div>
            <div className="pt-4">
                <button
                    onClick={onResetFilters}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded"
                >
                    Reset filters
                </button>
            </div>
        </div>
    );
};

export default LocationFilter;
