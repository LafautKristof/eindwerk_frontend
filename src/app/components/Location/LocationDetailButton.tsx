//app/components/Location/LocationDetailButton.tsx
import { Location } from "../../type";
import Link from "next/link";
import Image from "next/image";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/app/components/ui/card";
import { hexToRGBA } from "../../lib/color";
interface LocationDetailButtonProps {
    location: Location;
}
const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
const LocationDetailButton: React.FC<LocationDetailButtonProps> = ({
    location,
}) => {
    const bgRGBA = hexToRGBA(location.category.color, 0.2);
    return (
        <Link
            key={location.id}
            href={`/locations/${location.id}`}
            className="block h-full"
        >
            <Card className="relative h-full flex flex-col border rounded-lg overflow-hidden shadow-sm max-w-xs mx-auto">
                <div className="absolute inset-0 bg-white dark:bg-white z-0" />
                <div
                    className="absolute inset-0 z-0"
                    style={{
                        backgroundColor: bgRGBA,
                    }}
                />
                <div className="relative z-10">
                    <CardHeader className="p-4 flex-none h-16">
                        <CardTitle className="text-lg leading-tight line-clamp-2 text-gray-900 dark:text-gray-900">
                            {location.name}
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="p-0 flex-none">
                        <div className="relative w-full h-48">
                            <Image
                                src={`${BASE_URL}/storage/${location.photo}`}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                alt={location.name}
                                priority
                            />
                        </div>
                    </CardContent>

                    <CardDescription className="px-4 py-2 text-sm text-gray-800 dark:text-gray-900 flex-1">
                        {location.description.length > 50
                            ? location.description.substring(0, 50) + "..."
                            : location.description}
                    </CardDescription>
                </div>
            </Card>
        </Link>
    );
};
export default LocationDetailButton;
