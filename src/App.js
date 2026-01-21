import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './App.css';

function App() {
  const dakar = [14.7167, -17.4677];
  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #1a365d 0%, #2d5aa0 100%)', color: 'white', padding: '2rem', textAlign: 'center'}}>
      <h1 style={{fontSize: '2.5rem'}}>🗺️ Weather Maps EIT ISEP</h1>
      <MapContainer center={dakar} zoom={12} style={{height: '500px', width: '90%', maxWidth: '800px', margin: '0 auto 2rem', borderRadius: '15px'}}>
        <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
        <Marker position={dakar}>
          <Popup><b>🏛️ Dakar, Sénégal</b><br/>📍 ISEP Abdoulaye LY Thiès<br/>👨‍💻 Ibrahima Tall React Dev</Popup>
        </Marker>
      </MapContainer>
      <p>Portfolio React 8/10 🚀</p>
    </div>
  );
}
export default App;
