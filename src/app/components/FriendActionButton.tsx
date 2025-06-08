"use client";

import React from "react";
import { useUser } from "../context/UserContext";
import { sendFriendRequest } from "../actions/sendFriendRequest";
import { removeFriend } from "../actions/removeFriend";
import { User } from "../type";

import { useActionState } from "react"; // ← uit 'react'
import { useFormStatus } from "react-dom"; // ← uit 'react-dom'

interface Props {
    profile: User;
}

type ActionState = {
    success: boolean;
    error?: string;
};
// Generieke submit-knop die disabled + tekst regelt via useFormStatus
function SubmitButton({
    normalText,
    pendingText = "Bezig...",
}: {
    normalText: string;
    pendingText?: string;
}) {
    const { pending } = useFormStatus();
    return (
        <button
            type="submit"
            disabled={pending}
            className="px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 font-semibold shadow border border-red-700 transition disabled:bg-gray-300 disabled:text-gray-600"
        >
            {pending ? pendingText : normalText}
        </button>
    );
}

// Helemaal gelijk aan SubmitButton, maar dan voor "Ontvriend"
function UnfriendButton() {
    const { pending } = useFormStatus();
    return (
        <button
            type="submit"
            disabled={pending}
            className="px-4 py-2 rounded-xl bg-gray-200 text-gray-800 hover:bg-red-200 font-semibold border border-gray-400 shadow transition disabled:bg-gray-300"
        >
            {pending ? "Bezig..." : "Ontvriend"}
        </button>
    );
}

export default function FriendActionButton({ profile }: Props) {
    const { user } = useUser();

    const isFriend = user?.accepted_friends?.some(
        (f: any) => f.id === profile.id
    );
    const isPending = user?.pending_friends?.some(
        (f: any) => f.id === profile.id
    );

    // 1) Server-action + state voor "voeg toe als vriend"

    const [state, formAction] = useActionState<ActionState>(
        async (prev) => {
            const res = await sendFriendRequest(profile.id);
            // `res` is { success: boolean; error?: string }
            return res;
        },
        // initialState: alleen success, geen error → error is undefined
        { success: false }
    );

    // 2) Server-action + state voor "ontvriend"
    const [unfriendState, unfriendAction] = useActionState<ActionState>(
        async (prev) => {
            const res = await removeFriend(profile.id);
            // `res` is { success: boolean; error?: string }
            return res;
        },
        { success: false }
    );

    // Jezelf niet tonen
    if (user?.id === profile.id) return null;

    // 1️⃣ Al vrienden? Toon "ontvriend"-form
    if (isFriend && !unfriendState.success) {
        return (
            <form action={unfriendAction} className="inline">
                <UnfriendButton />
                {unfriendState.error && (
                    <div className="mt-2 text-sm text-red-500">
                        {unfriendState.error}
                    </div>
                )}
            </form>
        );
    }

    // 2️⃣ Na ontvrienden: bevestigingstekst
    if (unfriendState.success) {
        return (
            <div className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-xl font-semibold border border-gray-300 shadow">
                Je bent niet langer vrienden.
            </div>
        );
    }

    // 3️⃣ Request al verstuurd?
    if (isPending) {
        return (
            <button
                disabled
                className="px-4 py-2 rounded-xl bg-gray-300 text-gray-600 cursor-not-allowed font-semibold border border-gray-400 shadow"
            >
                Vriendschapsverzoek verstuurd
            </button>
        );
    }

    // 4️⃣ Nog geen vriendschap: "voeg toe"-form
    return (
        <form action={formAction}>
            <SubmitButton
                normalText={
                    state.success ? "Verzoek verstuurd!" : "Voeg toe als vriend"
                }
                pendingText="Versturen..."
            />
            {state.error && (
                <div className="mt-2 text-sm text-red-500">{state.error}</div>
            )}
        </form>
    );
}
