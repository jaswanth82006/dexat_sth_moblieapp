import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import OccupancyBadge from '../components/OccupancyBadge';
import { 
  Robot, 
  CheckCircle, 
  Bus, 
  ChartBar, 
  MapTrifold 
} from '@phosphor-icons/react';

const OPTIONS = [
  { bus: '12B → Koyambedu', time: '8 min', transfers: '→ 51C at Koyambedu', crowd: 'Low', pct: 30 },
  { bus: '51C → Tambaram',  time: '5 min', transfers: 'Direct from Koyambedu', crowd: 'Low', pct: 28 },
];

export default function AIRecommendation() {
  const navigate = useNavigate();

  return (
    <div className="app-shell">
      <PageHeader title={<><Robot weight="fill" style={{marginRight:8}}/> AI Recommendation</>} back backTo="/route-planner" primary />

      <div className="page-content stagger-children">
        {/* Hero highlight */}
        <div className="rec-hero">
          <div className="rec-badge"><Robot weight="fill" style={{marginRight:6}} /> AI Powered</div>
          <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 6 }}>Route B is Best for You!</h2>
          <p style={{ fontSize: 13, opacity: .85 }}>Less crowd & smoother traffic flow detected</p>

          <div className="rec-highlight">
            <h3><CheckCircle weight="fill" style={{marginRight:6, color: 'var(--success)'}} /> Why Route B?</h3>
            <p>12B → Koyambedu → 51C → Tambaram</p>
            <div style={{ marginTop: 12 }}>
              {[
                'Lower bus occupancy (30% vs 92%)',
                'Faster traffic flow detected on Anna Salai',
                'AI traffic signal priority enabled for 12B',
                '10 min longer but much more comfortable',
              ].map(why => (
                <div key={why} className="why-item">{why}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Route options */}
        <div className="section-header">
          <span className="section-title">Recommended Buses</span>
        </div>

        {OPTIONS.map((opt, i) => (
          <div key={i} className="route-card" style={{ borderColor: 'var(--success)', background: i === 0 ? 'var(--success-light)' : '' }}>
            <div className="route-card-header">
              <span className="route-name"><Bus weight="fill" style={{marginRight:6}} /> {opt.bus}</span>
              <span className="route-time">{opt.time}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>{opt.transfers}</div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <OccupancyBadge level={opt.crowd} pct={opt.pct} />
              {opt.pct < 40 && <span style={{ fontSize: 11, background: 'var(--success-light)', color: 'var(--success)', padding: '2px 8px', borderRadius: 20, fontWeight: 700 }}>+{100 - opt.pct}% less crowd</span>}
            </div>
          </div>
        ))}

        {/* Impact summary */}
        <div style={{ margin: '0 16px 16px' }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-dark)', marginBottom: 10 }}><ChartBar weight="fill" style={{marginRight:6}}/> Expected Impact</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              { val: '-62%', label: 'Less Crowded',   cls: 'green' },
              { val: '+10 min', label: 'Extra Time',  cls: 'red'   },
              { val: '95%', label: 'Signal Optimized', cls: 'green' },
              { val: '-28%', label: 'Wait Time Cut',  cls: 'green' },
            ].map(item => (
              <div key={item.label} className={`impact-chip ${item.cls}`}>
                <div className="impact-val">{item.val}</div>
                <div className="impact-lbl">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: '0 16px 24px' }}>
          <button className="btn btn-primary btn-full" onClick={() => navigate('/tracking')}>
            <MapTrifold weight="fill" style={{marginRight:8}} /> View on Map
          </button>
        </div>
      </div>
    </div>
  );
}
