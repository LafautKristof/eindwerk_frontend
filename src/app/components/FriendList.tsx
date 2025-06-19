import UserItem from "./UserItem";

export default function FriendList({
    friends,
    type,
}: {
    friends: any[];
    type?: "incoming" | "outgoing" | "friends";
}) {
    if (friends.length === 0) return <p>Geen resultaten.</p>;

    return (
        <ul>
            {friends.map((f) => {
                const profile = f.friend || f.user || {};
                // console.log("friendshipid in friendlist", f.id);
                return (
                    <UserItem
                        key={profile.id}
                        user={profile}
                        friendshipId={profile.id}
                        type={type}
                    />
                );
            })}
        </ul>
    );
}
