import { useState } from 'react';
import { useNavigate as useNav } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { 
  Warning, 
  TrafficSignal, 
  Info, 
  CheckCircle, 
  BellSlash, 
  House, 
  MapTrifold, 
  Bell, 
  User 
} from '@phosphor-icons/react';

const ALERTS = [
  { id: 1, type: 'high',  cat: 'Bus',     title: 'High Occupancy Alert',       desc: 'Bus 21G is 92% full. Consider boarding next bus.',        time: '2 min ago'  },
  { id: 2, type: 'info',  cat: 'Bus',     title: 'Bus Arriving Soon',           desc: 'Bus 21G will reach your stop in 3 minutes.',              time: '5 min ago'  },
  { id: 3, type: 'info',  cat: 'Traffic', title: 'Traffic Signal Priority',     desc: 'Enabled for Bus 21G at T. Nagar Junction.',               time: '8 min ago'  },
  { id: 4, type: 'med',   cat: 'Service', title: 'Service Update',              desc: 'Route 45 is diverted due to work at Anna Salai.',         time: '1 hr ago'   },
  { id: 5, type: 'ok',    cat: 'Traffic', title: 'All Clear',                   desc: 'Traffic normal on your saved route.',                      time: '1 hr ago'   },
  { id: 6, type: 'high',  cat: 'Bus',     title: 'High Crowd – Bus MTC 45',     desc: 'Bus MTC 45 (Adyar-Anna Nagar) at 92% capacity.',          time: '2 hr ago'   },
  { id: 7, type: 'med',   cat: 'Traffic', title: 'Traffic Congestion',          desc: 'Heavy traffic on Anna Salai. Expect 10 min delay.',       time: '3 hr ago'   },
  { id: 8, type: 'info',  cat: 'Service', title: 'New Route Added',             desc: 'Route MTC 50C added between Velachery and Broadway.',     time: '5 hr ago'   },
];

const ICON_MAP = { 
  high: <Warning weight="fill" />, 
  med:  <TrafficSignal weight="fill" />, 
  info: <Info weight="fill" />, 
  ok:   <CheckCircle weight="fill" /> 
};

export default function Alerts() {
  const navigate = useNav();
  const [filter, setFilter] = useState('All');
  const cats = ['All', 'Bus', 'Traffic', 'Service'];

  const visible = filter === 'All' ? ALERTS : ALERTS.filter(a => a.cat === filter);

  return (
    <div className="app-shell">
      <PageHeader title="🔔 Alerts" back backTo="/home" />

      <div className="page-content">
        {/* Filter tabs */}
        <div className="tab-pills">
          {cats.map(c => (
            <div key={c} className={`tab-pill ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>
              {c}
            </div>
          ))}
        </div>

        {/* Today group */}
        <div style={{ padding: '8px 16px 4px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>
          Today
        </div>

        <div className="card stagger-children">
          {visible.map(alert => (
            <div key={alert.id} className="alert-card">
              <div className={`alert-icon-wrap ${alert.type}`}>
                {ICON_MAP[alert.type]}
              </div>
              <div className="alert-body">
                <div className="alert-title">{alert.title}</div>
                <div className="alert-desc">{alert.desc}</div>
                <div className="alert-time">{alert.time}</div>
              </div>
            </div>
          ))}
        </div>

        {visible.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}><BellSlash weight="fill" /></div>
            <div style={{ fontWeight: 600 }}>No {filter} alerts</div>
          </div>
        )}
      </div>

      <BottomNavBar active="alerts" />
    </div>
  );
}

function BottomNavBar({ active }) {
  const navigate = useNav();
  const tabs = [
    { key: 'home', icon: <House weight="fill" />, label: 'Home', path: '/home' },
    { key: 'tracking', icon: <MapTrifold weight="fill" />, label: 'Map', path: '/tracking' },
    { key: 'alerts', icon: <Bell weight="fill" />, label: 'Alerts', path: '/alerts' },
    { key: 'profile', icon: <User weight="fill" />, label: 'Profile', path: '/profile' },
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
