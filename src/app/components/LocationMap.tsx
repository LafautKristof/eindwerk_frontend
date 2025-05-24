"use client";

import React from "react";
import { MapContainer, Marker, TileLayer, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import L from "leaflet";
import { renderToStaticMarkup } from "react-dom/server";
import {
    FaMapMarkerAlt,
    FaRegComment,
    FaThumbsUp,
    FaCheck,
} from "react-icons/fa";
import { useRouter } from "next/navigation";
import type { Location } from "@/app/type";
import { useUser } from "../context/UserContext";
import { useLocation } from "../context/LocationContext";

export interface LocationMapProps {
    locations: Location[];
}

const DEFAULT_CENTER: [number, number] = [51.037861, 4.240528]; // Vaste center
const DEFAULT_ZOOM = 8;

const LocationMap: React.FC<LocationMapProps> = ({ locations }) => {
    const { user, loading } = useUser();
    const { location: userLocation } = useLocation();
    const router = useRouter();
    console.log(userLocation);
    const getCustomIcon = (color: string) => {
        const svg = renderToStaticMarkup(
            <FaMapMarkerAlt size={30} color={color} />
        );
        return L.divIcon({ html: svg, className: "" });
    };

    const profileUrl = loading
        ? "/undefined_picture.png" // tijdens loading fallback
        : user
        ? user.path_image_profile || "/undefined_picture.png"
        : "/guest_picture.png"; // gast

    // Icon voor ingelogde user of gast
    const userIcon = L.divIcon({
        html: `
            <div class="custom-user-marker">
                <img 
                  src="${profileUrl}" 
                  class="w-8 h-8 rounded-full border-2 border-white shadow-lg"
                  alt="User marker"
                />
            </div>
        `,
        className: "",
        iconSize: [40, 40],
        iconAnchor: [20, 20],
    });

    return (
        <MapContainer
            center={DEFAULT_CENTER}
            zoom={DEFAULT_ZOOM}
            scrollWheelZoom={false}
            className="h-[500px] w-full"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/">OSM</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {!loading && (
                <Marker
                    position={
                        userLocation
                            ? [userLocation.latitude, userLocation.longitude]
                            : DEFAULT_CENTER
                    }
                    icon={userIcon}
                    eventHandlers={{
                        click: () => {
                            if (user) {
                                router.push("/profile"); // ingelogde user naar profiel
                            } else {
                                router.push("/login"); // gast naar login
                            }
                        },
                    }}
                />
            )}
            {locations.map((loc) => {
                if (loc.latitude == null || loc.longitude == null) return null;
                return (
                    <Marker
                        key={loc.id}
                        position={[loc.latitude, loc.longitude]}
                        icon={getCustomIcon(loc.category.color ?? "#3388ff")}
                    >
                        <Popup maxWidth={200} minWidth={200}>
                            <div
                                onClick={() =>
                                    router.push(`/locations/${loc.id}`)
                                }
                                className="cursor-pointer p-2 w-[200px]"
                            >
                                {/* Titel bovenaan */}
                                <h3 className="text-lg font-bold leading-tight mb-2 break-words">
                                    {loc.name}
                                </h3>
                                {/* Flex row: foto links, description rechts */}
                                <div className="flex items-start gap-2">
                                    {loc.photo && (
                                        <div className="w-20 h-20 flex-shrink-0 overflow-hidden rounded">
                                            <img
                                                src={loc.photo}
                                                alt={loc.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    )}
                                    <p className="text-xs text-gray-600 flex-1 break-words">
                                        {loc.description}
                                    </p>
                                </div>
                                {/* Iconen onderaan */}
                                <div className="flex justify-center items-center text-xs text-gray-500 space-x-4 mt-2">
                                    <div className="flex items-center gap-1">
                                        <FaRegComment />
                                        {loc.reviews_count}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <FaThumbsUp />
                                        {loc.likes_count}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <FaCheck />
                                        {loc.checkins_count}
                                    </div>
                                </div>
                            </div>
                        </Popup>
                    </Marker>
                );
            })}
        </MapContainer>
    );
};

export default LocationMap;
