import { Link } from 'react-router-dom';

// Two-column layout shared by login, register, forgot and reset pages
export default function AuthShell({ title, tagline, image, imageAlt = '', children }) {
  return (
    <div className="auth">
      <div className="auth-side"><Link to="/" className="brand">Spend<span>Wise</span></Link>
        {image && <img className="auth-art" src={image} alt={imageAlt} />}
        <p>{tagline}</p>
      </div>
      <div className="auth-main"><div className="auth-card"><h1>{title}</h1>{children}</div></div>
    </div>
  );
}
