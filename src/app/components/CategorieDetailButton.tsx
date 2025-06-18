"use client";
import Link from "next/link";
import { Category } from "../type";
import Image from "next/image";
import { motion } from "framer-motion";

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
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true, amount: 0.2 }}
            >
                <Link
                    key={category.id}
                    href={`/categories/${category.id}`}
                    className=" block h-full"
                >
                    <div className="bg-white dark:bg-white">
                        <Card
                            style={{ backgroundColor: bgRGBA }}
                            className="h-[400px] flex flex-col border rounded-lg overflow-hidden shadow-sm max-w-xs mx-auto"
                        >
                            <CardHeader
                                key={category.id}
                                className="p-4 flex-none h-16"
                            >
                                <CardTitle className="text-lg leading-tight line-clamp-2 text-black">
                                    {category.name}
                                </CardTitle>

                                <CardAction></CardAction>
                            </CardHeader>
                            <CardContent className="p-0 flex-none">
                                <div className="relative w-full h-48">
                                    {category?.image && (
                                        <Image
                                            src={`${BASE_URL}/storage/${category.image}`}
                                            alt="Foto"
                                            fill
                                            className="object-cover rounded-b-md"
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                    )}
                                </div>
                            </CardContent>
                            <CardDescription className="px-4 py-2 text-sm text-gray-800 flex-grow">
                                {/* als lengt langer is dan 50 =<... */}
                                {category.description.length > 50
                                    ? category.description.substring(0, 50) +
                                      "..."
                                    : category.description}
                            </CardDescription>
                        </Card>
                    </div>
                </Link>
            </motion.div>
        </div>
    );
};
export default CategorieDetailButton;
