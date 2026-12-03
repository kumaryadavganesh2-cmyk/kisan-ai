
import {
  MessageCircle,
  Database,
  Languages,
  ShieldCheck
} from "lucide-react";

export default function Dashboard() {
  const stats = [
    {
      title: "Farmer Queries",
      value: "0",
      icon: <MessageCircle/>
    },
    {
      title: "Knowledge Sources",
      value: "0",
      icon: <Database/>
    },
    {
      title: "Languages",
      value: "4",
      icon: <Languages/>
    },
    {
      title: "Verified Answers",
      value: "0",
      icon: <ShieldCheck/>
    }
  ];

  return (
    <div className="section">
      <h1>Admin Dashboard</h1>
      <p className="section-subtitle">
        KrishiSathi AI project overview
      </p>

      <div className="stats-grid">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            {item.icon}
            <h2>{item.value}</h2>
            <p>{item.title}</p>
          </div>
        ))}
      </div>

      <div className="feature-card">
        <h3>Model Evaluation</h3>
        <p>Evaluation metrics will appear after model testing.</p>
        <p>Crop accuracy: Not measured</p>
        <p>Category macro-F1: Not measured</p>
        <p>Groundedness: Not measured</p>
        <p>Abstention: Not measured</p>
      </div>
    </div>
  );
}
