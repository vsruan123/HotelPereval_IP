import { NavLink } from "react-router-dom";

interface NavItem {
  to: string;
  label: string;
}

const NAV_LINKS: NavItem[] = [
  { to: "/", label: "Главная" },
  { to: "/hotels", label: "Отели" },
];

export const Header = () => {
  return (
    <header className="navbar navbar-expand-lg p-3" style={{ backgroundColor: "#d4aaaa" }}>
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/" style={{ color: "#5d3a3a" }}>
          Отели "Перевал"
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <nav className="navbar-nav ms-auto">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                className={({ isActive }) =>
                  `nav-link px-3 ${isActive ? "active fw-bold" : ""}`
                }
                to={link.to}
                style={({ isActive }) => ({
                  color: isActive ? "#5d3a3a" : "#272a2a",
                  backgroundColor: isActive ? "#e2bebe" : "transparent",
                  borderRadius: "5px",
                })}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};