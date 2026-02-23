import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getBookById } from '../data/books';

const BookDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const book = getBookById(parseInt(id));
    
    const [rentDays, setRentDays] = useState(book ? book.minDays : 5);
    const [showWarning, setShowWarning] = useState(false);

    useEffect(() => {
        if (!book) {
            navigate('/');
        }
    }, [book, navigate]);

    if (!book) return null;

    const changeDays = (delta) => {
        const newDays = rentDays + delta;
        if (newDays < book.minDays) {
            setShowWarning(true);
            return;
        }
        setShowWarning(false);
        setRentDays(newDays);
    };

    const handleRentNow = () => {
        if (rentDays < book.minDays) {
            alert(`Minimum ${book.minDays} days required for this book!`);
            return;
        }

        const checkoutData = {
            id: book.id,
            title: book.title,
            author: book.author,
            price: book.price,
            days: rentDays,
            minDays: book.minDays,
            image: book.image,
            desc: book.desc
        };

        localStorage.setItem('checkoutBook', JSON.stringify(checkoutData));
        navigate('/checkout');
    };

    const totalPrice = rentDays * book.price;

    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                <div className="col-md-10 col-lg-8">
                    <div className="card shadow p-4">
                        <div className="row g-4">
                            {/* Book Image */}
                            <div className="col-md-4 text-center">
                                <img 
                                    src={book.image} 
                                    className="img-fluid rounded shadow" 
                                    alt={book.title}
                                    style={{ maxHeight: '300px', objectFit: 'cover' }}
                                />
                            </div>

                            {/* Book Info */}
                            <div className="col-md-8">
                                <h3 className="fw-bold" style={{ color: 'var(--primary)' }}>
                                    {book.title}
                                </h3>
                                <p className="text-muted">Author: {book.author}</p>
                                <p className="fw-bold fs-5" style={{ color: 'var(--accent)' }}>
                                    ₹{book.price} / day
                                </p>
                                <p className="text-secondary">{book.desc}</p>

                                <hr />

                                <p className="fw-bold">
                                    <i className="fas fa-calendar-day me-2"></i>Minimum Rent Days:{' '}
                                    <span className="badge" style={{ background: 'var(--primary)' }}>
                                        {book.minDays}
                                    </span>
                                </p>

                                {/* Days Selector */}
                                <div className="d-flex align-items-center gap-3 my-3">
                                    <span className="fw-bold">Select Days:</span>
                                    <button 
                                        className="btn btn-outline-secondary btn-sm" 
                                        onClick={() => changeDays(-1)}
                                    >
                                        <i className="fas fa-minus"></i>
                                    </button>
                                    <span className="fw-bold fs-5 px-3">{rentDays}</span>
                                    <button 
                                        className="btn btn-outline-secondary btn-sm" 
                                        onClick={() => changeDays(1)}
                                    >
                                        <i className="fas fa-plus"></i>
                                    </button>
                                </div>

                                {/* Minimum Days Warning */}
                                {showWarning && (
                                    <div className="alert alert-warning py-2">
                                        <i className="fas fa-exclamation-triangle me-2"></i>
                                        Minimum {book.minDays} days required for this book
                                    </div>
                                )}

                                <p className="fw-bold fs-5 mt-3">
                                    <i className="fas fa-rupee-sign me-2"></i>Total Rent:{' '}
                                    <span style={{ color: 'var(--primary)' }}>₹{totalPrice}</span>
                                </p>

                                <div className="d-flex gap-3 mt-4">
                                    <button 
                                        className="btn btn-primary btn-lg" 
                                        onClick={handleRentNow}
                                    >
                                        <i className="fas fa-shopping-cart me-2"></i>Rent Now
                                    </button>
                                    <Link to="/" className="btn btn-outline-secondary btn-lg">
                                        <i className="fas fa-arrow-left me-2"></i>Back
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetail;
