import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
        }
    };

    return (
        <nav className={`navbar navbar-expand-lg navbar-dark fixed-top ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container-fluid px-4">
                <Link className="navbar-brand d-flex align-items-center" to="/">
                    <img src="/Img/logo.png" height="40" alt="Logo" className="me-2" />
                </Link>

                <button 
                    className="navbar-toggler border-0" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarContent"
                >
                    <i className="fas fa-bars text-white fs-4"></i>
                </button>

                <div className="collapse navbar-collapse" id="navbarContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                <i className="fas fa-home me-1"></i>Home
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/categories">
                                <i className="fas fa-book me-1"></i>Categories
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/my-rentals">
                                <i className="fas fa-shopping-bag me-1"></i>My Rentals
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/about">
                                <i className="fas fa-users me-1"></i>About
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/contact">
                                <i className="fas fa-envelope me-1"></i>Contact
                            </Link>
                        </li>
                    </ul>

                    <form className="d-flex me-3 my-2 my-lg-0" id="searchBar" onSubmit={handleSearch}>
                        <div className="input-group">
                            <input 
                                className="form-control" 
                                type="search" 
                                placeholder="Search books..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button className="btn btn-warning" type="submit">
                                <i className="fas fa-search"></i>
                            </button>
                        </div>
                    </form>

                    <Link className="btn btn-outline-light login-btn px-3" to="/login">
                        <i className="fas fa-user me-1"></i>Login
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Header;
