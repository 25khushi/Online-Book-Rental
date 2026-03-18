import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCart } from '../utils/cart';
import { getCurrentUser, logout } from '../utils/auth';

const Header = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const [cartCount, setCartCount] = useState(0);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const sync = () => setCartCount(getCart().length);
        sync();
        window.addEventListener('storage', sync);
        return () => window.removeEventListener('storage', sync);
    }, []);

    useEffect(() => {
        const sync = () => setUser(getCurrentUser());
        sync();
        window.addEventListener('auth:changed', sync);
        window.addEventListener('storage', sync);
        return () => {
            window.removeEventListener('auth:changed', sync);
            window.removeEventListener('storage', sync);
        };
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
                            <Link className="nav-link" to="/my-orders">
                                <i className="fas fa-receipt me-1"></i>My Orders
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

                    <div className="d-flex align-items-center gap-2">
                        <Link className="btn btn-outline-light position-relative px-3" to="/my-rentals" aria-label="My Rentals Cart">
                            <i className="fas fa-shopping-bag"></i>
                            {cartCount > 0 && (
                                <span
                                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark"
                                >
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {user ? (
                            <div className="dropdown">
                                <button
                                    className="btn btn-outline-light login-btn px-3 dropdown-toggle"
                                    type="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    <i className="fas fa-user me-1"></i>{user.name}
                                </button>
                                <ul className="dropdown-menu dropdown-menu-end">
                                    <li>
                                        <Link className="dropdown-item" to="/my-orders">
                                            <i className="fas fa-receipt me-2"></i>My Orders
                                        </Link>
                                    </li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li>
                                        <button
                                            className="dropdown-item"
                                            onClick={() => {
                                                logout();
                                                navigate('/');
                                            }}
                                        >
                                            <i className="fas fa-sign-out-alt me-2"></i>Logout
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        ) : (
                            <Link className="btn btn-outline-light login-btn px-3" to="/login">
                                <i className="fas fa-user me-1"></i>Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Header;
