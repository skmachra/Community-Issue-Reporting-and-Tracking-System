"use client";

import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

export default function IssueMap({
    reports,
}) {
    return (
        <MapContainer
            center={[
                26.2389,
                73.0243,
            ]}
            zoom={12}
            style={{
                height:
                    "500px",
                width:
                    "100%",
            }}
        >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {reports.map(
                (
                    report
                ) => (
                    <Marker
                        key={
                            report._id
                        }
                        position={[
                            report.latitude,
                            report.longitude,
                        ]}
                    >
                        <Popup>
                            <div>
                                <h3>
                                    {
                                        report.title
                                    }
                                </h3>

                                <p>
                                    {
                                        report.category
                                    }
                                </p>

                                <p>
                                    {
                                        report.status
                                    }
                                </p>
                            </div>
                        </Popup>
                    </Marker>
                )
            )}
        </MapContainer>
    );
}