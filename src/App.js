import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import Login from './components/Login';
import ListingsPage from './pages/ListingsPage';
import ListingDetailPage from './pages/ListingDetailPage';
import Footer from './components/Footer';

function App() {
  const [searchParams, setSearchParams] = useState({});

  const handleSearch = (params) => {
    setSearchParams(params);
  };

  return (
    <div className="App">
      <Header onSearch={handleSearch} />
      <Routes>
        <Route path="/" element={<ListingsPage searchParams={searchParams} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/listings/:id" element={<ListingDetailPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;