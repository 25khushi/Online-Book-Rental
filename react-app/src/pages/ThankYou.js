import React from 'react';
import { Link } from 'react-router-dom';

const ThankYou = () => {
    return (
        <div className="container my-5 text-center">
            <div className="card shadow p-5" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <i className="fas fa-check-circle fa-5x mb-4" style={{ color: '#28a745' }}></i>
                <h1 className="mb-3" style={{ color: 'var(--primary)' }}>Thank You!</h1>
                <p className="lead mb-4">Your rental has been booked successfully.</p>
                <p className="text-muted mb-4">
                    We will process your rental and deliver the book to your doorstep soon.
                </p>
                <div className="d-flex gap-3 justify-content-center">
                    <Link to="/" className="btn btn-primary btn-lg">
                        <i className="fas fa-home me-2"></i>Back to Home
                    </Link>
                    <Link to="/categories" className="btn btn-outline-primary btn-lg">
                        <i className="fas fa-book me-2"></i>Browse More Books
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ThankYou;
