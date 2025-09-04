import React, { useState } from 'react';
import {
  FaUmbrellaBeach,
  FaBuilding,
  FaMountain,
  FaTree,
  FaHouse,
  FaWater,
  FaSun,
  FaFortAwesome,
  FaPersonSkiing,
  FaShip,
  FaCampground,
  FaIgloo,
  FaSpa,
  FaAccessibleIcon,
  FaCaravan,
  FaAirbnb,
  FaGlobe
} from 'react-icons/fa6';
import './CategoryFilter.css';

const categories = [
  { id: '0', name: 'All', icon: <FaGlobe /> },
  { id: '1', name: 'Beachfront', icon: <FaUmbrellaBeach /> },
  { id: '2', name: 'City', icon: <FaBuilding /> },
  { id: '3', name: 'Mountain', icon: <FaMountain /> },
  { id: '4', name: 'Countryside', icon: <FaTree /> },
  { id: '5', name: 'Cabins', icon: <FaHouse /> },
  { id: '6', name: 'Lakefront', icon: <FaWater /> },
  { id: '7', name: 'Desert', icon: <FaSun /> },
  { id: '8', name: 'Castles', icon: <FaFortAwesome /> },
  { id: '9', name: 'Ski-in/out', icon: <FaPersonSkiing /> },
  { id: '10', name: 'Boats', icon: <FaShip /> },
  { id: '11', name: 'Camping', icon: <FaCampground /> },
  { id: '12', name: 'Arctic', icon: <FaIgloo /> },
  { id: '13', name: 'Lux', icon: <FaSpa /> },
  { id: '14', name: 'Accessible', icon: <FaAccessibleIcon /> },
  { id: '15', name: 'RVs', icon: <FaCaravan /> },
  { id: '16', name: 'New', icon: <FaAirbnb /> },
];

const CategoryFilter = ({ onSelectCategory }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleCategoryClick = (category) => {
    setSelectedCategory(category.name);
    onSelectCategory(category.name);
  };

  return (
    <div className="category-filter-container">
      <div className="category-filter">
        {categories.map(category => (
          <div
            key={category.id}
            className={`category-item ${selectedCategory === category.name ? 'active' : ''}`}
            onClick={() => handleCategoryClick(category)}
          >
            <div className="category-icon">{category.icon}</div>
            <p className="category-name">{category.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;