import { NavLink } from 'react-router-dom';

const links = ['Dashboard', 'New Lead', 'Leads', 'Follow-Ups', 'Templates', 'Pricing', 'Settings'];

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="brand">BidBack AI</div>
      <div className="nav-links">
        {links.map((label) => (
          <NavLink key={label} to={label === 'Dashboard' ? '/' : `/${label.toLowerCase().replace(/\s+/g, '-')}`} className="nav-link">
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
