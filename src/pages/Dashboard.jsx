import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet default icon paths broken by Vite bundler
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const busIcon = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/3448/3448339.png',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -10],
});

// Invalidate Leaflet map size whenever it becomes visible
function MapResizer() {
    const map = useMap();
    useEffect(() => {
        const timer = setTimeout(() => map.invalidateSize(), 200);
        return () => clearTimeout(timer);
    }, [map]);
    return null;
}

// Fleet data (static for now)
const fleetData = [
    { id: 'BUS-101', driver: 'John Doe',     route: 'R-45 (Central - Airport)', status: 'Active' },
    { id: 'BUS-102', driver: 'Jane Smith',   route: 'R-12 (North - South)',      status: 'Idle'   },
    { id: 'BUS-103', driver: 'Mike Johnson', route: 'R-08 (East - West)',         status: 'Active' },
    { id: 'BUS-104', driver: 'Robert Brown', route: 'R-99 (City Loop)',           status: 'Active' },
];

const navItems = [
    { key: 'dashboard', icon: 'fa-tachometer-alt', label: 'Dashboard' },
    { key: 'fleet',     icon: 'fa-bus',             label: 'Fleet'     },
    { key: 'routes',    icon: 'fa-route',           label: 'Routes'    },
    { key: 'analytics', icon: 'fa-chart-bar',       label: 'Analytics' },
    { key: 'settings',  icon: 'fa-cog',             label: 'Settings'  },
];

export default function Dashboard() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeTab, setActiveTab]     = useState('dashboard');
    const [busData, setBusData]         = useState({
        speed: 0, count: 0, prediction: 0,
        lat: 12.9716, lon: 80.2509,
    });

    // Data polling
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('/fetch.php');
                if (res.ok) {
                    const d = await res.json();
                    setBusData({
                        speed:      d.speed      || 0,
                        count:      d.count      || 0,
                        prediction: d.prediction || 0,
                        lat:        parseFloat(d.lat) || 12.9716,
                        lon:        parseFloat(d.lon) || 80.2509,
                    });
                }
            } catch (err) {
                console.error('Fetch error:', err);
            }
        };
        fetchData();
        const interval = setInterval(fetchData, 500);
        return () => clearInterval(interval);
    }, []);

    const navigate = (key) => {
        setActiveTab(key);
        if (window.innerWidth <= 768) setSidebarOpen(false);
    };

    const predClass =
        busData.prediction < 15 ? 'pred-green' :
        busData.prediction < 30 ? 'pred-yellow' : 'pred-red';

    const activeLabel = navItems.find(n => n.key === activeTab)?.label || 'Dashboard';

    return (
        <div className="dashboard-layout">
            {/* ─── Sidebar ─── */}
            <aside className={`sidebar ${sidebarOpen ? 'active' : ''}`}>
                <div className="logo-container">
                    <img
                        src="/assets/img/logo.jpg"
                        alt="Logo"
                        onError={e => { e.target.src = '/assets/logo.jpg'; }}
                    />
                    <span>Team Dexat</span>
                </div>

                <ul className="nav-links">
                    {navItems.map(({ key, icon, label }) => (
                        <li key={key}>
                            <a
                                href="#"
                                className={activeTab === key ? 'active' : ''}
                                onClick={e => { e.preventDefault(); navigate(key); }}
                            >
                                <i className={`fas ${icon}`}></i>
                                {label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a
                            href="https://team-dexat.wuaze.com/ML/"
                            target="_blank"
                            rel="noreferrer"
                            style={{
                                background: 'linear-gradient(135deg, #000428, #004e92)',
                                color: 'white',
                                boxShadow: '0 4px 15px rgba(0,78,146,0.4)',
                            }}
                        >
                            <i className="fas fa-brain"></i>
                            ML Prediction
                        </a>
                    </li>
                </ul>
            </aside>

            {/* ─── Main Content ─── */}
            <div className="main-content">
                <header>
                    <div className="menu-toggle" onClick={() => setSidebarOpen(o => !o)}>
                        <i className="fas fa-bars"></i>
                    </div>
                    <h1>{activeLabel}</h1>
                    <div className="user-profile">
                        <i className="fas fa-user-circle"></i>
                    </div>
                </header>

                {/* ── Dashboard Section ── */}
                {activeTab === 'dashboard' && (
                    <section className="content-section">
                        <div className="stats-grid">
                            <div className="card red">
                                <div className="card-header">
                                    <span>Speed</span>
                                    <i className="fas fa-tachometer-alt card-icon"></i>
                                </div>
                                <div className="card-value">
                                    {busData.speed} <span style={{ fontSize: '1rem', fontWeight: 400 }}>km/h</span>
                                </div>
                                <div className="card-label">Live Bus Speed</div>
                            </div>

                            <div className="card blue">
                                <div className="card-header">
                                    <span>Passengers</span>
                                    <i className="fas fa-users card-icon"></i>
                                </div>
                                <div className="card-value">{busData.count}</div>
                                <div className="card-label">Current Occupancy</div>
                            </div>

                            <div className="card yellow">
                                <div className="card-header">
                                    <span>Prediction</span>
                                    <i className="fas fa-magic card-icon"></i>
                                </div>
                                <div className="card-value">{busData.prediction}</div>
                                <div className="card-label">
                                    <span className={`prediction-icon ${predClass}`}></span>
                                    Next Stop
                                </div>
                            </div>

                            <div className="card green">
                                <div className="card-header">
                                    <span>Status</span>
                                    <i className="fas fa-satellite-dish card-icon"></i>
                                </div>
                                <div className="card-value" style={{ fontSize: '1rem', marginTop: '8px' }}>
                                    <div style={{ fontSize: '0.9rem' }}>Lat: {busData.lat.toFixed(4)}</div>
                                    <div style={{ fontSize: '0.9rem' }}>Lon: {busData.lon.toFixed(4)}</div>
                                </div>
                                <div className="card-label">GPS Coordinates</div>
                            </div>
                        </div>

                        <div className="map-section">
                            <MapContainer
                                center={[busData.lat, busData.lon]}
                                zoom={13}
                                style={{ height: '100%', width: '100%', borderRadius: '10px' }}
                            >
                                <TileLayer
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />
                                <Marker position={[busData.lat, busData.lon]} icon={busIcon}>
                                    <Popup><b>Bus-101</b><br />Active</Popup>
                                </Marker>
                                <MapResizer />
                            </MapContainer>
                        </div>
                    </section>
                )}

                {/* ── Fleet Section ── */}
                {activeTab === 'fleet' && (
                    <section className="content-section">
                        <div className="fleet-section">
                            <h2>Active Fleet Management</h2>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Bus ID</th>
                                        <th>Driver</th>
                                        <th>Route</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {fleetData.map(bus => (
                                        <tr key={bus.id}>
                                            <td>{bus.id}</td>
                                            <td>{bus.driver}</td>
                                            <td>{bus.route}</td>
                                            <td>
                                                <span className={`status-badge ${bus.status === 'Active' ? 'status-active' : 'status-idle'}`}>
                                                    {bus.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}

                {/* ── Routes Section ── */}
                {activeTab === 'routes' && (
                    <section className="content-section">
                        <div className="card">
                            <h2>Route Optimization</h2>
                            <p style={{ marginTop: '1rem', color: '#666' }}>
                                Route planning and management interface goes here.
                            </p>
                            <div style={{
                                marginTop: '2rem', background: '#eee', height: '300px',
                                borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                <span style={{ color: '#999' }}>Route Map Placeholder</span>
                            </div>
                        </div>
                    </section>
                )}

                {/* ── Analytics Section ── */}
                {activeTab === 'analytics' && (
                    <section className="content-section">
                        <div className="stats-grid">
                            <div className="card">
                                <h3 style={{ marginBottom: '0.75rem', color: 'var(--text-dark)' }}>Daily Ridership</h3>
                                <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary-red)' }}>1,245</div>
                            </div>
                            <div className="card">
                                <h3 style={{ marginBottom: '0.75rem', color: 'var(--text-dark)' }}>Avg Wait Time</h3>
                                <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary-red)' }}>4.5 min</div>
                            </div>
                        </div>
                        <div className="card" style={{ marginTop: '1.5rem' }}>
                            <h3 style={{ color: 'var(--text-dark)' }}>Performance Overview</h3>
                            <div style={{
                                marginTop: '2rem', background: '#eee', height: '250px',
                                borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                <span style={{ color: '#999' }}>Bar Chart Placeholder</span>
                            </div>
                        </div>
                    </section>
                )}

                {/* ── Settings Section ── */}
                {activeTab === 'settings' && (
                    <section className="content-section">
                        <div className="card">
                            <h2>System Settings</h2>
                            <form
                                style={{ maxWidth: '500px', marginTop: '2rem' }}
                                onSubmit={e => e.preventDefault()}
                            >
                                <div className="form-group">
                                    <label className="form-label">Refresh Rate (Polling)</label>
                                    <select style={{
                                        width: '100%', padding: '0.6rem 0.75rem',
                                        borderRadius: '8px', border: '1.5px solid #E5E7EB',
                                        fontSize: '0.95rem', outline: 'none',
                                    }}>
                                        <option>1 Second</option>
                                        <option defaultValue>2 Seconds</option>
                                        <option>5 Seconds</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Notifications</label>
                                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                                        <input type="checkbox" defaultChecked style={{ width: 'auto', cursor: 'pointer' }} />
                                        <span style={{ fontSize: '0.9rem' }}>Enable Email Alerts</span>
                                    </div>
                                </div>
                                <button
                                    className="btn"
                                    style={{ width: 'auto', padding: '0.75rem 2rem' }}
                                >
                                    Save Changes
                                </button>
                            </form>
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
