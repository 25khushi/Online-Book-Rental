import React from 'react';

const AboutUs = () => {
    return (
        <div className="container my-5">
            <h1 className="page-title">
                <i className="fas fa-users me-2"></i>About Us
            </h1>
            <hr className="page-divider" />

            <div className="row justify-content-center">
                <div className="col-lg-10">
                    {/* Hero Section */}
                    <div className="card shadow mb-4 text-center bg-primary text-white">
                        <div className="card-body py-5" style={{ backgroundColor: '#c29d5dd1' }}>
                            <i className="fas fa-book-reader fa-4x mb-3"></i>
                            <h1>Welcome to Book Rental</h1>
                            <p className="lead mb-0">Making reading affordable and accessible since 2021</p>
                        </div>
                    </div>

                    {/* Mission */}
                    <div className="row g-4 mb-4">
                        <div className="col-md-6">
                            <div className="card shadow h-100">
                                <div className="card-body text-center">
                                    <i className="fas fa-bullseye fa-3x text-primary mb-3"></i>
                                    <h4>Our Mission</h4>
                                    <p className="text-muted">To make quality literature accessible to everyone at affordable prices and promote a culture of reading among all generations in India.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="card shadow h-100">
                                <div className="card-body text-center">
                                    <i className="fas fa-eye fa-3x text-primary mb-3"></i>
                                    <h4>Our Vision</h4>
                                    <p className="text-muted">To become the most trusted and beloved book rental platform, connecting book lovers with their next great read.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Story */}
                    <div className="card shadow mb-4">
                        <div className="card-header bg-light">
                            <h5 className="mb-0">
                                <i className="fas fa-history me-2 text-primary"></i>Our Story
                            </h5>
                        </div>
                        <div className="card-body">
                            <p>Book Rental is a platform operating since 2021. Based in Dehradun, we started with a simple idea: make reading affordable and cool again.</p>
                            <p>We are not a profit-hungry online book renter, but a small bookstore at the corner of your street. We believe that everyone should have access to great books without breaking the bank.</p>
                            <p>Over time, we've expanded from simply renting books to becoming a complete platform where you can find:</p>
                            <div className="row text-center my-4">
                                <div className="col-6 col-md-3 mb-3">
                                    <i className="fas fa-child fa-2x text-info mb-2"></i>
                                    <p className="mb-0">Children's Books</p>
                                </div>
                                <div className="col-6 col-md-3 mb-3">
                                    <i className="fas fa-graduation-cap fa-2x text-success mb-2"></i>
                                    <p className="mb-0">Academic Books</p>
                                </div>
                                <div className="col-6 col-md-3 mb-3">
                                    <i className="fas fa-book fa-2x text-warning mb-2"></i>
                                    <p className="mb-0">Fiction & Non-Fiction</p>
                                </div>
                                <div className="col-6 col-md-3 mb-3">
                                    <i className="fas fa-heart fa-2x text-danger mb-2"></i>
                                    <p className="mb-0">Self-Help & More</p>
                                </div>
                            </div>
                            <p>Every pre-loved book is carefully inspected to ensure you receive the best value for your money.</p>
                        </div>
                    </div>

                    {/* Why Choose Us */}
                    <div className="card shadow mb-4">
                        <div className="card-header bg-success text-white">
                            <h5 className="mb-0">
                                <i className="fas fa-star me-2"></i>Why Rent from Book Rental?
                            </h5>
                        </div>
                        <div className="card-body">
                            <div className="row">
                                <div className="col-md-6">
                                    <ul className="list-unstyled">
                                        <li className="mb-3">
                                            <i className="fas fa-check-circle text-success me-2"></i>
                                            <strong>Affordable Prices</strong> - Save up to 80% compared to buying
                                        </li>
                                        <li className="mb-3">
                                            <i className="fas fa-check-circle text-success me-2"></i>
                                            <strong>Huge Collection</strong> - Thousands of books across genres
                                        </li>
                                        <li className="mb-3">
                                            <i className="fas fa-check-circle text-success me-2"></i>
                                            <strong>Quality Assured</strong> - Every book carefully inspected
                                        </li>
                                    </ul>
                                </div>
                                <div className="col-md-6">
                                    <ul className="list-unstyled">
                                        <li className="mb-3">
                                            <i className="fas fa-check-circle text-success me-2"></i>
                                            <strong>Easy Returns</strong> - Hassle-free return process
                                        </li>
                                        <li className="mb-3">
                                            <i className="fas fa-check-circle text-success me-2"></i>
                                            <strong>Home Delivery</strong> - Books delivered to your doorstep
                                        </li>
                                        <li className="mb-3">
                                            <i className="fas fa-check-circle text-success me-2"></i>
                                            <strong>Secure Deposit</strong> - Fully refundable security deposit
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tagline */}
                    <div className="card shadow text-center bg-gradient" style={{ background: 'linear-gradient(135deg, #5c5fec, #818cf8)' }}>
                        <div className="card-body text-white py-4" style={{ backgroundColor: 'rgb(160, 132, 98)' }}>
                            <h3 className="mb-0" style={{ backgroundColor: 'rgb(160, 132, 98)' }}>
                                <i className="fas fa-lightbulb me-2"></i>Learn More. Save More!!!
                            </h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;
