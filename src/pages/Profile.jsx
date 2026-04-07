import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/PageHeader';
import { 
  Bell, 
  Star, 
  ClockCounterClockwise, 
  Gear, 
  Question, 
  Info, 
  SignOut, 
  House, 
  MapTrifold, 
  User,
  Bus
} from '@phosphor-icons/react';

export default function Profile() {
  const navigate     = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => { logout(); navigate('/'); };

  const items = [
    { icon: <Bell weight="fill" />,              title: 'My Alerts',      sub: 'Manage your bus alerts',    path: '/alerts'        },
    { icon: <Star weight="fill" />,              title: 'Favorites',       sub: 'Saved routes & stops',      path: null             },
    { icon: <ClockCounterClockwise weight="fill" />, title: 'Travel History',  sub: 'Your past journeys',        path: null             },
    { icon: <Gear weight="fill" />,              title: 'Settings',        sub: 'App preferences',           path: '/settings'      },
    { icon: <Question weight="fill" />,          title: 'Help & Support',  sub: 'FAQs and contact us',       path: null             },
    { icon: <Info weight="fill" />,              title: 'About',          sub: 'Version 1.0.0 · DEXAT Team', path: null             },
  ];

  return (
    <div className="app-shell">
      {/* Hero */}
      <div className="profile-hero">
        <div className="profile-avatar">
          {user?.role === 'admin' ? <Gear weight="fill" size={36} /> : user?.name?.[0]?.toUpperCase() || <User weight="fill" size={36} />}
        </div>
        <div className="profile-name">{user?.name || 'Guest'}</div>
        <div className="profile-email">{user?.email}</div>
        <div className="profile-role-badge">
          {user?.role === 'admin' ? <><Gear weight="fill" style={{marginRight:4}} /> Admin</> : <><Bus weight="fill" style={{marginRight:4}} /> Commuter</>}
        </div>
      </div>

      <div className="page-content stagger-children">
        <div className="divider" style={{ height: 4 }} />
        <div className="card">
          {items.map(item => (
            <div key={item.title} className="menu-item" onClick={() => item.path && navigate(item.path)}>
              <div className="menu-icon">{item.icon}</div>
              <div className="menu-text">
                <div className="menu-title">{item.title}</div>
                {item.sub && <div className="menu-sub">{item.sub}</div>}
              </div>
              <div className="menu-arrow">›</div>
            </div>
          ))}
        </div>

        <div style={{ padding: 16 }}>
          <button className="btn btn-outline btn-full" style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={handleLogout}>
            <SignOut weight="bold" style={{ marginRight: 8 }} /> Logout
          </button>
        </div>
      </div>

      <BottomNavBar active="profile" />
    </div>
  );
}

function BottomNavBar({ active }) {
  const navigate = useNavigate();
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
