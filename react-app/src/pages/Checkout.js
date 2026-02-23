import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const navigate = useNavigate();
    const [bookData, setBookData] = useState(null);
    const [formData, setFormData] = useState({
        fullName: '',
        mobile: '',
        address1: '',
        address2: '',
        city: '',
        state: '',
        pincode: '',
        paymentMethod: 'cod'
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        const storedData = localStorage.getItem('checkoutBook');
        if (storedData) {
            setBookData(JSON.parse(storedData));
            localStorage.removeItem('checkoutBook');
        } else {
            navigate('/');
        }
    }, [navigate]);

    if (!bookData) return null;

    const rentPrice = bookData.price;
    const days = bookData.days || bookData.minDays || 5;
    const totalRent = rentPrice * days;
    const deposit = Math.max(200, Math.round(totalRent * 0.3));
    const mrp = Math.round(totalRent * 3);
    const totalPrice = totalRent + deposit;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.fullName.trim()) newErrors.fullName = 'Name is required';
        if (!formData.mobile.trim()) newErrors.mobile = 'Mobile is required';
        else if (!/^\d{10}$/.test(formData.mobile)) newErrors.mobile = 'Enter 10-digit mobile';
        if (!formData.address1.trim()) newErrors.address1 = 'Address is required';
        if (!formData.city.trim()) newErrors.city = 'City is required';
        if (!formData.state) newErrors.state = 'State is required';
        if (!formData.pincode.trim()) newErrors.pincode = 'Pin code is required';
        else if (!/^\d{6}$/.test(formData.pincode)) newErrors.pincode = 'Enter 6-digit pin code';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            alert('Order placed successfully!');
            navigate('/thankyou');
        }
    };

    return (
        <div className="checkout-page">
            <div className="container my-5">
                <div className="py-4 text-center">
                    <h1 className="page-title">
                        <i className="fas fa-shopping-cart me-2"></i>Checkout
                    </h1>
                    <hr className="page-divider" />
                </div>

                <div className="row g-5">
                    <div className="col-md-5 col-lg-4 order-md-last">
                        <div className="card shadow sticky-top" style={{ top: '90px' }}>
                            <div className="card-header bg-primary text-white">
                                <h5 className="mb-0">
                                    <i className="fas fa-book me-2"></i>Your Book
                                </h5>
                            </div>

                            <div className="card-body">
                                {bookData.image && (
                                    <div className="text-center mb-3">
                                        <img 
                                            src={bookData.image} 
                                            className="img-fluid rounded shadow" 
                                            alt={bookData.title}
                                            style={{ maxHeight: '200px', objectFit: 'cover' }}
                                        />
                                    </div>
                                )}

                                <h5 className="text-center fw-bold mb-3">{bookData.title}</h5>
                                <p className="text-center text-muted mb-3">
                                    By {bookData.author}
                                </p>

                                <hr />

                                <div className="mb-3">
                                    <p className="mb-2">
                                        <i className="fas fa-user me-2"></i><strong>Author:</strong> {bookData.author}
                                    </p>
                                    <p className="mb-2">
                                        <i className="fas fa-tag me-2"></i><strong>MRP:</strong>{' '}
                                        ₹<span className="text-decoration-line-through">{mrp}</span>
                                    </p>
                                    <p className="mb-2">
                                        <i className="fas fa-rupee-sign me-2"></i><strong>Rent Price:</strong>{' '}
                                        ₹{rentPrice} / day
                                    </p>
                                    <p className="mb-2">
                                        <i className="fas fa-calendar-alt me-2"></i><strong>Rental Days:</strong>{' '}
                                        {days} days
                                    </p>
                                    <p className="mb-2">
                                        <i className="fas fa-calculator me-2"></i><strong>Total Rent:</strong>{' '}
                                        ₹{totalRent}
                                    </p>
                                    <p className="mb-2">
                                        <i className="fas fa-shield-alt me-2"></i>
                                        <strong>Security Deposit<sup className="text-danger">*</sup>:</strong>{' '}
                                        ₹{deposit}
                                    </p>
                                    <hr />
                                    <p className="fw-bold fs-5 mb-0">
                                        <i className="fas fa-money-bill-wave me-2"></i>
                                        <strong>Total Price:</strong> ₹{totalPrice}
                                    </p>
                                </div>
                            </div>

                            <div className="card-footer">
                                <h6 className="text-center mb-2">
                                    <sup className="text-danger">*</sup>Deposit Terms
                                </h6>
                                <ol className="small mb-0">
                                    <li>Aadhar photocopy & original must be shown at delivery.</li>
                                    <li>Deposit is refundable after book return in good condition.</li>
                                </ol>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-7 col-lg-8">
                        <div className="card shadow">
                            <div className="card-header bg-light">
                                <h5 className="mb-0">
                                    <i className="fas fa-shipping-fast me-2"></i>Shipping Address
                                </h5>
                            </div>
                            <div className="card-body">
                                <form onSubmit={handleSubmit} noValidate>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Full Name</label>
                                            <input 
                                                type="text" 
                                                className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                placeholder="John Doe" 
                                                required
                                            />
                                            {errors.fullName && (
                                                <div className="invalid-feedback">{errors.fullName}</div>
                                            )}
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-bold">Mobile Number</label>
                                            <input 
                                                type="tel" 
                                                className={`form-control ${errors.mobile ? 'is-invalid' : ''}`}
                                                name="mobile"
                                                value={formData.mobile}
                                                onChange={handleChange}
                                                placeholder="9876543210" 
                                                maxLength="10" 
                                                required
                                            />
                                            {errors.mobile && (
                                                <div className="invalid-feedback">{errors.mobile}</div>
                                            )}
                                        </div>

                                        <div className="col-12">
                                            <label className="form-label fw-bold">Address Line 1</label>
                                            <input 
                                                type="text" 
                                                className={`form-control ${errors.address1 ? 'is-invalid' : ''}`}
                                                name="address1"
                                                value={formData.address1}
                                                onChange={handleChange}
                                                placeholder="House No, Street Name" 
                                                required
                                            />
                                            {errors.address1 && (
                                                <div className="invalid-feedback">{errors.address1}</div>
                                            )}
                                        </div>

                                        <div className="col-12">
                                            <label className="form-label fw-bold">
                                                Address Line 2 <span className="text-muted">(Optional)</span>
                                            </label>
                                            <input 
                                                type="text" 
                                                className="form-control"
                                                name="address2"
                                                value={formData.address2}
                                                onChange={handleChange}
                                                placeholder="Landmark, Area"
                                            />
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label fw-bold">City</label>
                                            <input 
                                                type="text" 
                                                className={`form-control ${errors.city ? 'is-invalid' : ''}`}
                                                name="city"
                                                value={formData.city}
                                                onChange={handleChange}
                                                placeholder="City" 
                                                required
                                            />
                                            {errors.city && (
                                                <div className="invalid-feedback">{errors.city}</div>
                                            )}
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label fw-bold">State</label>
                                            <select 
                                                className={`form-select ${errors.state ? 'is-invalid' : ''}`}
                                                name="state"
                                                value={formData.state}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Choose...</option>
                                                <option>Uttar Pradesh</option>
                                                <option>Delhi</option>
                                                <option>Maharashtra</option>
                                                <option>Karnataka</option>
                                                <option>Tamil Nadu</option>
                                                <option>Gujarat</option>
                                                <option>Rajasthan</option>
                                                <option>West Bengal</option>
                                            </select>
                                            {errors.state && (
                                                <div className="invalid-feedback">{errors.state}</div>
                                            )}
                                        </div>

                                        <div className="col-md-4">
                                            <label className="form-label fw-bold">Pin Code</label>
                                            <input 
                                                type="text" 
                                                className={`form-control ${errors.pincode ? 'is-invalid' : ''}`}
                                                name="pincode"
                                                value={formData.pincode}
                                                onChange={handleChange}
                                                placeholder="246401" 
                                                maxLength="6" 
                                                required
                                            />
                                            {errors.pincode && (
                                                <div className="invalid-feedback">{errors.pincode}</div>
                                            )}
                                        </div>
                                    </div>

                                    <hr className="my-4" />

                                    <h5><i className="fas fa-credit-card me-2"></i>Payment Method</h5>

                                    <div className="my-3">
                                        <div className="form-check">
                                            <input 
                                                type="radio" 
                                                className="form-check-input" 
                                                name="paymentMethod" 
                                                id="cod" 
                                                value="cod"
                                                checked={formData.paymentMethod === 'cod'}
                                                onChange={handleChange}
                                                required
                                            />
                                            <label className="form-check-label" htmlFor="cod">
                                                <i className="fas fa-money-bill-alt me-2"></i>Cash on Delivery (COD)
                                            </label>
                                        </div>

                                        <div className="form-check">
                                            <input 
                                                type="radio" 
                                                className="form-check-input" 
                                                name="paymentMethod" 
                                                id="online" 
                                                disabled
                                            />
                                            <label className="form-check-label text-muted" htmlFor="online">
                                                <i className="fas fa-laptop me-2"></i>Online Payment (Coming Soon)
                                            </label>
                                        </div>
                                    </div>

                                    <hr className="my-4" />

                                    <button className="w-100 btn btn-primary btn-lg" type="submit">
                                        <i className="fas fa-check-circle me-2"></i>Place Your Order
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
