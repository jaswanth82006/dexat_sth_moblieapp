import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBusData } from '../hooks/useBusData';
import AppLogo from '../components/AppLogo';
import { 
  ChartBar, 
  Bus, 
  TrafficSignal, 
  ChartLineUp, 
  RoadHorizon, 
  Bell, 
  Gear, 
  SignOut, 
  Users, 
  Calendar, 
  MapTrifold, 
  Warning,
  User
} from '@phosphor-icons/react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const busIcon = L.icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/3448/3448339.png',
  iconSize: [28, 28], iconAnchor: [14, 14], popupAnchor: [0, -16],
});

const ROUTE = [[13.0827,80.2707],[13.0569,80.2361],[13.0418,80.2341],[13.0012,80.2565],[12.9249,80.1000]];

const NAV = [
  { key: 'overview',  icon: <ChartBar weight="fill" />,     label: 'Overview'       },
  { key: 'buses',     icon: <Bus weight="fill" />,          label: 'Live Buses'     },
  { key: 'signals',   icon: <TrafficSignal weight="fill" />, label: 'Traffic Signals'},
  { key: 'analytics', icon: <ChartLineUp weight="fill" />,  label: 'Analytics'      },
  { key: 'routes',    icon: <RoadHorizon weight="fill" />,  label: 'Routes'         },
  { key: 'alerts',    icon: <Bell weight="fill" />,         label: 'Alerts'         },
  { key: 'settings',  icon: <Gear weight="fill" />,         label: 'Settings'       },
];

const RECENT_ALERTS = [
  { type:'high',  text:'High Occupancy – Bus 21G (92%)',         time:'2 min ago'  },
  { type:'med',   text:'Signal Priority Triggered – T. Nagar',  time:'5 min ago'  },
  { type:'high',  text:'Traffic Congestion – Anna Salai',        time:'10 min ago' },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const busData   = useBusData();
  const [activeNav, setActiveNav] = useState('overview');

  const kpis = [
    { label: 'Total Buses',      value: '142',   sub: 'Live',         icon: <Bus weight="fill" />,      badge: 'live',  cls: 'red'    },
    { label: 'Total Passengers', value: '12,458',sub: 'Today',        icon: <Users weight="fill" />,    badge: '+6%',   cls: 'blue'   },
    { label: 'Avg Occupancy',    value: `${busData.occupancyPct}%`, sub: '+6% vs yesterday', icon: <ChartBar weight="fill" />, badge: 'up', cls: 'orange' },
    { label: 'Traffic Avg Delay',value: '24 sec',sub: '-15% vs yesterday', icon: <TrafficSignal weight="fill" />, badge: 'down', cls: 'green'  },
    { label: 'Active Alerts',    value: '7',     sub: 'View All',     icon: <Warning weight="fill" />,  badge: 'high',  cls: 'red2'   },
  ];

  const busRoutes = [
    { id:'21G',    pct: busData.occupancyPct, count: busData.count,  cap: 60, speed: busData.speed },
    { id:'12B',    pct: 45, count: 27, cap: 60, speed: 38 },
    { id:'MTC 45', pct: 92, count: 55, cap: 60, speed: 30 },
    { id:'51C',    pct: 30, count: 18, cap: 60, speed: 42 },
  ];

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <AppLogo size={36} border={false} style={{ marginRight: 6 }} />
          <div>
            <div className="admin-logo-text">Smart Transport Hub</div>
            <div className="admin-logo-sub">SMART CITY COMMAND</div>
          </div>
        </div>

        <nav className="admin-nav">
          <div className="admin-nav-label">Navigation</div>
          {NAV.map(n => (
            <div key={n.key} className={`admin-nav-item ${activeNav===n.key?'active':''}`} onClick={()=>setActiveNav(n.key)}>
              <i>{n.icon}</i> {n.label}
            </div>
          ))}
        </nav>

        <div className="admin-logout">
          <div className="admin-nav-item" style={{color:'var(--danger)'}} onClick={()=>{logout();navigate('/');}}>
            <i><SignOut weight="bold" /></i> Logout
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="admin-main">
        {/* Topbar */}
        <div className="admin-topbar">
          <h1>Overview</h1>
          <div className="admin-topbar-right">
            <div className="admin-date"><Calendar weight="bold" style={{marginRight:6}} /> {new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</div>
            <div className="admin-user-chip"><Gear weight="fill" style={{marginRight:6}} /> Admin</div>
          </div>
        </div>

        {/* Body */}
        <div className="admin-body">
          {/* KPIs */}
          <div className="admin-kpi-grid stagger-children">
            {kpis.map(k => (
              <div key={k.label} className="kpi-card">
                <div className="kpi-header">
                  <div className={`kpi-icon ${k.cls}`}>{k.icon}</div>
                  <div className={`kpi-badge ${k.badge==='up'?'up':k.badge==='down'?'down':'live'}`}>{k.badge}</div>
                </div>
                <div className="kpi-value">{k.value}</div>
                <div className="kpi-label">{k.label}</div>
              </div>
            ))}
          </div>

          {/* Row 2: Map + Occupancy Distribution */}
          <div className="admin-grid-2">
            {/* Live Bus Map */}
            <div className="admin-panel">
              <div className="admin-panel-header">
                <span className="admin-panel-title"><MapTrifold weight="fill" style={{marginRight:6}} /> Live Bus Map</span>
                <span className="live-badge"><span className="live-dot"/>LIVE</span>
              </div>
              <div style={{ height: 280 }}>
                <MapContainer center={[13.0000,80.2500]} zoom={11} style={{height:'100%',width:'100%'}} zoomControl={false}>
                  <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <Polyline positions={ROUTE} color="#C62828" weight={3} opacity={.6} dashArray="5 4"/>
                  <Marker position={[busData.lat, busData.lon]} icon={busIcon}>
                    <Popup><b>Bus 21G</b><br/>Passengers: {busData.count}/{60}<br/>Speed: {busData.speed} km/h</Popup>
                  </Marker>
                  <Marker position={[13.0569,80.2361]}><Popup><b>Bus 12B</b></Popup></Marker>
                  <Marker position={[13.0200,80.2100]}><Popup><b>MTC 45</b></Popup></Marker>
                </MapContainer>
              </div>
            </div>

            {/* Occupancy Distribution */}
            <div className="admin-panel">
              <div className="admin-panel-header">
                <span className="admin-panel-title"><ChartBar weight="fill" style={{marginRight:6}} /> Bus Occupancy Distribution</span>
              </div>
              <div className="donut-wrap">
                <div className="donut" style={{ background: `conic-gradient(#10B981 0% 18%, #F59E0B 18% 46%, #EF4444 46% 100%)` }}>
                  <div style={{ width:64, height:64, borderRadius:'50%', background:'white', position:'absolute', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
                    <div className="donut-pct">{busData.occupancyPct}%</div>
                    <div className="donut-sub">Avg.</div>
                  </div>
                </div>
                <div className="donut-legend">
                  {[
                    { color:'#10B981', label:'Low (0-40%)',   val:'18%' },
                    { color:'#F59E0B', label:'Med (40-75%)',  val:'46%' },
                    { color:'#EF4444', label:'High (75-100%)','val':'36%' },
                  ].map(l=>(
                    <div key={l.label} className="legend-item">
                      <div className="legend-dot" style={{background:l.color}}/>
                      <span style={{flex:1}}>{l.label}</span>
                      <strong>{l.val}</strong>
                    </div>
                  ))}
                </div>
              </div>

              {/* Busiest routes bar */}
              <div style={{padding:'0 18px 16px'}}>
                <div style={{fontSize:13,fontWeight:700,color:'var(--text-dark)',marginBottom:10}}>Busiest Routes</div>
                {[['21G',75],['12B',60],['MTC 45',42]].map(([name,pct])=>(
                  <div key={name} className="bar-item">
                    <div className="bar-label"><span>{name}</span><span>{pct}%</span></div>
                    <div className="bar-track"><div className="bar-fill" style={{width:`${pct}%`}}/></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 3: AI Traffic + Analytics + Alerts */}
          <div className="admin-grid-3">
            {/* AI Traffic Signal */}
            <div className="admin-panel">
              <div className="admin-panel-header">
                <span className="admin-panel-title"><TrafficSignal weight="fill" style={{marginRight:6}} /> AI Traffic Signal Control</span>
              </div>

              {/* Junction visual */}
              <div className="junction-map-mock">
                <div className="road-h"/><div className="road-v"/>
                <div className="junction-center"/>
                {[['tl-north','green-on'],['tl-south','red-on'],['tl-east','red-on'],['tl-west','green-on']].map(([pos,active])=>(
                  <div key={pos} className={`traffic-light ${pos}`}>
                    <div className={`tl-dot ${active==='red-on'?'red-on':''}`}/>
                    <div className={`tl-dot ${active==='orange-on'?'orange-on':''}`}/>
                    <div className={`tl-dot ${active==='green-on'?'green-on':''}`}/>
                  </div>
                ))}
              </div>

              <div style={{padding:'0 18px 4px',fontSize:12,fontWeight:700,color:'var(--text-muted)'}}>Traffic Density</div>
              {[['North','High'],['South','High'],['East','Low'],['West','High']].map(([dir,lvl])=>(
                <div key={dir} className="density-row">
                  <span>{dir}</span>
                  <span className={`density-val ${lvl.toLowerCase()}`}>{lvl}</span>
                </div>
              ))}

              <div className="signal-grid">
                {[
                  {val:'12', label:'Active Junctions', sub:'Signalised'},
                  {val:'95%', label:'Priority Given', sub:'Today'},
                  {val:'186', label:'Priority Signals', sub:'Times today'},
                ].map(s=>(
                  <div key={s.label} className="signal-kv">
                    <div className="s-val">{s.val}</div>
                    <div className="s-label">{s.label}</div>
                    <div className="s-sub">{s.sub}</div>
                  </div>
                ))}
              </div>

              <div className="impact-row">
                <div className="impact-chip red">
                  <div className="impact-val">-28%</div>
                  <div className="impact-lbl">Waiting Time</div>
                </div>
                <div className="impact-chip green">
                  <div className="impact-val">+15%</div>
                  <div className="impact-lbl">Bus On-time</div>
                </div>
              </div>
            </div>

            {/* Analytics */}
            <div className="admin-panel">
              <div className="admin-panel-header">
                <span className="admin-panel-title"><ChartLineUp weight="fill" style={{marginRight:6}} /> Analytics (Today)</span>
              </div>
              <div style={{padding:'12px 18px'}}>
                <div style={{fontSize:13,fontWeight:700,color:'var(--text-dark)',marginBottom:8}}>Passenger Trend</div>
                {/* Simulated line chart via bars */}
                <div style={{display:'flex',alignItems:'flex-end',gap:6,height:80,marginBottom:12}}>
                  {[18,22,28,35,30,42,38,45,50,44,40,35].map((h,i)=>(
                    <div key={i} style={{flex:1,background:`rgba(198,40,40,${0.3+h/100})`,borderRadius:4,height:`${h*1.6}%`,transition:'height .5s'}} />
                  ))}
                </div>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:11,color:'var(--text-muted)',marginBottom:16}}>
                  {['6AM','12PM','6PM','12AM'].map(t=><span key={t}>{t}</span>)}
                </div>

                <div style={{fontSize:13,fontWeight:700,color:'var(--text-dark)',marginBottom:8}}>⏰ Peak Hours</div>
                {[['8 AM – 10 AM','🔴'],['5 PM – 7 PM','🟡']].map(([time,dot])=>(
                  <div key={time} className="peak-row"><span className="peak-icon">{dot}</span>{time}</div>
                ))}

                <div style={{marginTop:16,padding:14,background:'var(--success-light)',borderRadius:12,textAlign:'center'}}>
                  <div style={{fontSize:32,fontWeight:900,color:'var(--success)'}}>320 kg</div>
                  <div style={{fontSize:12,color:'var(--text-muted)',marginTop:2}}>🌿 CO₂ Saved Today</div>
                </div>
              </div>
            </div>

            {/* Recent Alerts */}
            <div className="admin-panel">
              <div className="admin-panel-header">
                <span className="admin-panel-title"><Bell weight="fill" style={{marginRight:6}} /> Recent Alerts</span>
                <span style={{fontSize:12,color:'var(--primary)',cursor:'pointer',fontWeight:600}}>View All</span>
              </div>
              <div>
                {RECENT_ALERTS.map((a,i)=>(
                  <div key={i} className="admin-alert-row">
                    <div className={`admin-alert-dot ${a.type}`}/>
                    <span className="admin-alert-text">{a.text}</span>
                    <span className="admin-alert-time">{a.time}</span>
                  </div>
                ))}
              </div>

              <div style={{padding:'16px 18px'}}>
                <div style={{fontSize:13,fontWeight:700,color:'var(--text-dark)',marginBottom:10}}>Fleet Status</div>
                {busRoutes.map(b=>(
                  <div key={b.id} className="bar-item">
                    <div className="bar-label">
                      <span>Bus {b.id} — {b.count}/{b.cap}</span>
                      <span style={{fontWeight:700,color:b.pct>75?'var(--danger)':b.pct>40?'var(--warning)':'var(--success)'}}>{b.pct}%</span>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill" style={{width:`${b.pct}%`,background:b.pct>75?'var(--danger)':b.pct>40?'var(--warning)':'var(--success)'}}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
