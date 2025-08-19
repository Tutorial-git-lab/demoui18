import { Link, useLocation } from "react-router-dom";

export default function SidebarButton({ to, icon, label }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`d-flex align-items-center w-100 px-2 py-1 rounded small gap-2 text-decoration-none ${
        isActive ? "bg-warning text-dark fw-bold" : "text-light"
      }`}
      style={{
        minHeight: "32px",
        transition: "background-color 0.2s ease",
      }}
    >
      <i className={`bi ${icon}`} style={{ fontSize: "0.9rem" }}></i>
      <span>{label}</span>
    </Link>
  );
}
