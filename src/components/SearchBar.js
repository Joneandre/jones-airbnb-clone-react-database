import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FaSearch } from 'react-icons/fa';
import './SearchBar.css';

const SearchBar = ({ onSearch }) => {
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [guests, setGuests] = useState(0);

  const handleSearch = () => {
    onSearch({ location, startDate, endDate, guests });
  };

  return (
    <div className="search-bar">
      <div className="search-bar-input">
        <label>Where</label>
        <input
          type="text"
          placeholder="Search destinations"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>
      <div className="search-bar-divider"></div>
      <div className="search-bar-input">
        <label>Check in</label>
        <DatePicker
          selected={startDate}
          onChange={(date) => setStartDate(date)}
          selectsStart
          startDate={startDate}
          endDate={endDate}
          placeholderText="Add dates"
        />
      </div>
      <div className="search-bar-divider"></div>
      <div className="search-bar-input">
        <label>Check out</label>
        <DatePicker
          selected={endDate}
          onChange={(date) => setEndDate(date)}
          selectsEnd
          startDate={startDate}
          endDate={endDate}
          minDate={startDate}
          placeholderText="Add dates"
        />
      </div>
      <div className="search-bar-divider"></div>
      <div className="search-bar-input">
        <label>Who</label>
        <input
          type="number"
          placeholder="Add guests"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          min="0"
        />
      </div>
      <button className="search-button" onClick={handleSearch}>
        <FaSearch />
      </button>
    </div>
  );
};

export default SearchBar;