import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Search, Navigation, MapPin } from 'lucide-react';

// Fix for default marker icons in Leaflet + React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

function LocationMarker({ position, setPosition, setAddress }) {
  const map = useMapEvents({
    click(e) {
      setPosition(e.latlng);
      map.flyTo(e.latlng, map.getZoom());
      // Reverse Geocoding
      fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${e.latlng.lat}&lon=${e.latlng.lng}`)
        .then(res => res.json())
        .then(data => setAddress(data.display_name))
        .catch(() => {});
    },
    locationfound(e) {
      setPosition(e.latlng);
      map.flyTo(e.latlng, 16);
    },
  });

  return position === null ? null : (
    <Marker position={position}></Marker>
  );
}

function ChangeView({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center, 13);
  }, [center, map]);
  return null;
}

const CITY_COORDS = {
  'Delhi': [28.6139, 77.2090],
  'Mumbai': [19.0760, 72.8777],
  'Bangalore': [12.9716, 77.5946],
  'Hyderabad': [17.3850, 78.4867],
  'Chennai': [13.0827, 80.2707],
  'Pune': [18.5204, 73.8567],
  'Kolkata': [22.5726, 88.3639],
  'Jaipur': [26.9124, 75.7873],
  'Ahmedabad': [23.0225, 72.5714],
  'Chandigarh': [30.7333, 76.7794],
};

export default function MapPicker({ selectedCity, position, setPosition }) {
  const [search, setSearch] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const center = CITY_COORDS[selectedCity] || [28.6139, 77.2090];

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(search + ' ' + selectedCity)}`);
      const data = await res.json();
      if (data.length > 0) {
        const { lat, lon, display_name } = data[0];
        const newPos = { lat: parseFloat(lat), lng: parseFloat(lon) };
        setPosition(newPos);
        setAddress(display_name);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {/* Search Bar Overlay */}
      <div style={{ position: 'absolute', top: 12, left: 52, right: 12, zIndex: 1000, display: 'flex', gap: 8 }}>
        <form onSubmit={handleSearch} style={{ flex: 1, display: 'flex' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.4)' }} />
            <input 
              className="form-input" 
              placeholder="Search for area or landmark..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: 36, background: 'rgba(26,9,56,0.9)', backdropFilter: 'blur(10px)', height: 40, fontSize: 13 }} 
            />
          </div>
        </form>
        <button 
          type="button"
          onClick={() => {
            const map = document.querySelector('.leaflet-container')._leaflet_map;
            map.locate();
          }}
          disabled={loading}
          style={{ width: 40, height: 40, background: 'rgba(124,58,237,0.9)', border: 'none', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}
        >
          <Navigation size={18} />
        </button>
      </div>

      <div style={{ height: '320px', width: '100%', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
        <MapContainer
          center={center}
          zoom={13}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <ChangeView center={center} />
          <LocationMarker position={position} setPosition={setPosition} setAddress={setAddress} />
        </MapContainer>
      </div>

      <div style={{ padding: '10px 14px', background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.15)', borderTop: 'none', borderRadius: '0 0 16px 16px', color: '#c4b5fd', fontSize: '11px', display: 'flex', gap: 8, alignItems: 'start' }}>
        <MapPin size={12} style={{ marginTop: 2, flexShrink: 0 }} />
        <div style={{ lineHeight: 1.4 }}>
          {address || "Click on the map or use search to set the exact location."}
        </div>
      </div>
    </div>
  );
}
