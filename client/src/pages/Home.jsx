
import {
  Sprout,
  MessageCircle,
  BookOpen,
  WifiOff,
  ArrowRight,
  ShieldCheck,
  Languages
} from "lucide-react";

import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <span className="tag">
            🌱 Smart Agriculture Assistant
          </span>

          <h1>
            Smart Farming Starts
            <br />
            <span>With KrishiSathi AI</span>
          </h1>

          <p>
            Get trusted agricultural guidance in
            your own language. Ask questions about
            crops, diseases and farming practices.
          </p>

          <div className="hero-buttons">
            <Link to="/chat" className="primary-btn">
              Ask AI <ArrowRight size={18} />
            </Link>

            <Link to="/advisories" className="secondary-btn">
              Explore Advisories
            </Link>
          </div>

          <div className="hero-features">
            <span><Languages size={17}/> Indian Languages</span>
            <span><WifiOff size={17}/> Offline-ready</span>
            <span><ShieldCheck size={17}/> Source-based</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900"
            alt="Green agricultural field"
          />
        </div>
      </section>

      <section className="features section">
        <h2>How KrishiSathi AI Helps Farmers</h2>

        <p className="section-subtitle">
          Simple technology for better farming decisions.
        </p>

        <div className="feature-grid">
          <Feature
            icon={<MessageCircle />}
            title="Ask Your Questions"
            description="Ask farming questions using Hindi, Gujarati, Marathi or mixed text."
          />

          <Feature
            icon={<BookOpen />}
            title="Verified Knowledge"
            description="Get answers grounded in agricultural university and ICAR sources."
          />

          <Feature
            icon={<WifiOff />}
            title="Offline Assistance"
            description="Designed to support local model inference without internet."
          />

          <Feature
            icon={<ShieldCheck />}
            title="Safe Advisory"
            description="Avoid unsupported chemical advice and refer uncertain cases to experts."
          />
        </div>
      </section>

      <section className="cta">
        <h2>Have a farming question?</h2>
        <p>Start a conversation with KrishiSathi AI.</p>
        <Link to="/chat" className="primary-btn">
          Start Asking <ArrowRight size={18}/>
        </Link>
      </section>
    </div>
  );
}

function Feature({ icon, title, description }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
