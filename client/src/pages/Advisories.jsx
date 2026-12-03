
import { BookOpen, Sprout } from "lucide-react";

const advisories = [
  {
    crop: "Wheat",
    title: "Wheat Crop Management",
    category: "Crop Management",
    description: "Learn about wheat crop management from verified agricultural guidance."
  },
  {
    crop: "Rice",
    title: "Rice Cultivation",
    category: "Crop Management",
    description: "Find information about rice cultivation and local agricultural practices."
  },
  {
    crop: "Cotton",
    title: "Cotton Crop Advisory",
    category: "Crop Management",
    description: "Explore cotton farming information and approved advisory resources."
  }
];

export default function Advisories() {
  return (
    <div className="section">
      <h1>Farming Advisories</h1>
      <p className="section-subtitle">
        Agricultural information library
      </p>

      <div className="feature-grid">
        {advisories.map((item, index) => (
          <div className="feature-card" key={index}>
            <Sprout size={30} color="#15803d"/>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <span className="tag">{item.category}</span>
          </div>
        ))}
      </div>

      <p className="chat-note">
        <BookOpen size={16}/>
        These are demonstration cards, not verified agricultural recommendations.
      </p>
    </div>
  );
}
