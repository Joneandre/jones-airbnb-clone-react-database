
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FaStar, FaWifi, FaKitchenSet, FaCar, FaPaw, FaHotTubPerson, FaFireExtinguisher, FaPersonSkiing, FaShip, FaCampground, FaIgloo, FaSpa, FaAccessibleIcon, FaCaravan, FaAirbnb, FaBed, FaBath, FaPerson } from 'react-icons/fa6';

const ListingDetailPage = () => {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [guests, setGuests] = useState(1);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const response = await fetch(`http://localhost:3001/listings/${id}`);
        const data = await response.json();
        setListing(data);
      } catch (error) {
        console.error('Error fetching listing details:', error);
      }
    };
    fetchListing();
  }, [id]);

  const handleBooking = () => {
    if (!startDate || !endDate || guests === 0) {
      alert('Please select check-in/check-out dates and number of guests.');
      return;
    }
    const bookingDetails = {
      listingId: id,
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      guests,
      totalPrice: listing.price * ((endDate - startDate) / (1000 * 60 * 60 * 24)), // Basic price calculation
    };
    console.log('Booking details:', bookingDetails);
    alert('Booking simulated! Check console for details.');
    // In a real app, you would send this to your backend
  };

  if (!listing) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  const getAmenityIcon = (amenity) => {
    switch (amenity) {
      case "Wifi": return <FaWifi className="me-2" />; 
      case "Kitchen": return <FaKitchenSet className="me-2" />;
      case "Free parking": return <FaCar className="me-2" />;
      case "Pet friendly": return <FaPaw className="me-2" />;
      case "Hot tub": return <FaHotTubPerson className="me-2" />;
      case "Fireplace": return <FaFireExtinguisher className="me-2" />;
      case "Ski-in/Ski-out": return <FaPersonSkiing className="me-2" />;
      case "Boats": return <FaShip className="me-2" />;
      case "Camping": return <FaCampground className="me-2" />;
      case "Arctic": return <FaIgloo className="me-2" />;
      case "Lux": return <FaSpa className="me-2" />;
      case "Accessible": return <FaAccessibleIcon className="me-2" />;
      case "RVs": return <FaCaravan className="me-2" />;
      case "New": return <FaAirbnb className="me-2" />;
      default: return null;
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-2">{listing.title}</h1>
      <p className="text-muted mb-3"><FaStar /> {listing.rating} &middot; {listing.location}</p>

      <div id="listingCarousel" className="carousel slide mb-4" data-bs-ride="carousel">
        <div className="carousel-inner rounded-3">
          {listing.images.map((img, index) => (
            <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
              <img src={img} className="d-block w-100" alt={`${listing.title} ${index + 1}`} style={{ height: '500px', objectFit: 'cover' }} />
            </div>
          ))}
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#listingCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#listingCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      <div className="row">
        <div className="col-md-8">
          <h3 className="mb-3">Entire home in {listing.location}</h3>
          <p className="mb-4">{listing.guests} <FaPerson /> &middot; {listing.bedrooms} <FaBed /> &middot; {listing.beds} beds &middot; {listing.baths} <FaBath /></p>
          <hr />
          <h4 className="mt-4 mb-3">Description</h4>
          <p>{listing.description}</p>
          <hr />
          <h4 className="mt-4 mb-3">What this place offers</h4>
          <div className="row">
            {listing.amenities.map((amenity, index) => (
              <div key={index} className="col-md-6 mb-2 d-flex align-items-center">
                {getAmenityIcon(amenity)} {amenity}
              </div>
            ))}
          </div>
          <hr />
          {listing.host && (
            <>
              <h4 className="mt-4 mb-3">Meet your host</h4>
              <div className="d-flex align-items-center mb-4">
                <img src={listing.host.profilePic} alt={listing.host.name} className="rounded-circle me-3" style={{ width: '60px', height: '60px', objectFit: 'cover' }} />
                <div>
                  <h5 className="mb-0">Hosted by {listing.host.name}</h5>
                  <p className="text-muted mb-0">{listing.host.yearsHosting} years hosting</p>
                </div>
              </div>
              <p>{listing.host.description}</p>
              <hr />
            </>
          )}

          {listing.reviews && listing.reviews.length > 0 && (
            <>
              <h4 className="mt-4 mb-3">Reviews ({listing.reviews.length})</h4>
              <div className="row">
                {listing.reviews.map((review, index) => (
                  <div key={index} className="col-md-6 mb-4">
                    <div className="d-flex align-items-center mb-2">
                      <img src={review.userPic} alt={review.userName} className="rounded-circle me-2" style={{ width: '40px', height: '40px', objectFit: 'cover' }} />
                      <div>
                        <h6 className="mb-0">{review.userName}</h6>
                        <p className="text-muted mb-0" style={{ fontSize: '0.85rem' }}>{review.date}</p>
                      </div>
                    </div>
                    <p className="mb-0">{review.comment}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-4 sticky-top" style={{ top: '80px' }}>
            <h5 className="mb-3"><strong>${listing.price}</strong> / night</h5>
            <div className="mb-3">
              <label className="form-label">Check-in Date</label>
              <DatePicker
                selected={startDate}
                onChange={(date) => setStartDate(date)}
                selectsStart
                startDate={startDate}
                endDate={endDate}
                minDate={new Date()}
                className="form-control"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Check-out Date</label>
              <DatePicker
                selected={endDate}
                onChange={(date) => setEndDate(date)}
                selectsEnd
                startDate={startDate}
                endDate={endDate}
                minDate={startDate || new Date()}
                className="form-control"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Guests</label>
              <input
                type="number"
                className="form-control"
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value))}
                min="1"
              />
            </div>
            <button className="btn btn-danger w-100" onClick={handleBooking}>Reserve</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetailPage;
