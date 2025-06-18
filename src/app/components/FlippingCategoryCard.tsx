"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Category } from "@/app/type";
import { hexToRGBA } from "@/app/lib/color";
import { useRouter } from "next/navigation";
import { MapPin, Heart, MessageSquare, ImageIcon } from "lucide-react";
import Link from "next/link";
interface Props {
    category: Category;
}

export default function FlippingCategoryCard({ category }: Props) {
    const [flipped, setFlipped] = useState(false);
    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
    const bgRGBA = hexToRGBA(category.color, 0.2);
    return (
        <div
            className="w-full h-full flex items-center justify-center cursor-pointer perspective"
            onClick={() => setFlipped(!flipped)}
        >
            <motion.div
                className="w-64 h-80 relative transition-transform duration-700"
                animate={{ rotateY: flipped ? 180 : 0 }}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Front */}
                <div className="absolute w-full h-full backface-hidden bg-white dark:bg-gray-800 border rounded-lg shadow-md overflow-hidden flex flex-col">
                    <div className="relative h-52 w-full">
                        <Image
                            src={`${BASE_URL}/storage/${category.image}`}
                            alt={category.name}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="p-4">
                        <h3 className="text-lg font-bold text-black dark:text-white">
                            {category.name}
                        </h3>
                    </div>
                </div>

                {/* Back */}
                {/* Back */}
                <div className="absolute w-full h-full backface-hidden rotate-y-180 border rounded-lg shadow-md overflow-hidden">
                    {/* Vaste witte achtergrond */}
                    <div className="absolute inset-0 bg-white" />

                    {/* Transparante kleurlaag met content */}
                    <div
                        className="absolute inset-0 z-10 flex flex-col justify-between p-4 text-center"
                        style={{ backgroundColor: bgRGBA }}
                    >
                        <div className="grid grid-cols-1 gap-2 text-sm text-gray-900 dark:text-black text-left">
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                <span className="font-semibold">
                                    {category.checkins_count}
                                </span>{" "}
                                locaties
                            </div>
                            <div className="flex items-center gap-2">
                                <Heart className="w-4 h-4 text-red-500" />
                                <span className="font-semibold">
                                    {category.likes_count}
                                </span>{" "}
                                likes
                            </div>
                            <div className="flex items-center gap-2">
                                <MessageSquare className="w-4 h-4" />
                                <span className="font-semibold">
                                    {category.reviews_count}
                                </span>{" "}
                                reviews
                            </div>
                            <div className="flex items-center gap-2">
                                <ImageIcon className="w-4 h-4" />
                                <span className="font-semibold">
                                    {category.photos_count}
                                </span>{" "}
                                foto's
                            </div>
                        </div>
                        {flipped && (
                            <motion.div
                                animate={{ opacity: [0.4, 1, 0.4] }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="mt-2 flex flex-col items-center justify-center w-full"
                            >
                                <Link href={`/categories/${category.id}`}>
                                    <div
                                        onClick={(e) => e.stopPropagation()}
                                        style={{
                                            backgroundColor: category.color,
                                        }}
                                        className="w-20 h-20 rounded-full shadow-md flex items-center justify-center"
                                    >
                                        <span className="text-3xl font-extrabold text-white">
                                            {category.locations_count}
                                        </span>
                                    </div>
                                </Link>
                                <p className="mt-2 text-sm font-medium text-white dark:text-black">
                                    locaties
                                </p>
                            </motion.div>
                        )}
                        <p className="text-sm text-gray-800 dark:text-black mt-4">
                            {category.description.length > 100
                                ? category.description.substring(0, 100) + "..."
                                : category.description}
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
