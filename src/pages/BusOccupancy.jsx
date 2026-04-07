import { useBusData } from '../hooks/useBusData';
import OccupancyBadge from '../components/OccupancyBadge';
import PageHeader from '../components/PageHeader';
import { 
  Gear, 
  Robot, 
  ListChecks, 
  WifiHigh, 
  SelectionBackground, 
  ProjectorScreenChart,
  CaretUp,
  CaretDown
} from '@phosphor-icons/react';

export default function BusOccupancy() {
  const { count, capacity, occupancyPct, occupancyLevel, speed, prediction, activity } = useBusData();

  const STROKE = 200;
  const circumference = 2 * Math.PI * 54;
  const strokeDash = (occupancyPct / 100) * circumference;
  const strokeColor =
    occupancyLevel === 'Low'    ? '#10B981' :
    occupancyLevel === 'Medium' ? '#F59E0B' : '#EF4444';

  const nextPredColor = prediction < 15 ? 'var(--success)' : prediction < 30 ? 'var(--warning)' : 'var(--danger)';

  return (
    <div className="app-shell">
      <PageHeader
        title="Occupancy – Bus 21G"
        primary
        right={<span className="live-badge"><span className="live-dot"/>IoT LIVE</span>}
      />

      <div className="page-content stagger-children">
        {/* Circular progress */}
        <div style={{ background: 'var(--primary)', paddingBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 32, padding: '16px 16px 0' }}>
            {/* SVG Donut */}
            <div className="circle-progress">
              <svg width={140} height={140} viewBox="0 0 140 140">
                <circle cx="70" cy="70" r="54" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="12" />
                <circle
                  cx="70" cy="70" r="54"
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={`${strokeDash} ${circumference - strokeDash}`}
                  style={{ transition: 'stroke-dasharray .6s ease' }}
                />
              </svg>
              <div className="circle-text">
                <div className="circle-pct" style={{ color: 'white', fontSize: 26 }}>{occupancyPct}%</div>
                <div className="circle-sub" style={{ color: 'rgba(255,255,255,.75)' }}>Occupancy</div>
              </div>
            </div>

            {/* Big count */}
            <div style={{ color: 'white', textAlign: 'center' }}>
              <div style={{ fontSize: 52, fontWeight: 900, lineHeight: 1 }}>{count}</div>
              <div style={{ fontSize: 16, opacity: .8 }}>/ {capacity}</div>
              <div style={{ fontSize: 12, opacity: .7, marginTop: 4 }}>People Inside</div>
              <div style={{ marginTop: 10 }}>
                <OccupancyBadge level={occupancyLevel} />
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div style={{ display: 'flex', justifyContent: 'space-around', margin: '16px 16px 0', background: 'rgba(255,255,255,.12)', borderRadius: 12, padding: 14 }}>
            <div className="stat-chip" style={{ color: 'white' }}>
              <div className="value">{speed}</div>
              <div className="label" style={{ color: 'rgba(255,255,255,.75)' }}>km/h</div>
            </div>
            <div style={{ width: 1, background: 'rgba(255,255,255,.25)' }} />
            <div className="stat-chip" style={{ color: 'white' }}>
              <div className="value">{capacity - count}</div>
              <div className="label" style={{ color: 'rgba(255,255,255,.75)' }}>Seats Free</div>
            </div>
            <div style={{ width: 1, background: 'rgba(255,255,255,.25)' }} />
            <div className="stat-chip" style={{ color: 'white' }}>
              <div className="value">{prediction}</div>
              <div className="label" style={{ color: 'rgba(255,255,255,.75)' }}>AI Pred.</div>
            </div>
          </div>
        </div>

        <div className="divider" />

        {/* How it works */}
        <div className="section-header"><span className="section-title"><Gear weight="fill" /> How IoT Works</span></div>
        <div className="card card-padded">
          <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
            {[
              { label: 'IR Sensor', icon: <SelectionBackground weight="fill" size={24} /> },
              { label: 'Counts Mat', icon: <ProjectorScreenChart weight="fill" size={24} /> },
              { label: 'Live Data',  icon: <WifiHigh weight="fill" size={24} /> }
            ].map(step => (
              <div key={step.label} style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>
                <div style={{ marginBottom: 4, color: 'var(--primary)' }}>{step.icon}</div>
                {step.label}
              </div>
            ))}
          </div>
        </div>

        <div className="divider" />

        {/* AI Prediction */}
        <div className="section-header"><span className="section-title"><Robot weight="fill" /> AI Crowd Prediction</span></div>
        <div className="card card-padded" style={{ borderLeft: `4px solid ${nextPredColor}` }}>
          <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-dark)', marginBottom: 4 }}>
            Next Stop Forecast
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            Expected passengers at next stop: <strong style={{ color: nextPredColor }}>{prediction}</strong>
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
            High crowd {prediction > 30 ? 'expected' : 'unlikely'} at 6:00 PM — adjusted for peak hours
          </div>
        </div>

        <div className="divider" />

        {/* Live activity */}
        <div className="section-header"><span className="section-title"><ListChecks weight="fill" /> Live Count Activity</span></div>
        <div className="card">
          <div style={{ padding: '4px 16px' }}>
            {activity.length === 0 ? (
              <div style={{ padding: '20px 0', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
                Waiting for IoT activity…
              </div>
            ) : activity.map((act, i) => (
              <div key={i} className="activity-item">
                <div className={`activity-icon ${act.type}`}>
                  {act.type === 'in' ? <CaretUp weight="bold" /> : <CaretDown weight="bold" />}
                </div>
                <div>
                  <div className="activity-text">
                    {act.delta} {act.type === 'in' ? 'entered' : 'exited'} at <strong>{act.stop}</strong>
                  </div>
                  <div className="activity-time">{act.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
