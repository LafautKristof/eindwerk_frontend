//app/components/MyProfile/ChangeFavorites.tsx
"use client";
import { Card, CardContent } from "@/app/components/ui/card";
import { Label } from "@/app/components/ui/label";
import { Checkbox } from "@/app/components/ui/checkbox";
import { useState } from "react";
import { changeFavorites } from "@/app/actions/changeFavorites";
import { useActionState } from "react";
import { useEffect } from "react";
import { Button } from "../ui/button";

export default function ChangeFavorites({
    categories,
    favoriteIds,
}: {
    categories: { id: number; name: string }[];
    favoriteIds: number[];
}) {
    const [selectedIds, setSelectedIds] = useState<number[]>(favoriteIds);
    const initialState = { success: false, updated: favoriteIds };
    const [state, formAction] = useActionState(changeFavorites, initialState);

    useEffect(() => {
        if (state.success) {
            setSelectedIds(state.updated);
        }
    }, [state]);
    function toggle(id: number) {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
        );
    }

    return (
        <Card className="h-[500px] w-full p-6 shadow-lg border border-pink-500 dark:border-blue-400 rounded-2xl flex flex-col justify-start gap-4">
            {" "}
            <h2 className="text-2xl font-bold text-center mb-4">
                Favorieten aanpassen
            </h2>
            <CardContent className="space-y-4">
                <form action={formAction}>
                    {categories.map((cat) => (
                        <Label key={cat.id} className="flex items-center gap-3">
                            <Checkbox
                                name="favorites[]"
                                value={cat.id}
                                checked={selectedIds.includes(cat.id)}
                                onCheckedChange={() => toggle(cat.id)}
                                required={false}
                                className="
                                            h-6 w-6 rounded border-2 border-pink-500
                                            data-[state=checked]:bg-blue-500
                                            data-[state=checked]:text-white
                                            dark:data-[state=checked]:bg-blue-500
                                            dark:data-[state=checked]:text-white
                                            transition-all
                                        "
                            />
                            {cat.name}
                        </Label>
                    ))}
                    {selectedIds.length === 0 && (
                        <input type="hidden" name="favorites" value="" />
                    )}
                    <Button
                        className=" mt-6 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:brightness-110"
                        type="submit"
                    >
                        Opslaan
                    </Button>

                    {state.success && (
                        <p className="text-green-600 mt-2">
                            ✅ Favorieten opgeslagen!
                        </p>
                    )}
                </form>
            </CardContent>
        </Card>
    );
}
