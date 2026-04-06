import { useState, useEffect, useRef } from 'react';

const BUS_CAPACITY = 60;

export function useBusData() {
  const [data, setData] = useState({
    speed:      0,
    count:      0,
    prediction: 0,
    lat:        12.9716,
    lon:        80.2509,
    loading:    true,
    error:      null,
  });

  const prevCount = useRef(0);
  const [activity, setActivity] = useState([]); // [{type:'in'|'out', stop, time}]

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      try {
        const res = await fetch('/fetch.php');
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const raw = await res.json();

        if (!cancelled) {
          const count = parseInt(raw.count) || 0;
          const delta = count - prevCount.current;

          if (delta !== 0 && prevCount.current !== 0) {
            const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
            const stops = ['Broadway', 'Koyambedu', 'T. Nagar', 'Adyar', 'Tambaram'];
            const stop  = stops[Math.floor(Math.random() * stops.length)];
            setActivity(prev => [
              { type: delta > 0 ? 'in' : 'out', delta: Math.abs(delta), stop, time: now },
              ...prev.slice(0, 7),
            ]);
          }
          prevCount.current = count;

          setData({
            speed:      parseFloat(raw.speed)      || 0,
            count:      count,
            prediction: parseInt(raw.prediction)   || 0,
            lat:        parseFloat(raw.lat)         || 12.9716,
            lon:        parseFloat(raw.lon)         || 80.2509,
            loading:    false,
            error:      null,
          });
        }
      } catch (err) {
        if (!cancelled) {
          setData(prev => ({ ...prev, loading: false, error: err.message }));
        }
      }
    };

    fetchData();
    const id = setInterval(fetchData, 500);
    return () => { cancelled = true; clearInterval(id); };
  }, []);

  const occupancyPct = Math.min(100, Math.round((data.count / BUS_CAPACITY) * 100));
  const occupancyLevel =
    occupancyPct < 40 ? 'Low' :
    occupancyPct < 75 ? 'Medium' : 'High';

  return { ...data, occupancyPct, occupancyLevel, capacity: BUS_CAPACITY, activity };
}
