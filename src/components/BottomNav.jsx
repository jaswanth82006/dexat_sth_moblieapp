import { useNavigate, useLocation } from 'react-router-dom';

const TABS = [
  { path: '/home',     icon: '🏠', label: 'Home'     },
  { path: '/tracking', icon: '🗺️', label: 'Map'      },
  { path: '/alerts',   icon: '🔔', label: 'Alerts'   },
  { path: '/profile',  icon: '👤', label: 'Profile'  },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <nav className="bottom-nav">
      {TABS.map(tab => (
        <button
          key={tab.path}
          className={`nav-tab ${pathname === tab.path ? 'active' : ''}`}
          onClick={() => navigate(tab.path)}
        >
          <span className="nav-icon">{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
