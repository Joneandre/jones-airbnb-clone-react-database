
import React from 'react';
import { FaStar } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { Carousel } from 'react-bootstrap';
import './ListingCard.css';

const ListingCard = ({ listing }) => {
  return (
    <div className="col-6 col-md-4 col-lg-3 mb-4">
      <Link to={`/listings/${listing.id}`} className="text-decoration-none text-dark">
        <div className="card h-100 border-0">
          <Carousel interval={null}>
            {listing.images.map((image, index) => (
              <Carousel.Item key={index}>
                <img
                  className="d-block w-100 rounded-3"
                  src={image}
                  alt={listing.title}
                  style={{ height: '250px', objectFit: 'cover' }}
                />
              </Carousel.Item>
            ))}
          </Carousel>
          <div className="card-body p-2">
            <div className="d-flex justify-content-between align-items-start mb-1">
              <h6 className="card-title fw-bold mb-0 text-truncate">{listing.title}</h6>
              <span className="text-muted d-flex align-items-center">
                <FaStar className="me-1" /> {listing.rating}
              </span>
            </div>
            <p className="card-text text-muted mb-0">{listing.location}</p>
            {listing.isNew && <span className="badge bg-primary">New</span>}
            <p className="card-text mt-1">
              <strong className="text-dark">${listing.price}</strong> night
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ListingCard;
