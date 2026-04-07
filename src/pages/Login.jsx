import { useState } from 'react';
import AppLogo from '../components/AppLogo';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { database } from '../firebase';
import { ref, get, set } from 'firebase/database';
import { 
  MapTrifold, 
  Users, 
  Robot, 
  TrafficSignal, 
  User, 
  Gear,
  ShieldCheck,
  SignIn,
  RocketLaunch,
  CircleNotch
} from '@phosphor-icons/react';

export default function Login() {
  const navigate  = useNavigate();
  const { login } = useAuth();

  const [role,     setRole]     = useState('commuter');
  const [isSignup, setIsSignup] = useState(false);
  const [error,    setError]    = useState('');
  const [loading,  setLoading]  = useState(false);

  const clearError = () => setError('');

  /* ── Admin login (hardcoded) ── */
  const handleAdmin = async (e) => {
    e.preventDefault();
    clearError();
    const u = e.target.adminUser.value;
    const p = e.target.adminPass.value;
    if (u === 'admin' && p === 'admin') {
      login({ name: 'Admin', email: 'admin@dexat.io', role: 'admin' });
      navigate('/admin');
    } else {
      setError('Invalid credentials — use admin / admin');
    }
  };

  /* ── Commuter login / signup via Firebase ── */
  const handleCommuter = async (e) => {
    e.preventDefault();
    clearError();
    const u = e.target.commuterUser.value.trim();
    const p = e.target.commuterPass.value.trim();
    if (!u || !p) { setError('Please fill in all fields'); return; }

    setLoading(true);
    try {
      const userRef  = ref(database, 'users/' + u);
      const snapshot = await get(userRef);

      if (isSignup) {
        if (snapshot.exists()) { setError('Username already taken'); }
        else {
          await set(userRef, { password: p, joined: new Date().toISOString() });
          alert('Account created! Please login.');
          setIsSignup(false);
        }
      } else {
        if (!snapshot.exists()) { setError('User not found'); }
        else if (snapshot.val().password !== p) { setError('Incorrect password'); }
        else {
          login({ name: u, email: `${u}@commuter.dexat.io`, role: 'commuter' });
          navigate('/home');
        }
      }
    } catch (err) {
      setError('Error: ' + err.message);
    } finally { setLoading(false); }
  };

  const skip = () => {
    login({ name: 'Guest', email: 'guest@commuter.io', role: 'commuter' });
    navigate('/home');
  };

  return (
    <div className="login-page">
      {/* Hero / Splash */}
      <div className="splash-hero fade-in">
        <AppLogo size={110} style={{ marginBottom: 20, border: '3px solid rgba(255,255,255,0.3)', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }} />
        <div className="splash-title">Smart Transport Hub</div>
        <div className="splash-sub">Smart Buses. Smarter Signals. Better Cities.</div>
        <div className="splash-features">
          {[
            { ic: <MapTrifold weight="fill" />, lb: 'Live Tracking' },
            { ic: <Users weight="fill" />,      lb: 'Occupancy' },
            { ic: <Robot weight="fill" />,      lb: 'AI Routes' },
            { ic: <TrafficSignal weight="fill" />, lb: 'Signal AI' }
          ].map(({ic, lb})=>(
            <div className="splash-feat" key={lb}>
              <div className="splash-feat-icon">{ic}</div>
              <span>{lb}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Auth Panel */}
      <div className="auth-panel fade-in-up">
        {/* Role switch */}
        <div className="role-switch">
          <button className={`role-btn ${role==='commuter'?'active':''}`} onClick={()=>{setRole('commuter');clearError();}}>
            <User weight="fill" style={{marginRight:6}} /> Commuter
          </button>
          <button className={`role-btn ${role==='admin'?'active':''}`} onClick={()=>{setRole('admin');clearError();}}>
            <Gear weight="fill" style={{marginRight:6}} /> Admin
          </button>
        </div>

        {error && <div className="error-box">{error}</div>}

        {/* Admin Form */}
        {role === 'admin' && (
          <form onSubmit={handleAdmin} className="stagger-children">
            <p className="auth-sub" style={{marginBottom:12}}>Hardcoded access: admin / admin</p>
            <div className="form-group">
              <label className="form-label">Username</label>
              <input name="adminUser" className="form-input" placeholder="admin" required />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input name="adminPass" type="password" className="form-input" placeholder="••••••••" required />
            </div>
            <button type="submit" className="btn btn-primary btn-full">
              <ShieldCheck weight="bold" style={{marginRight:8}} /> Login as Admin
            </button>
          </form>
        )}

        {/* Commuter Form */}
        {role === 'commuter' && (
          <>
            <div className="auth-title">{isSignup ? 'Create Account' : 'Welcome Back'}</div>
            <form onSubmit={handleCommuter} className="stagger-children">
              <div className="form-group">
                <label className="form-label">Username</label>
                <input name="commuterUser" className="form-input" placeholder="Enter username" required />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <input name="commuterPass" type="password" className="form-input" placeholder="Enter password" required />
              </div>
              <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                {loading ? <><CircleNotch className="animate-spin" /> Please wait...</> : isSignup ? <><RocketLaunch weight="bold" /> Create Account</> : <><SignIn weight="bold" /> Continue</>}
              </button>
            </form>
            <div className="auth-divider">or</div>
            <div className="auth-skip" onClick={()=>setIsSignup(s=>!s)}>
              {isSignup ? <>Have an account? <span>Login</span></> : <>New here? <span>Sign Up</span></>}
            </div>
          </>
        )}

        <div className="auth-skip" onClick={skip}>
          Skip for now — <span>Continue as Guest</span>
        </div>
      </div>
    </div>
  );
}
