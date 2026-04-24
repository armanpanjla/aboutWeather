"use client"

import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"


interface Props {
  onLocationSelect: (lat: number, lng: number) => void
}
function LocationPicker({onLocationSelect}:Props){
  useMapEvents({
    click(e : L.LeafletMouseEvent) {
      const {lat , lng} =e.latlng
      onLocationSelect(lat,lng)
    }
  })
  return null
}


export const LeafMap = ({onLocationSelect}:Props) => {
  return (<MapContainer center={[20, 0]} zoom={2} style={{ height: "400px", width: "100%" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <LocationPicker onLocationSelect={onLocationSelect} />
    </MapContainer>);
};
