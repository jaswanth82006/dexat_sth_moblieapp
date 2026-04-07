import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBusData } from '../hooks/useBusData';
import OccupancyBadge from '../components/OccupancyBadge';
import AppLogo from '../components/AppLogo';
import { 
  Bell, 
  MapPin, 
  MagnifyingGlass, 
  MapTrifold, 
  Star, 
  Question, 
  Bus, 
  Robot, 
  Users,
  Timer,
  House,
  User
} from '@phosphor-icons/react';

const SIMULATED_BUSES = [
  { id: '12B',    route: 'Thiruvanmiyur → Koyambedu', eta: '8 min',  pct: 45, count: 27, cap: 60 },
  { id: 'MTC 45', route: 'Adyar → Anna Nagar',        eta: '10 min', pct: 92, count: 55, cap: 60 },
];

export default function Home() {
  const navigate     = useNavigate();
  const { user }     = useAuth();
  const busData      = useBusData();

  const liveBus = {
    id:    '21G',
    route: 'Broadway → Tambaram',
    eta:   '5 min',
    pct:   busData.occupancyPct,
    count: busData.count,
    cap:   busData.capacity,
    level: busData.occupancyLevel,
    live:  true,
  };

  const allBuses = [liveBus, ...SIMULATED_BUSES.map(b => ({
    ...b,
    level: b.pct < 40 ? 'Low' : b.pct < 75 ? 'Medium' : 'High',
    live: false,
  }))];

  const quickActions = [
    { icon: <MapTrifold weight="fill" />, label: 'Plan Route',   cls: 'red',    path: '/route-planner'  },
    { icon: <Bell weight="fill" />,       label: 'Alerts',        cls: 'blue',   path: '/alerts'         },
    { icon: <Star weight="fill" />,       label: 'Favorites',     cls: 'orange', path: '/profile'        },
    { icon: <Question weight="fill" />,   label: 'Help',          cls: 'green',  path: '/settings'       },
  ];

  return (
    <div className="app-shell">
      {/* Header */}
      <div className="home-header">
        <div className="home-top">
          <div className="home-brand">
            <AppLogo size={36} border={false} style={{ marginRight: 6 }} />
            Smart Transport Hub
          </div>
          <div className="home-notif" onClick={() => navigate('/alerts')}>
            <Bell weight="fill" />
          </div>
        </div>
        <div className="home-location"><MapPin weight="fill" size={14} style={{ marginRight: 4 }} /> Chennai, Tamil Nadu</div>
        <div className="home-search-wrap" onClick={() => navigate('/tracking')}>
          <MagnifyingGlass weight="bold" size={18} /> Search bus number or route…
        </div>
      </div>

      <div className="page-content stagger-children">
        {/* Quick Actions */}
        <div className="quick-actions">
          {quickActions.map(qa => (
            <div key={qa.label} className="quick-action" onClick={() => navigate(qa.path)}>
              <div className={`qa-icon ${qa.cls}`}>{qa.icon}</div>
              <span className="qa-label">{qa.label}</span>
            </div>
          ))}
        </div>

        <div className="divider" />

        {/* Nearby Buses */}
        <div className="section-header">
          <span className="section-title"><Bus weight="fill" /> Live Buses Near You</span>
          <span className="section-link" onClick={() => navigate('/tracking')}>See All</span>
        </div>

        <div className="card">
          {allBuses.map(bus => (
            <div key={bus.id} className="bus-row" onClick={() => navigate('/bus-details')}>
              <div className={`bus-number-badge ${bus.live ? 'live' : ''}`}>{bus.id}</div>
              <div className="bus-info">
                <div className="bus-route">{bus.route}</div>
                <div className="bus-eta"><Timer weight="bold" size={14} /> ETA {bus.eta} &nbsp;·&nbsp; {bus.count}/{bus.cap} passengers</div>
              </div>
              <div className="bus-right">
                <OccupancyBadge level={bus.level} pct={bus.pct} />
                {bus.live && <span className="live-badge"><span className="live-dot"/>LIVE</span>}
              </div>
            </div>
          ))}
        </div>

        <div className="divider" />

        {/* AI Recommendation Teaser */}
        <div className="section-header">
          <span className="section-title"><Robot weight="fill" /> AI Recommendation</span>
          <span className="section-link" onClick={() => navigate('/ai-routes')}>View</span>
        </div>
        <div className="card card-padded" style={{ background: 'linear-gradient(135deg,#fff8f8,#fff)', borderLeft: '4px solid var(--primary)', cursor:'pointer' }}
          onClick={() => navigate('/ai-routes')}>
          <div style={{ fontWeight: 700, color: 'var(--primary)', marginBottom: 4 }}>Route 21G is Best for You ✓</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            Less crowd & smoother traffic · AI traffic signal priority enabled
          </div>
          <button className="btn btn-primary btn-sm" style={{ marginTop: 10 }} onClick={e=>{e.stopPropagation();navigate('/ai-routes');}}>
            View Recommendation →
          </button>
        </div>

        <div className="divider" />

        {/* Bus Occupancy Snapshot */}
        <div className="section-header">
          <span className="section-title"><Users weight="fill" /> Bus 21G Occupancy</span>
          <span className="section-link" onClick={() => navigate('/occupancy')}>Details</span>
        </div>
        <div className="card card-padded">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 32, fontWeight: 800 }}>{busData.count}<span style={{ fontSize: 16, fontWeight: 500, color: 'var(--text-muted)' }}>/{busData.capacity}</span></div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>People Inside</div>
            </div>
            <OccupancyBadge level={busData.occupancyLevel} pct={busData.occupancyPct} />
          </div>
          <div style={{ marginTop: 12, background: 'var(--bg)', borderRadius: 8, height: 8, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${busData.occupancyPct}%`, background: busData.occupancyLevel === 'Low' ? 'var(--success)' : busData.occupancyLevel === 'Medium' ? 'var(--warning)' : 'var(--danger)', borderRadius: 8, transition: 'width 0.5s ease' }} />
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
            {busData.occupancyLevel === 'High' ? '⚠️ High crowd expected — consider next bus' :
             busData.occupancyLevel === 'Medium' ? '🟡 Moderate crowd — board comfortably' :
             '🟢 Low crowd — great time to board!'}
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <BottomNavBar active="home" />
    </div>
  );
}

function BottomNavBar({ active }) {
  const navigate = useNavigate();
  const tabs = [
    { key: 'home',     icon: <House weight="fill" />, label: 'Home',    path: '/home'     },
    { key: 'tracking', icon: <MapTrifold weight="fill" />, label: 'Map',     path: '/tracking' },
    { key: 'alerts',   icon: <Bell weight="fill" />,  label: 'Alerts',  path: '/alerts'   },
    { key: 'profile',  icon: <User weight="fill" />,  label: 'Profile', path: '/profile'  },
  ];
  return (
    <nav className="bottom-nav">
      {tabs.map(t => (
        <button key={t.key} className={`nav-tab ${active === t.key ? 'active' : ''}`} onClick={() => navigate(t.path)}>
          <span className="nav-icon">{t.icon}</span>{t.label}
        </button>
      ))}
    </nav>
  );
}
