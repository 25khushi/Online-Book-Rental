import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllBooks } from '../data/books';

const Categories = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const allBooks = getAllBooks();

    const categories = [
        { name: "All", icon: "fa-layer-group" },
        { name: "Fiction", icon: "fa-book" },
        { name: "Classic", icon: "fa-landmark" },
        { name: "Romance", icon: "fa-heart" },
        { name: "Thriller", icon: "fa-user-secret" },
        { name: "Horror", icon: "fa-ghost" },
        { name: "Fantasy", icon: "fa-dragon" },
        { name: "Mythology", icon: "fa-om" },
        { name: "Self-Help", icon: "fa-brain" },
        { name: "Biography", icon: "fa-user" },
        { name: "History", icon: "fa-scroll" },
        { name: "Science", icon: "fa-flask" },
        { name: "Business", icon: "fa-briefcase" },
        { name: "Finance", icon: "fa-coins" },
        { name: "Children", icon: "fa-child" },
        { name: "Poetry", icon: "fa-feather" },
        { name: "Comics", icon: "fa-mask" },
        { name: "Travel", icon: "fa-plane" },
        { name: "Cooking", icon: "fa-utensils" },
        { name: "Sports", icon: "fa-football-ball" },
        { name: "Health", icon: "fa-heartbeat" }
    ];

    const filteredBooks = selectedCategory === 'All' 
        ? allBooks 
        : allBooks.filter(book => book.category === selectedCategory);

    return (
        <div className="container-fluid" style={{ marginTop: '10px' }}>
            <div className="row">
                {/* Sidebar */}
                <aside className="col-lg-2 col-md-3 px-0">
                    <div id="sidebar" className="p-3">
                        <h3 className="mb-4">
                            <i className="fas fa-list me-2"></i>Categories
                        </h3>
                        <ul id="categoryList" className="nav flex-column">
                            {categories.map((cat, index) => (
                                <li key={cat.name} className="nav-item">
                                    <a 
                                        className={`nav-link ${selectedCategory === cat.name ? 'active' : ''}`}
                                        href="#"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setSelectedCategory(cat.name);
                                        }}
                                    >
                                        <i className={`fas ${cat.icon} me-2`}></i>{cat.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="col-lg-10 col-md-9 p-4">
                    <h1 className="page-title mb-2">
                        <i className="fas fa-book-open me-2"></i>Browse Books
                    </h1>
                    <p className="text-center text-muted mb-4">Click on a category to filter books</p>
                    <hr className="page-divider" />
                    
                    <div id="bookContainer" className="row g-4">
                        {filteredBooks.length === 0 ? (
                            <div className="col-12 text-center py-5">
                                <i className="fas fa-search fa-4x text-muted mb-3"></i>
                                <h4 className="text-muted">No books found</h4>
                            </div>
                        ) : (
                            filteredBooks.map((book) => (
                                <div key={book.id} className="col-6 col-md-4 col-lg-3">
                                    <div className="card shadow h-100">
                                        <img 
                                            src={book.image} 
                                            className="card-img-top" 
                                            alt={book.title}
                                            style={{ height: '200px', objectFit: 'cover' }}
                                        />
                                        <div className="card-body text-center">
                                            <h6 className="fw-bold text-truncate" title={book.title}>
                                                {book.title}
                                            </h6>
                                            <span className="badge mb-2" style={{ background: 'var(--secondary)' }}>
                                                {book.category}
                                            </span>
                                            <p className="fw-bold mb-1" style={{ color: 'var(--primary)' }}>
                                                ₹{book.price}/day
                                            </p>
                                            <small className="text-muted">Min: {book.minDays} days</small>
                                            <br />
                                            <Link 
                                                to={`/book/${book.id}`} 
                                                className="btn btn-primary btn-sm mt-2"
                                            >
                                                <i className="fas fa-info-circle me-1"></i>Details
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Categories;
