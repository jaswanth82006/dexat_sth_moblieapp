import { useNavigate } from 'react-router-dom';

export default function PageHeader({ title, back = true, backTo = -1, right, primary = false }) {
  const navigate = useNavigate();

  return (
    <div className={`page-header ${primary ? 'primary-header' : ''}`}>
      {back && (
        <div className="back-btn" onClick={() => navigate(backTo)}>←</div>
      )}
      <h1>{title}</h1>
      {right && <div className="header-right">{right}</div>}
    </div>
  );
}
