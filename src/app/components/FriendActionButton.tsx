"use client";

import React from "react";
import { useUser } from "../context/UserContext";
import { sendFriendRequest } from "../actions/sendFriendRequest";
import { removeFriend } from "../actions/removeFriend";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

interface Props {
    profile: {
        id: number;
        name: string;
        path_image_profile: string | null;
    };
}

type ActionState = {
    success: boolean;
    error?: string;
};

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
    const { user, setUser } = useUser();

    const isFriend = user?.accepted_friends?.some(
        (f: any) => f.id === profile.id
    );
    const isPending = user?.pending_friends?.some(
        (f: any) => f.id === profile.id
    );

    // 1) Voeg toe als vriend
    const [state, formAction] = useActionState<ActionState>(
        async () => {
            const res = await sendFriendRequest(profile.id);
            if (res.success && user) {
                setUser({
                    ...user,
                    // push nieuwe pending friend
                    pending_friends: [
                        ...(user.pending_friends ?? []),
                        {
                            id: profile.id,
                            name: profile.name,
                            path_image_profile: profile.path_image_profile,
                            status: "pending",
                        },
                    ],
                });
            }
            return res;
        },
        { success: false }
    );

    // 2) Ontvrienden
    const [unfriendState, unfriendAction] = useActionState<ActionState>(
        async () => {
            const res = await removeFriend(profile.id);
            if (res.success && user) {
                // removed friend => haal 'm uit accepted_friends
                setUser({
                    ...user,
                    accepted_friends: user.accepted_friends.filter(
                        (f: any) => f.id !== profile.id
                    ),
                });
            }
            return res;
        },
        { success: false }
    );

    if (user?.id === profile.id) return null;

    // Al vrienden?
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

    // Net ontvriend
    if (unfriendState.success) {
        return (
            <div className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-xl font-semibold border border-gray-300 shadow">
                Je bent niet langer vrienden.
            </div>
        );
    }

    // Already pending?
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

    // Standaard: stuur nieuw verzoek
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
