"use client";
import PropTypes from "prop-types";

import {
  APIProvider,
  AdvancedMarker,
  Map,
  Pin,
  useAdvancedMarkerRef,
  useMap,
} from "@vis.gl/react-google-maps";
import { useEffect } from "react";
// const API_KEY = "AIzaSyBeEeKz4H-KQTFABe1UTs9h5KUlpqsZ10Q";
const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_API_KEY;
function ContactMapApi({ lat, lng }) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const center = {
    lat: lat !== "" ? lat : 36.1584582,
    lng: lng !== "" ? lng : 5.7010893,
  };

  return (
    <div className="mt-10">
      <APIProvider libraries={["places", "marker", "drawing"]} apiKey={API_KEY}>
        <div className="h-[420px] relative">
          <Map
            style={{
              borderRadius: "20px",
            }}
            defaultCenter={center}
            defaultZoom={12.5}
            mapId="39481287c9c854d5"
            streetViewControl={false}
            disableDefaultUI={true}
            fullscreenControl={true}
            fullscreenControlOptions={{ position: 9.0 }}
          >
            <AdvancedMarker position={center}>
              <Pin
                background={"#0f9d58"}
                borderColor={"#006425"}
                glyphColor={"#60d98f"}
              />
            </AdvancedMarker>
          </Map>
        </div>
        <MapHandler place={center} marker={marker} />
      </APIProvider>
    </div>
  );
}

export default ContactMapApi;

const MapHandler = ({ place, marker }) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !place || !marker) return;

    if (place.geometry?.viewport) {
      map.fitBounds(place.geometry?.viewport);
    }

    marker.position = place.geometry?.location;
  }, [map, place, marker]);
  return null;
};
