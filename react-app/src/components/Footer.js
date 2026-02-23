import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    useEffect(() => {
        const footer = document.querySelector('.footer');
        if (footer) {
            setTimeout(() => footer.classList.add('show-footer'), 300);
        }
    }, []);

    return (
        <footer className="footer text-white text-center py-4">
            <div className="container">
                <div className="row">
                    <div className="col-md-4 mb-3 mb-md-0 text-md-start">
                        <h5>Book Rental</h5>
                        <p className="small mb-0">Read More, Spend Less!</p>
                    </div>
                    <div className="col-md-4 mb-3 mb-md-0">
                        <h6>Quick Links</h6>
                        <Link to="/" className="me-2">Home</Link> |
                        <Link to="/categories" className="mx-2">Categories</Link> |
                        <Link to="/contact" className="mx-2">Contact</Link> |
                        <Link to="/terms" className="ms-2">Terms & Conditions</Link>
                    </div>
                    <div className="col-md-4 text-md-end">
                        <h6>Follow Us</h6>
                        <div className="social-icons">
                            <a href="#"><i className="fab fa-facebook-f"></i></a>
                            <a href="#"><i className="fab fa-twitter"></i></a>
                            <a href="#"><i className="fab fa-instagram"></i></a>
                        </div>
                    </div>
                </div>
                <hr style={{ borderColor: 'rgba(255,255,255,0.2)', margin: '1rem 0' }} />
                <p className="mb-0 small">&copy; 2026 Book Rental. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
