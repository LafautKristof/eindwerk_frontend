import { Location } from "../../type";
import Link from "next/link";
import Image from "next/image";
import {
    Card,
    CardAction,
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
            <Card
                style={{ backgroundColor: bgRGBA }}
                className="h-full flex flex-col border rounded-lg overflow-hidden shadow-sm max-w-xs mx-auto"
            >
                <CardHeader key={location.id} className="p-4 flex-none h-16">
                    <CardTitle className="text-lg leading-tight line-clamp-2">
                        {location.name}
                    </CardTitle>

                    <CardAction></CardAction>
                </CardHeader>
                <CardContent className="p-0 flex-none">
                    <div className="relative w-full h-48">
                        <Image
                            src={`${BASE_URL}/storage/${location.photo}`}
                            fill
                            className="object-cover rounded"
                            alt={location.name}
                        />
                    </div>
                </CardContent>
                <CardDescription className="px-4 py-2 text-sm text-gray-800 flex-1">
                    {/* als lengt langer is dan 50 =<... */}
                    {location.description.length > 50
                        ? location.description.substring(0, 50) + "..."
                        : location.description}
                </CardDescription>
            </Card>
        </Link>
    );
};
export default LocationDetailButton;
