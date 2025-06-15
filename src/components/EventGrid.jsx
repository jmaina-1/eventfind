// File: src/components/EventGrid.jsx
import React from "react";
import "./components.css"; 

const sampleData = [
  {
    title: "The Top Meeting Destination",
    description: "One of the most unique spaces for professionals.",
    location: "Nairobi, Private",
    image: "https://via.placeholder.com/300x200"
  },
  // Duplicate this to make 6 items total
];

export default function EventGrid({ title }) {
  return (
    <div className="grid">
      {sampleData.map((item, index) => (
        <div key={index} className="card">
          <img src={item.image} alt={item.title} className="card-image" />
          <h3 className="card-title">{item.title}</h3>
          <p className="card-description">{item.description}</p>
          <div className="card-meta">{item.location}</div>
          <button className="read-more">Read more</button>
        </div>
      ))}
    </div>
  );
}
