import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <span className="brand">GaamSetu · ગામસેતુ</span>
        <nav>
          <NavLink to="/" end>Updates</NavLink>
          <NavLink to="/services">Government Help</NavLink>
        </nav>
      </div>
    </header>
  );
}