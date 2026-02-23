import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import BookCard from '../components/BookCard';
import { getNewArrivals, getMostViewed } from '../data/books';

const Home = () => {
    const [typingText, setTypingText] = useState('');
    const newArrivals = getNewArrivals();
    const mostViewed = getMostViewed();

    // Typing effect
    useEffect(() => {
        const messages = ["Welcome to Book Rental!", "Read More, Spend Less!", "Your Next Adventure Awaits!"];
        let msgIndex = 0, charIndex = 0, isDeleting = false;

        const type = () => {
            const msg = messages[msgIndex];
            
            if (!isDeleting) {
                setTypingText(msg.substring(0, charIndex + 1));
                charIndex++;
                
                if (charIndex === msg.length) {
                    setTimeout(() => { isDeleting = true; type(); }, 2000);
                    return;
                }
            } else {
                setTypingText(msg.substring(0, charIndex - 1));
                charIndex--;
                
                if (charIndex === 0) {
                    isDeleting = false;
                    msgIndex = (msgIndex + 1) % messages.length;
                }
            }
            
            setTimeout(type, isDeleting ? 40 : 80);
        };

        const timer = setTimeout(type, 500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            {/* CAROUSEL */}
            <div id="myCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="4000">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="0" className="active"></button>
                    <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="1"></button>
                    <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="2"></button>
                </div>
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src="/Img/carousel/carousel1.jpg" className="d-block w-100" alt="Carousel 1" />
                        <div className="carousel-caption d-none d-md-block">
                            <h3><i className="fas fa-book-open me-2"></i>Discover New Worlds</h3>
                            <p>Explore thousands of books at affordable prices</p>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src="/Img/carousel/carousel2.jpg" className="d-block w-100" alt="Carousel 2" />
                        <div className="carousel-caption d-none d-md-block">
                            <h3><i className="fas fa-wallet me-2"></i>Save Money</h3>
                            <p>Rent books instead of buying - save up to 80%</p>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src="/Img/carousel/carousel3.jpg" className="d-block w-100" alt="Carousel 3" />
                        <div className="carousel-caption typing-container">
                            <p className="mb-1">Dear Readers,</p>
                            <p className="typing mb-1">{typingText}<span className="cursor"></span></p>
                            <p className="mt-2 mb-0"><small>- Team Book Rental</small></p>
                        </div>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#myCarousel" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#myCarousel" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                </button>
            </div>

            {/* NEW ARRIVALS */}
            <div className="container my-5">
                <h2 className="text-center fw-bold"><i className="fas fa-star me-2"></i>New Arrivals</h2>
                <p className="text-center text-muted mb-4">Fresh books just added to our collection</p>
                <hr className="page-divider" />

                <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-4">
                    {newArrivals.map((book) => (
                        <BookCard key={book.id} book={book} />
                    ))}
                </div>
            </div>

            {/* MOST VIEWED */}
            <div className="container my-5">
                <h2 className="text-center fw-bold"><i className="fas fa-fire me-2"></i>Most Viewed</h2>
                <p className="text-center text-muted mb-4">Popular picks loved by our readers</p>
                <hr className="page-divider" />

                <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-4">
                    {mostViewed.map((book) => (
                        <BookCard key={book.id} book={book} />
                    ))}
                </div>
            </div>

            {/* WHY CHOOSE US */}
            <div className="container my-5">
                <h2 className="text-center fw-bold"><i className="fas fa-heart me-2"></i>Why Choose Us?</h2>
                <hr className="page-divider" />

                <div className="row g-4 text-center">
                    <div className="col-md-3 col-6">
                        <div className="card h-100 p-4">
                            <i className="fas fa-wallet fa-3x mb-3" style={{ color: 'var(--primary)' }}></i>
                            <h5>Save Money</h5>
                            <p className="text-muted small">Rent at fraction of MRP - Save up to 80%</p>
                        </div>
                    </div>
                    <div className="col-md-3 col-6">
                        <div className="card h-100 p-4">
                            <i className="fas fa-truck fa-3x mb-3" style={{ color: 'var(--primary)' }}></i>
                            <h5>Home Delivery</h5>
                            <p className="text-muted small">Books delivered to your doorstep</p>
                        </div>
                    </div>
                    <div className="col-md-3 col-6">
                        <div className="card h-100 p-4">
                            <i className="fas fa-book fa-3x mb-3" style={{ color: 'var(--primary)' }}></i>
                            <h5>Huge Collection</h5>
                            <p className="text-muted small">1000+ books across all genres</p>
                        </div>
                    </div>
                    <div className="col-md-3 col-6">
                        <div className="card h-100 p-4">
                            <i className="fas fa-shield-alt fa-3x mb-3" style={{ color: 'var(--primary)' }}></i>
                            <h5>Secure Deposit</h5>
                            <p className="text-muted small">100% refundable deposit</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* MORE FEATURES */}
            <div className="container my-5">
                <h2 className="text-center fw-bold"><i className="fas fa-star me-2"></i>Book Rental Features</h2>
                <hr className="page-divider" />

                <div className="row g-4">
                    <div className="col-md-4">
                        <div className="card h-100 p-4 text-center">
                            <i className="fas fa-clock fa-3x mb-3" style={{ color: 'var(--accent)' }}></i>
                            <h5>Flexible Rental Period</h5>
                            <p className="text-muted small">Choose your rental days - minimum 3 to 7 days based on book. Extend anytime!</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 p-4 text-center">
                            <i className="fas fa-undo fa-3x mb-3" style={{ color: 'var(--accent)' }}></i>
                            <h5>Easy Returns</h5>
                            <p className="text-muted small">Schedule a pickup or return at our store. Simple and hassle-free process.</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 p-4 text-center">
                            <i className="fas fa-star fa-3x mb-3" style={{ color: 'var(--accent)' }}></i>
                            <h5>Quality Assured</h5>
                            <p className="text-muted small">Every book is carefully inspected before delivery. Quality guaranteed!</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 p-4 text-center">
                            <i className="fas fa-tags fa-3x mb-3" style={{ color: 'var(--accent)' }}></i>
                            <h5>Best Prices</h5>
                            <p className="text-muted small">Starting from just ₹4/day. No hidden charges. Transparent pricing.</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 p-4 text-center">
                            <i className="fas fa-headset fa-3x mb-3" style={{ color: 'var(--accent)' }}></i>
                            <h5>24/7 Support</h5>
                            <p className="text-muted small">Our customer support team is always ready to help you with any queries.</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 p-4 text-center">
                            <i className="fas fa-gift fa-3x mb-3" style={{ color: 'var(--accent)' }}></i>
                            <h5>Loyalty Rewards</h5>
                            <p className="text-muted small">Earn points with every rental. Get discounts on future rentals!</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* HOW IT WORKS */}
            <div className="container-fluid py-5" style={{ background: 'linear-gradient(135deg, rgba(139, 111, 71, 0.1), rgba(107, 122, 143, 0.1))' }}>
                <div className="container">
                    <h2 className="text-center fw-bold mb-4"><i className="fas fa-cogs me-2"></i>How It Works</h2>
                    <hr className="page-divider" />

                    <div className="row g-4 text-center">
                        <div className="col-md-3 col-6">
                            <div className="card h-100 p-4 border-0 shadow-sm">
                                <div className="badge bg-primary rounded-circle p-3 mb-3 mx-auto" style={{ width: '60px', height: '60px', lineHeight: '40px', fontSize: '1.5rem' }}>1</div>
                                <h5>Browse & Select</h5>
                                <p className="text-muted small mb-0">Explore our collection and find your favorite book</p>
                            </div>
                        </div>
                        <div className="col-md-3 col-6">
                            <div className="card h-100 p-4 border-0 shadow-sm">
                                <div className="badge bg-primary rounded-circle p-3 mb-3 mx-auto" style={{ width: '60px', height: '60px', lineHeight: '40px', fontSize: '1.5rem' }}>2</div>
                                <h5>Choose Days</h5>
                                <p className="text-muted small mb-0">Select rental period (minimum days apply)</p>
                            </div>
                        </div>
                        <div className="col-md-3 col-6">
                            <div className="card h-100 p-4 border-0 shadow-sm">
                                <div className="badge bg-primary rounded-circle p-3 mb-3 mx-auto" style={{ width: '60px', height: '60px', lineHeight: '40px', fontSize: '1.5rem' }}>3</div>
                                <h5>Checkout</h5>
                                <p className="text-muted small mb-0">Enter delivery address and place order</p>
                            </div>
                        </div>
                        <div className="col-md-3 col-6">
                            <div className="card h-100 p-4 border-0 shadow-sm">
                                <div className="badge bg-primary rounded-circle p-3 mb-3 mx-auto" style={{ width: '60px', height: '60px', lineHeight: '40px', fontSize: '1.5rem' }}>4</div>
                                <h5>Enjoy Reading</h5>
                                <p className="text-muted small mb-0">Receive book and enjoy your reading journey</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div className="container-fluid py-5" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)' }}>
                <div className="container text-center text-white">
                    <h2 className="fw-bold mb-3 cta-title">Ready to Start Reading?</h2>
                    <p className="mb-4">Browse our collection and find your next favorite book!</p>
                    <Link to="/categories" className="btn btn-light btn-lg px-4">
                        <i className="fas fa-book-open me-2"></i>Browse All Books
                    </Link>
                </div>
            </div>
        </>
    );
};

export default Home;
