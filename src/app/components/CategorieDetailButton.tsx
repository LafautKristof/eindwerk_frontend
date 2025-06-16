import Link from "next/link";
import { Category } from "../type";
import Image from "next/image";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/app/components/ui/card";
import { hexToRGBA } from "../lib/color";

interface CategorieDetailButtonProps {
    category: Category;
}
const CategorieDetailButton: React.FC<CategorieDetailButtonProps> = ({
    category,
}) => {
    const bgRGBA = hexToRGBA(category.color, 0.2);
    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
    return (
        <div>
            <Link
                key={category.id}
                href={`/categories/${category.id}`}
                className=" block h-full"
            >
                <Card
                    style={{ backgroundColor: bgRGBA }}
                    className="h-full flex flex-col border rounded-lg overflow-hidden shadow-sm max-w-xs mx-auto"
                >
                    <CardHeader
                        key={category.id}
                        className="p-4 flex-none h-16"
                    >
                        <CardTitle className="text-lg leading-tight line-clamp-2">
                            {category.name}
                        </CardTitle>

                        <CardAction></CardAction>
                    </CardHeader>
                    <CardContent className="p-0 flex-none">
                        <div className="relative w-full h-48">
                            {category?.image && (
                                <Image
                                    src={`https://api.belgiancheckin.be/storage/${category.image}`}
                                    alt="Foto"
                                    width={800}
                                    height={600}
                                />
                            )}
                        </div>
                    </CardContent>
                    <CardDescription className="px-4 py-2 text-sm text-gray-800 flex-1">
                        {/* als lengt langer is dan 50 =<... */}
                        {category.description.length > 50
                            ? category.description.substring(0, 50) + "..."
                            : category.description}
                    </CardDescription>
                </Card>
            </Link>
        </div>
    );
};
export default CategorieDetailButton;
