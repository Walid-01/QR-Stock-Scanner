import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ClipboardList,
  LayoutDashboard,
  LogOut,
  PackageSearch,
  QrCode,
  FolderKanban,
} from "lucide-react";
import logo from "../assets/img.png";

const navItems = [
  { label: "Dashboard", icon: <LayoutDashboard size={18} />, path: "/" },
  { label: "Inventory", icon: <PackageSearch size={18} />, path: "/inventory" },
  { label: "QR Scanner", icon: <QrCode size={18} />, path: "/scanner" },
  { label: "Transfers", icon: <ClipboardList size={18} />, path: "/transfers" },
  {
    label: "Material Outputs",
    icon: <FolderKanban size={18} />,
    path: "/outputs",
  },
  {
    label: "Maintenance",
    icon: <ClipboardList size={18} />,
    path: "/maintenance",
  },
];

export default function SlideBare({ activeLabel = "QR Scanner" }) {
  const navigate = useNavigate();

  return (
    <aside className="sb-sidebar">
      <div>
        <div className="sb-brand">
          <div className="sb-logo-wrap">
            <img src={logo} alt="ESI-GM" className="sb-logo" />
          </div>

          <div className="sb-brand-text">
            <h3>ESI-GM</h3>
            <p>Lab Equipment</p>
          </div>
        </div>

        <div className="sb-nav">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => navigate(item.path)}
              className={`sb-nav-btn ${
                activeLabel === item.label ? "active" : ""
              }`}
            >
              <span className="sb-nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="sb-bottom">
        <div className="sb-user">
          <p>Warehouse Manager</p>
          <span>Storekeeper</span>
        </div>

        <button type="button" className="sb-logout-btn">
          <LogOut size={16} />
          <span>Logout</span>
        </button>

        <div className="sb-close">×</div>
      </div>
    </aside>
  );
}