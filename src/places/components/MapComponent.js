import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "leaflet-routing-machine";

// Custom hook to add routing control
const RoutingControl = ({ userLocation, destination }) => {
    const map = useMap();

    useEffect(() => {
        if (!userLocation || !destination) return;

        const routingControl = L.Routing.control({
            waypoints: [
                L.latLng(userLocation[0], userLocation[1]),
                L.latLng(destination[0], destination[1]),
            ],
            routeWhileDragging: true,
        }).addTo(map);

        return () => map.removeControl(routingControl);
    }, [map, userLocation, destination]);

    return null;
};

const MapComponent = ({ userLocation, destination }) => {
    return (
        <MapContainer center={userLocation} zoom={13} style={{ height: "400px", width: "100%" }}>
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />
            <Marker position={userLocation}>
                <Popup>Your Location</Popup>
            </Marker>
            <Marker position={destination}>
                <Popup>Destination</Popup>
            </Marker>
            <RoutingControl userLocation={userLocation} destination={destination} />
        </MapContainer>
    );
};

export default MapComponent;
