import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getAllBooks } from '../data/books';

const Search = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const [searchInput, setSearchInput] = useState(query);
    const allBooks = getAllBooks();

    const filteredBooks = useMemo(() => {
        if (!query) return allBooks;
        const term = query.toLowerCase();
        return allBooks.filter(book => 
            book.title.toLowerCase().includes(term) ||
            book.author.toLowerCase().includes(term) ||
            book.category.toLowerCase().includes(term)
        );
    }, [query, allBooks]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchInput.trim()) {
            window.location.href = `/search?q=${encodeURIComponent(searchInput.trim())}`;
        }
    };

    return (
        <div className="container my-5">
            <h1 className="page-title"><i className="fas fa-search me-2"></i>Search Results</h1>
            <hr className="page-divider" />

            {/* Search Info */}
            <div className="alert" style={{ background: 'rgba(139, 111, 71, 0.1)', border: '1px solid var(--primary)' }}>
                <i className="fas fa-info-circle me-2" style={{ color: 'var(--primary)' }}></i>
                Showing results for: <strong style={{ color: 'var(--primary)' }}>{query || 'All Books'}</strong>
                <span className="ms-2 badge" style={{ background: 'var(--primary)' }}>
                    {filteredBooks.length} book{filteredBooks.length !== 1 ? 's' : ''} found
                </span>
            </div>

            {/* Search Bar */}
            <div className="card shadow mb-4">
                <div className="card-body">
                    <form onSubmit={handleSearch} className="d-flex gap-2">
                        <input 
                            type="text" 
                            className="form-control form-control-lg" 
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            placeholder="Search for books, authors, categories..." 
                        />
                        <button type="submit" className="btn btn-primary btn-lg px-4">
                            <i className="fas fa-search me-2"></i>Search
                        </button>
                    </form>
                </div>
            </div>

            {/* Results Container */}
            {filteredBooks.length === 0 ? (
                <div className="text-center py-5">
                    <i className="fas fa-search fa-5x mb-3" style={{ color: 'var(--primary)', opacity: 0.5 }}></i>
                    <h4 className="text-muted">No books found</h4>
                    <p className="text-muted">Try searching with different keywords</p>
                    <Link to="/categories" className="btn btn-primary">
                        <i className="fas fa-book me-2"></i>Browse All Books
                    </Link>
                </div>
            ) : (
                <div className="row g-4">
                    {filteredBooks.map((book, index) => (
                        <div key={book.id} className="col-6 col-md-4 col-lg-3">
                            <div className="card shadow h-100">
                                <img src={book.image} className="card-img-top" alt={book.title} style={{ height: '200px', objectFit: 'cover' }} />
                                <div className="card-body text-center">
                                    <h6 className="fw-bold text-truncate" title={book.title}>{book.title}</h6>
                                    <p className="small text-muted mb-1">By {book.author}</p>
                                    <span className="badge mb-2" style={{ background: 'var(--secondary)' }}>
                                        {book.category}
                                    </span>
                                    <p className="fw-bold mb-1" style={{ color: 'var(--primary)' }}>
                                        ₹{book.price}/day
                                    </p>
                                    <small className="text-muted d-block mb-2">Min: {book.minDays} days</small>
                                    <Link to={`/book/${book.id}`} className="btn btn-primary btn-sm">
                                        <i className="fas fa-info-circle me-1"></i>View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Search;
