import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useBusData } from '../hooks/useBusData';
import OccupancyBadge from '../components/OccupancyBadge';
import { 
  CaretLeft, 
  Bell, 
  ArrowRight 
} from '@phosphor-icons/react';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:       'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:     'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const busIcon = L.icon({
  iconUrl:     'https://cdn-icons-png.flaticon.com/512/3448/3448339.png',
  iconSize:    [36, 36],
  iconAnchor:  [18, 18],
  popupAnchor: [0, -20],
});

const stopIcon = L.divIcon({
  html: '<div style="width:12px;height:12px;background:#C62828;border:2px solid white;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,.3)"></div>',
  iconSize: [12, 12], iconAnchor: [6, 6], className: '',
});

const ROUTE_STOPS = [
  [13.0827, 80.2707], // Broadway
  [13.0569, 80.2361], // Koyambedu
  [13.0418, 80.2341], // T. Nagar
  [13.0012, 80.2565], // Adyar
  [12.9249, 80.1000], // Tambaram
];

function CenterMap({ pos }) {
  const map = useMap();
  useEffect(() => { map.panTo(pos, { animate: true }); }, [pos, map]);
  return null;
}

export default function LiveTracking() {
  const navigate  = useNavigate();
  const busData   = useBusData();
  const [sheet, setSheet] = useState(true);

  const busPos = [busData.lat, busData.lon];

  return (
    <div className="app-shell" style={{ position: 'relative' }}>
      {/* Full-screen map */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <MapContainer center={busPos} zoom={12} style={{ height: '100%', width: '100%' }} zoomControl={false}>
          <TileLayer
            attribution='&copy; OpenStreetMap'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {/* Route polyline */}
          <Polyline positions={ROUTE_STOPS} color="#C62828" weight={4} opacity={0.7} dashArray="6 4" />
          {/* Stop markers */}
          {ROUTE_STOPS.map((pos, i) => (
            <Marker key={i} position={pos} icon={stopIcon} />
          ))}
          {/* Live bus */}
          <Marker position={busPos} icon={busIcon}>
            <Popup>
              <b>Bus 21G – LIVE</b><br />
              Speed: {busData.speed} km/h<br />
              Passengers: {busData.count}/{busData.capacity}
            </Popup>
          </Marker>
          <CenterMap pos={busPos} />
        </MapContainer>
      </div>

      {/* Top bar overlay */}
      <div style={{ position: 'relative', zIndex: 10, pointerEvents: 'none' }}>
        <div className="page-header" style={{ background: 'rgba(255,255,255,.92)', backdropFilter: 'blur(8px)', pointerEvents: 'all' }}>
          <div className="back-btn" onClick={() => navigate('/home')}><CaretLeft weight="bold" /></div>
          <h1>Live Tracking</h1>
          <div className="header-right">
            <span className="live-badge"><span className="live-dot"/>LIVE</span>
          </div>
        </div>
      </div>

      {/* Bottom sheet */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: 'white', borderRadius: '20px 20px 0 0',
        boxShadow: '0 -4px 30px rgba(0,0,0,.15)',
        zIndex: 10, padding: '0 0 24px',
        transform: sheet ? 'translateY(0)' : 'translateY(calc(100% - 60px))',
        transition: 'transform .35s ease',
      }}>
        {/* Handle */}
        <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 0', cursor: 'pointer' }} onClick={() => setSheet(s => !s)}>
          <div style={{ width: 40, height: 4, background: 'var(--border)', borderRadius: 4 }} />
        </div>

        <div style={{ padding: '12px 16px' }}>
          {/* Bus header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 800 }}>Bus 21G</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Broadway → Tambaram</div>
            </div>
            <OccupancyBadge level={busData.occupancyLevel} pct={busData.occupancyPct} />
          </div>

          {/* Live stats */}
          <div style={{ display: 'flex', justifyContent: 'space-around', background: 'var(--bg)', borderRadius: 12, padding: 14, marginBottom: 14 }}>
            <div className="stat-chip">
              <div className="value">{busData.count}/{busData.capacity}</div>
              <div className="label">Passengers</div>
            </div>
            <div style={{ width: 1, background: 'var(--border)' }} />
            <div className="stat-chip">
              <div className="value">{busData.occupancyPct}%</div>
              <div className="label">Occupancy</div>
            </div>
            <div style={{ width: 1, background: 'var(--border)' }} />
            <div className="stat-chip">
              <div className="value">{busData.speed}</div>
              <div className="label">km/h</div>
            </div>
          </div>

          {/* Next stops */}
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-dark)', marginBottom: 8 }}>Next Stops</div>
          {['Koyambedu','T. Nagar','Adyar','Tambaram'].map((st, i) => (
            <div key={st} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0', borderBottom: i < 3 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: i === 0 ? 'var(--success)' : 'var(--border)', flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: 13, color: 'var(--text-medium)' }}>{st}</span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{['2:35 PM','2:42 PM','2:50 PM','3:05 PM'][i]}</span>
            </div>
          ))}

          <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
            <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={() => navigate('/alerts')}>
              <Bell weight="fill" style={{ marginRight: 6 }} /> Set Alert
            </button>
            <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => navigate('/bus-details')}>
              View Details <ArrowRight weight="bold" style={{ marginLeft: 6 }} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
