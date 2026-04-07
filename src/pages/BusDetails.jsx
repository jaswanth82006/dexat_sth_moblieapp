import { useNavigate } from 'react-router-dom';
import { useBusData } from '../hooks/useBusData';
import OccupancyBadge from '../components/OccupancyBadge';
import PageHeader from '../components/PageHeader';
import { 
  Bell, 
  ShareNetwork, 
  Users, 
  Robot, 
  Warning, 
  Signpost 
} from '@phosphor-icons/react';

const STOPS = [
  { name: 'Broadway',   time: '2:30 PM', status: 'done'   },
  { name: 'Koyambedu',  time: '2:35 PM', status: 'next'   },
  { name: 'T. Nagar',   time: '2:42 PM', status: 'upcoming' },
  { name: 'Adyar',      time: '2:50 PM', status: 'upcoming' },
  { name: 'Tambaram',   time: '3:05 PM', status: 'upcoming' },
];

export default function BusDetails() {
  const navigate = useNavigate();
  const busData  = useBusData();

  const predLabel =
    busData.prediction < 15 ? '🟢 Low crowd expected' :
    busData.prediction < 30 ? '🟡 Moderate crowd expected' : '🔴 High crowd expected';

  return (
    <div className="app-shell">
      <PageHeader
        title="Bus 21G Details"
        primary
        right={<span className="live-badge"><span className="live-dot"/>LIVE</span>}
      />

      <div className="page-content stagger-children">
        {/* Subheader */}
        <div style={{ background: 'var(--primary)', color: 'white', padding: '0 16px 16px' }}>
          <div style={{ fontSize: 13, opacity: .85, marginBottom: 4 }}>Broadway → Tambaram</div>
          <div style={{ display: 'flex', justifyContent: 'space-around', background: 'rgba(255,255,255,.12)', borderRadius: 12, padding: 14 }}>
            <div className="stat-chip" style={{ color: 'white' }}>
              <div className="value">5 <span style={{fontSize:13}}>min</span></div>
              <div className="label" style={{color:'rgba(255,255,255,.75)'}}>ETA</div>
            </div>
            <div style={{ width: 1, background: 'rgba(255,255,255,.25)' }} />
            <div className="stat-chip" style={{ color: 'white' }}>
              <div className="value">{busData.count}<span style={{fontSize:13}}>/{busData.capacity}</span></div>
              <div className="label" style={{color:'rgba(255,255,255,.75)'}}>Passengers</div>
            </div>
            <div style={{ width: 1, background: 'rgba(255,255,255,.25)' }} />
            <div className="stat-chip" style={{ color: 'white' }}>
              <div className="value">{busData.occupancyPct}%</div>
              <div className="label" style={{color:'rgba(255,255,255,.75)'}}>Occupancy</div>
            </div>
            <div style={{ width: 1, background: 'rgba(255,255,255,.25)' }} />
            <div className="stat-chip" style={{ color: 'white' }}>
              <div className="value">{busData.speed}</div>
              <div className="label" style={{color:'rgba(255,255,255,.75)'}}>km/h</div>
            </div>
          </div>
        </div>

        <div className="divider" />

        {/* Live stats card */}
        <div className="section-header"><span className="section-title">Live Stats</span></div>
        <div className="card card-padded">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Occupancy Level</span>
            <OccupancyBadge level={busData.occupancyLevel} pct={busData.occupancyPct} />
          </div>
          <div style={{ background: 'var(--bg)', borderRadius: 8, height: 10, overflow: 'hidden', marginBottom: 8 }}>
            <div style={{
              height: '100%',
              width: `${busData.occupancyPct}%`,
              background: busData.occupancyLevel==='Low' ? 'var(--success)' : busData.occupancyLevel==='Medium' ? 'var(--warning)' : 'var(--danger)',
              borderRadius: 8, transition: 'width .5s ease',
            }} />
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            <Robot weight="fill" size={14} style={{ marginRight: 4 }} /> AI Crowd Prediction: <strong>{predLabel}</strong> at next stop (80%+ occupancy)
          </div>
          {busData.occupancyLevel === 'High' && (
            <div style={{ marginTop: 10, background: 'var(--danger-light)', color: 'var(--danger)', borderRadius: 8, padding: '8px 12px', fontSize: 12, fontWeight: 600 }}>
              <Warning weight="fill" style={{ marginRight: 6 }} /> High crowd expected at 6:00 PM — plan your trip accordingly
            </div>
          )}
        </div>

        <div className="divider" />

        {/* Route stops */}
        <div className="section-header"><span className="section-title"><Signpost weight="fill" /> Route & Stops</span></div>
        <div className="card">
          <div className="stop-list">
            {STOPS.map((stop, i) => (
              <div key={stop.name} className="stop-item">
                <div className={`stop-dot ${stop.status === 'done' ? '' : stop.status === 'next' ? 'next' : ''}`}
                  style={{ borderColor: stop.status === 'done' ? 'var(--text-light)' : stop.status === 'next' ? 'var(--success)' : 'var(--border)' }} />
                <div className="stop-content">
                  <div className="stop-name" style={{ fontWeight: stop.status === 'next' ? 700 : 500, color: stop.status === 'next' ? 'var(--success)' : 'var(--text-dark)' }}>
                    {stop.name}
                    {stop.status === 'next' && <span style={{ marginLeft: 8, fontSize: 11, background: 'var(--success-light)', color: 'var(--success)', padding: '1px 8px', borderRadius: 20, fontWeight: 700 }}>Next Stop</span>}
                  </div>
                  <div className="stop-time">{stop.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="divider" />

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 12, padding: 16 }}>
          <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => navigate('/alerts')}>
            <Bell weight="fill" style={{ marginRight: 6 }} /> Set Alert
          </button>
          <button className="btn btn-ghost" style={{ flex: 1 }}>
            <ShareNetwork weight="bold" style={{ marginRight: 6 }} /> Share
          </button>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => navigate('/occupancy')}>
            <Users weight="fill" style={{ marginRight: 6 }} /> Occupancy
          </button>
        </div>
      </div>
    </div>
  );
}
