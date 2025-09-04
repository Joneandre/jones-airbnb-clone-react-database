import React, { useState, useEffect } from 'react';
import ListingCard from '../components/ListingCard';
import CategoryFilter from '../components/CategoryFilter';

const ListingsPage = ({ searchParams }) => {
  const [listings, setListings] = useState([]);
  const [filteredListings, setFilteredListings] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    console.log("Fetching listings...");
    const fetchListings = async () => {
      try {
        const response = await fetch('http://localhost:3001/listings');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log("Fetched data:", data);
        setListings(data);
        setFilteredListings(data);
      } catch (error) {
        console.error('Error fetching listings:', error);
      }
    };
    fetchListings();
  }, []);

  useEffect(() => {
    console.log("Applying filters...");
    let tempFilteredListings = listings;

    if (selectedCategory !== 'All') {
      tempFilteredListings = tempFilteredListings.filter(listing => listing.category === selectedCategory);
    }

    if (searchParams.location) {
      tempFilteredListings = tempFilteredListings.filter(listing =>
        listing.location.toLowerCase().includes(searchParams.location.toLowerCase())
      );
    }

    if (searchParams.startDate && searchParams.endDate) {
      const start = new Date(searchParams.startDate);
      const end = new Date(searchParams.endDate);
      tempFilteredListings = tempFilteredListings.filter(listing => {
        return true; // For now, assume all are available
      });
    }

    if (searchParams.guests > 0) {
      tempFilteredListings = tempFilteredListings.filter(listing => listing.guests >= searchParams.guests);
    }

    console.log("Listings after filtering:", tempFilteredListings);
    setFilteredListings(tempFilteredListings);
  }, [selectedCategory, listings, searchParams]);

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div className="container-fluid mt-3">
      <CategoryFilter onSelectCategory={handleSelectCategory} />
      <div className="row mt-4">
        {filteredListings.map(listing => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </div>
  );
};

export default ListingsPage;