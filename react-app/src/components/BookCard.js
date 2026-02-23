import React from 'react';
import { useNavigate } from 'react-router-dom';

const BookCard = ({ book }) => {
    const navigate = useNavigate();

    const handleInfoClick = () => {
        navigate(`/book/${book.id}`);
    };

    return (
        <div className="col">
            <div className="card shadow h-100">
                <div className="card-inner">
                    <div className="card-front">
                        <img src={book.image} className="card-img-top" alt={book.title} />
                    </div>
                    <div className="card-back">
                        <h6>{book.title}</h6>
                        <p>₹{book.price} / day</p>
                        <button className="btn cart-btn" onClick={handleInfoClick}>
                            Info
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookCard;
