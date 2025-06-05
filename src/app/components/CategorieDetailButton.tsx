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
    key: number;
    category: Category;
}
const CategorieDetailButton: React.FC<CategorieDetailButtonProps> = ({
    key,
    category,
}) => {
    const bgRGBA = hexToRGBA(category.color, 0.2);
    return (
        <div>
            <Link
                key={category.id}
                href={`/categories/${category.id}`}
                className="h-full"
            >
                <Card
                    style={{ backgroundColor: bgRGBA }}
                    className="h-full flex flex-col border rounded-lg overflow-hidden shadow-sm"
                >
                    <CardHeader key={category.id} className="p-4">
                        <CardTitle>{category.name}</CardTitle>

                        <CardAction></CardAction>
                    </CardHeader>
                    <CardContent className="px-4">
                        <div className="relative w-full aspect-square">
                            <Image
                                src={category.image}
                                fill
                                className="object-cover rounded"
                                alt={category.name}
                            />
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
