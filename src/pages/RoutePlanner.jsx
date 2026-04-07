import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import OccupancyBadge from '../components/OccupancyBadge';
import { 
  MapTrifold, 
  MapPin, 
  Flag, 
  Calendar, 
  MagnifyingGlass, 
  ArrowsDownUp, 
  Timer, 
  Bus, 
  Robot,
  ArrowRight
} from '@phosphor-icons/react';

const ROUTES = [
  {
    name: 'Route A – Direct',
    buses: '21G',
    time: '45 min',
    crowd: 'High',
    crowdPct: 92,
    transfers: 0,
    tags: ['⚡ Fastest', '🔴 High Crowd'],
    rec: false,
  },
  {
    name: 'Route B – 12B + 51C',
    buses: '12B → 51C',
    time: '55 min',
    crowd: 'Low',
    crowdPct: 32,
    transfers: 1,
    tags: ['🟢 Less Crowd', '⭐ Recommended'],
    rec: true,
  },
  {
    name: 'Route C – MTC',
    buses: 'MTC 45',
    time: '60 min',
    crowd: 'Medium',
    crowdPct: 55,
    transfers: 0,
    tags: ['🟡 Medium Crowd'],
    rec: false,
  },
];

export default function RoutePlanner() {
  const navigate   = useNavigate();
  const [from, setFrom] = useState('Chennai Central');
  const [to,   setTo]   = useState('Tambaram');
  const [date, setDate] = useState('Now');
  const [searched, setSearched] = useState(false);

  return (
    <div className="app-shell">
      <PageHeader title={<><MapTrifold weight="fill" style={{marginRight:8}}/> Plan Your Route</>} back backTo="/home" />

      <div className="page-content stagger-children">
        {/* Form card */}
        <div className="card card-padded" style={{ margin: 12, marginBottom: 0 }}>
          <div className="form-group">
            <label className="form-label"><MapPin weight="fill" style={{marginRight:4}}/> From</label>
            <input
              className="form-input"
              value={from}
              onChange={e => setFrom(e.target.value)}
              placeholder="Enter starting point"
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
            <div style={{ width: 32, height: 32, background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer', fontSize: 16 }}
              onClick={() => { setFrom(to); setTo(from); }}>
              <ArrowsDownUp weight="bold" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label"><Flag weight="fill" style={{marginRight:4}}/> To</label>
            <input
              className="form-input"
              value={to}
              onChange={e => setTo(e.target.value)}
              placeholder="Enter destination"
            />
          </div>
          <div className="form-group">
            <label className="form-label"><Calendar weight="fill" style={{marginRight:4}}/> Departure</label>
            <select className="form-input" value={date} onChange={e => setDate(e.target.value)}>
              <option>Now</option>
              <option>In 30 min</option>
              <option>In 1 hour</option>
              <option>Tomorrow 8 AM</option>
            </select>
          </div>
          <button className="btn btn-primary btn-full" onClick={() => setSearched(true)}>
            <MagnifyingGlass weight="bold" style={{marginRight:8}} /> Find Routes
          </button>
        </div>

        {searched && (
          <>
            <div className="section-header" style={{ marginTop: 16 }}>
              <span className="section-title">Suggested Routes</span>
            </div>

            {ROUTES.map(route => (
              <div
                key={route.name}
                className={`route-card ${route.rec ? 'recommended' : ''}`}
                onClick={() => navigate('/ai-routes')}
              >
                <div className="route-card-header">
                  <span className="route-name">{route.name}</span>
                  <span className="route-time"><Timer weight="bold" style={{marginRight:4}}/> {route.time}</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 8 }}>
                  <Bus weight="fill" style={{marginRight:4}}/> {route.buses} · {route.transfers === 0 ? 'Direct' : `${route.transfers} transfer`}
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  <OccupancyBadge level={route.crowd} pct={route.crowdPct} />
                  {route.tags.map(t => (
                    <span key={t} style={{ fontSize: 11, background: 'var(--bg)', color: 'var(--text-muted)', padding: '2px 8px', borderRadius: 20, fontWeight: 600 }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}

            <div style={{ padding: 16, paddingTop: 4 }}>
              <button className="btn btn-outline btn-full" onClick={() => navigate('/ai-routes')}>
                <Robot weight="fill" style={{marginRight:8}} /> See AI Recommendation <ArrowRight weight="bold" style={{marginLeft:4}}/>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
