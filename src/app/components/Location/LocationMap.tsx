// app/components/LocationMap.tsx
"use client";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import L from "leaflet";
import React, { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { renderToStaticMarkup } from "react-dom/server";
import {
    FaMapMarkerAlt,
    FaRegComment,
    FaThumbsUp,
    FaCheck,
} from "react-icons/fa";
import { useRouter } from "next/navigation";
import type { Location } from "../../type";
import { useUser } from "../../context/UserContext";
import { useLocation } from "../../context/UserLocationContext";
import { ZoomControl } from "react-leaflet";

import Supercluster from "supercluster";
import { useIsMobile } from "@/app/hooks/useIsMobile";
import AvatarMenu from "../Layout/AvatarMenu";
import FitBelgiumBounds from "./FitBelgium";
import MapFocus from "./MapFocus";

export interface LocationMapProps {
    locations: Location[];
    selectedLocation?: Location | null;
    fullscreen?: boolean;
}

const LocationMapComponent: React.FC<LocationMapProps> = ({
    locations,
    selectedLocation,
    fullscreen,
}) => {
    const { user, loading: userLoading } = useUser();
    const { location: userPos } = useLocation();
    const isMobile = useIsMobile();
    const router = useRouter();
    console.log("user in location map", user);
    const [mapKey] = useState(
        () => `map-${Math.random().toString(36).substr(2, 9)}`
    );
    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
    let profileUrl = "/guest_picture.png";

    if (userLoading) {
        profileUrl = "/undefined_picture.png";
    } else if (user) {
        profileUrl = user.path_image_profile
            ? `${BASE_URL}/storage/${user.path_image_profile}`
            : "/undefined_picture.png";
    }
    const DEFAULT_CENTER: [number, number] = [50.641111, 4.668056];
    const DEFAULT_ZOOM = 7.2;
    function truncate(text: string | undefined | null, maxLength: number) {
        if (!text) return "";
        return text.length > maxLength
            ? text.substring(0, maxLength) + "..."
            : text;
    }
    const getCustomIcon = useCallback((color: string) => {
        const svgMarkup = renderToStaticMarkup(
            <FaMapMarkerAlt size={30} color={color} />
        );
        return L.divIcon({
            html: svgMarkup,
            className: "",
            iconSize: [30, 30],
            iconAnchor: [15, 30],
        });
    }, []);
    console.log("➡️ profileUrl", profileUrl);
    const userIcon = L.divIcon({
        html: `
      <div class="custom-user-marker">
        <img src="${profileUrl}" class="w-8 h-8 rounded-full border-2 border-white shadow-lg" alt="User marker"/>
      </div>
    `,
        className: "",
        iconSize: [40, 40],
        iconAnchor: [20, 40],
    });

    const geoJSONFeatures = useRef<GeoJSON.Feature<GeoJSON.Point, any>[]>([]);

    useEffect(() => {
        geoJSONFeatures.current = locations
            .filter((loc) => loc.latitude != null && loc.longitude != null)
            .map((loc) => ({
                type: "Feature" as const,
                geometry: {
                    type: "Point" as const,
                    coordinates: [loc.longitude, loc.latitude],
                },
                properties: {
                    id: loc.id,
                    name: loc.name,
                    description: loc.description,
                    photo: loc.photo,
                    reviews_count: loc.reviews_count,
                    likes_count: loc.likes_count,
                    checkins_count: loc.checkins_count,
                    color: loc.category?.color ?? "#3388ff",
                },
            }));
    }, [locations]);

    const superclusterIndex = useRef<Supercluster<
        Supercluster.AnyProps,
        Supercluster.AnyProps
    > | null>(null);

    useEffect(() => {
        if (geoJSONFeatures.current.length === 0) {
            superclusterIndex.current = null;
            return;
        }

        const index = new Supercluster<
            Supercluster.AnyProps,
            Supercluster.AnyProps
        >({
            radius: 60,
            maxZoom: 17,
        });
        index.load(geoJSONFeatures.current);
        superclusterIndex.current = index;
    }, [geoJSONFeatures.current.length]);

    const ClusteringLayer: React.FC = () => {
        useEffect(() => {
            const handlePopupClick = (e: MouseEvent) => {
                const target = (e.target as HTMLElement).closest(
                    ".popup-wrapper"
                );
                if (target && target instanceof HTMLElement) {
                    const locationId = target.dataset.locationId;
                    if (locationId) {
                        router.push(`/locations/${locationId}`);
                    }
                }
            };

            document.addEventListener("click", handlePopupClick);
            return () =>
                document.removeEventListener("click", handlePopupClick);
        }, [router]);
        const map = useMap();
        const markersLayerRef = useRef<L.LayerGroup | null>(null);

        const commentSvg = renderToStaticMarkup(
            <FaRegComment className="h-3 w-3 inline-block" />
        );
        const thumbsUpSvg = renderToStaticMarkup(
            <FaThumbsUp className="h-3 w-3 inline-block" />
        );
        const checkSvg = renderToStaticMarkup(
            <FaCheck className="h-3 w-3 inline-block" />
        );

        const update = useCallback(() => {
            const index = superclusterIndex.current;
            const markersLayer = markersLayerRef.current;
            if (!index || !markersLayer) return;

            markersLayer.clearLayers();

            const zoom = map.getZoom();
            const bounds = map.getBounds();
            const bbox: [number, number, number, number] = [
                bounds.getWest(),
                bounds.getSouth(),
                bounds.getEast(),
                bounds.getNorth(),
            ];

            const clusters = index.getClusters(bbox, zoom);

            clusters.forEach((cluster) => {
                const [lon, lat] = cluster.geometry.coordinates;
                const props = cluster.properties as any;

                if (props.cluster) {
                    const pointCount: number = props.point_count as number;
                    let color = "rgba(51, 136, 255, 0.6)";
                    if (pointCount > 50) color = "rgba(220, 53, 69, 0.8)";
                    else if (pointCount > 20) color = "rgba(255, 165, 0, 0.7)";
                    const size = Math.min(50 + pointCount, 60);

                    const html = `<div style="
                        width: ${size}px;
                        height: ${size}px;
                        line-height: ${size}px;
                        background-color: ${color};
                        border-radius: 50%;
                        border: 2px solid #fff;
                        color: #fff;
                        font-size: 14px;
                        font-weight: bold;
                        text-align: center;
                    ">${pointCount}</div>`;

                    const marker = L.marker([lat, lon], {
                        icon: L.divIcon({
                            html,
                            className: "",
                            iconSize: [size, size],
                            iconAnchor: [size / 2, size / 2],
                        }),
                    });

                    if (typeof cluster.id === "number") {
                        marker.on("click", () => {
                            const expansionZoom = index.getClusterExpansionZoom(
                                cluster.id as number
                            );
                            map.setView([lat, lon], expansionZoom);
                        });
                    }

                    markersLayer.addLayer(marker);
                } else {
                    const color = props.color as string;
                    const icon = getCustomIcon(color);

                    const popupHtml = `
                                <div 
                                    class="popup-wrapper cursor-pointer p-2 w-[200px] rounded bg-white dark:bg-gray-800 text-black dark:text-white"
                                    data-location-id="${props.id}"
                                >
                                    <h3 class="text-lg font-bold leading-tight mb-2 break-words">
                                    ${props.name}
                                    </h3>
                                    <div class="flex items-start gap-2">
                                ${
                                    props.photo
                                        ? `<div class="w-20 h-20 flex-shrink-0 overflow-hidden rounded">
                                        <img 
                                            src="${BASE_URL}/storage/${props.photo}" 
                                            alt="${props.name}" 
                                            class="w-full h-full object-cover align-top" />
                                        </div>`
                                        : ""
                                }
                                <div class="flex-1 flex items-start">
                                    <p class="text-xs text-gray-600 dark:text-gray-300 break-words max-h-20 overflow-hidden leading-snug">
                                    ${truncate(props.description, 100)}
                                    </p>
                                </div>
                                </div>
                                    <div class="flex justify-center items-center text-xs text-gray-500 dark:text-gray-400 space-x-4 mt-2">
                                    <div class="flex items-center gap-1">${commentSvg} ${
                        props.reviews_count
                    }</div>
                                    <div class="flex items-center gap-1">${thumbsUpSvg} ${
                        props.likes_count
                    }</div>
                                    <div class="flex items-center gap-1">${checkSvg} ${
                        props.checkins_count
                    }</div>
                                    </div>
                                </div>
                                `;
                    const marker = L.marker([lat, lon], { icon });
                    marker.bindPopup(popupHtml);

                    markersLayer.addLayer(marker);
                }
            });
        }, [map, getCustomIcon, router]);

        useEffect(() => {
            markersLayerRef.current = L.layerGroup().addTo(map);
            update();
            map.on("moveend zoomend", update);

            return () => {
                map.off("moveend zoomend", update);
                if (markersLayerRef.current) {
                    markersLayerRef.current.clearLayers();
                    map.removeLayer(markersLayerRef.current);
                    markersLayerRef.current = null;
                }
            };
        }, [map, update]);

        return null;
    };

    function ResizeHandler() {
        const map = useMap();
        useEffect(() => {
            setTimeout(() => {
                map.invalidateSize();
            }, 0);
        }, [map]);
        return null;
    }

    return (
        <div
            className={
                fullscreen
                    ? "fixed inset-0 overflow-hidden z-30"
                    : "rounded-full relative z-0 overflow-hidden w-[300px] h-[300px] mx-auto shadow-lg border-4 border-blue-500"
            }
        >
            <div className="h-full w-full">
                <MapContainer
                    key={mapKey}
                    dragging={!isMobile}
                    touchZoom={!isMobile}
                    doubleClickZoom={!isMobile}
                    scrollWheelZoom={!isMobile}
                    maxZoom={17}
                    minZoom={7}
                    style={{ touchAction: "pan-y" }}
                    className="w-full h-full"
                    zoomControl={false}
                >
                    {selectedLocation && (
                        <MapFocus location={selectedLocation} />
                    )}{" "}
                    <ZoomControl position="bottomright" />
                    <FitBelgiumBounds />
                    <ResizeHandler />
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/">OSM</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    {!userLoading && (
                        <Marker
                            position={
                                userPos
                                    ? [userPos.latitude, userPos.longitude]
                                    : DEFAULT_CENTER
                            }
                            icon={userIcon}
                            eventHandlers={{
                                click: () =>
                                    router.push(
                                        user ? `/profile/${user.id}` : "/login"
                                    ),
                            }}
                        />
                    )}
                    <ClusteringLayer />
                </MapContainer>
            </div>
        </div>
    );
};

const LocationMap = dynamic(() => Promise.resolve(LocationMapComponent), {
    ssr: false,
});

export default LocationMap;
