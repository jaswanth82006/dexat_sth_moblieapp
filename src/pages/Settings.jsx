import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { 
  Gear, 
  Lock, 
  Notebook, 
  Fingerprint 
} from '@phosphor-icons/react';

function Toggle({ checked: init = true }) {
  const [on, setOn] = useState(init);
  return (
    <label className="toggle">
      <input type="checkbox" checked={on} onChange={() => setOn(o => !o)} />
      <div className="toggle-track" />
      <div className="toggle-thumb" />
    </label>
  );
}

export default function Settings() {
  return (
    <div className="app-shell">
      <PageHeader title={<><Gear weight="fill" style={{marginRight:8}}/> Settings</>} back backTo="/profile" />

      <div className="page-content stagger-children">

        {/* Preferences */}
        <div style={{ padding: '12px 16px 4px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Preferences</div>
        <div className="card">
          {[
            { title: 'Language', val: 'English' },
            { title: 'Theme',    val: 'Light'   },
          ].map(item => (
            <div key={item.title} className="menu-item">
              <div className="menu-text"><div className="menu-title">{item.title}</div></div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{item.val} ›</div>
            </div>
          ))}
        </div>

        {/* Notifications */}
        <div style={{ padding: '12px 16px 4px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Notifications</div>
        <div className="card">
          {[
            { title: 'Bus Arrivals',    sub: 'Get notified when your bus is near', on: true  },
            { title: 'Crowding Alerts', sub: 'Alerts when bus exceeds 75% capacity', on: true  },
            { title: 'Traffic Alerts',  sub: 'Road diversions & congestion updates', on: false },
            { title: 'Service Updates', sub: 'Route changes and cancellations',      on: true  },
          ].map(item => (
            <div key={item.title} className="toggle-wrap">
              <div>
                <div className="toggle-label">{item.title}</div>
                <div className="toggle-sub">{item.sub}</div>
              </div>
              <Toggle checked={item.on} />
            </div>
          ))}
        </div>

        {/* Other */}
        <div style={{ padding: '12px 16px 4px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Other</div>
        <div className="card">
          {[
            { title: 'Privacy Policy',     icon: <Lock weight="fill" /> },
            { title: 'Terms & Conditions', icon: <Notebook weight="fill" /> },
            { title: 'App Version',        icon: <Fingerprint weight="fill" />, val: '1.0.0' },
          ].map((item) => (
            <div key={item.title} className="menu-item">
              <div className="menu-text">
                <div className="menu-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ color: 'var(--primary)', display: 'flex' }}>{item.icon}</span>
                  {item.title}
                </div>
              </div>
              {item.val ? <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{item.val}</span> : <div className="menu-arrow">›</div>}
            </div>
          ))}
        </div>

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}
