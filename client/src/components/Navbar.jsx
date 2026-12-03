
import { Sprout, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="brand">
        <Sprout size={30} />
        <span>KrishiSathi <b>AI</b></span>
      </div>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/chat">Ask AI</a>
        <a href="/advisories">Advisories</a>
        <a href="/dashboard">Dashboard</a>
      </div>

      <button className="language-btn">
        हिन्दी / ગુજરાતી / English
      </button>

      <button className="mobile-menu">
        <Menu />
      </button>
    </nav>
  );
}
