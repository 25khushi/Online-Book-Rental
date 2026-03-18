import React, { useMemo, useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { clearCart, getCart } from '../utils/cart';
import { apiPost } from '../utils/api';

const Checkout = () => {
    const navigate = useNavigate();
    const [items, setItems] = useState([]);
    const didInitRef = useRef(false);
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
        if (didInitRef.current) return;
        didInitRef.current = true;

        const storedSingle = localStorage.getItem('checkoutBook');
        const fromCart = localStorage.getItem('rentalCart') === '1';

        if (storedSingle) {
            setItems([JSON.parse(storedSingle)]);
            localStorage.removeItem('checkoutBook');
            localStorage.removeItem('rentalCart');
            return;
        }

        if (fromCart) {
            const cart = getCart();
            if (cart.length === 0) {
                navigate('/my-rentals');
                return;
            }
            setItems(cart);
            localStorage.removeItem('rentalCart');
            return;
        }

        navigate('/');
    }, [navigate]);

    const summary = useMemo(() => {
        const itemSummaries = items.map((x) => {
            const days = x.days || x.minDays || 1;
            const rent = (x.price || 0) * days;
            const total = rent;
            return { ...x, days, rent, total };
        });
        const totalRent = itemSummaries.reduce((sum, x) => sum + x.rent, 0);
        const grandTotal = totalRent;
        return { itemSummaries, totalRent, grandTotal };
    }, [items]);

    if (items.length === 0) return null;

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
            const payload = {
                paymentMethod: formData.paymentMethod,
                customer: {
                    fullName: formData.fullName,
                    mobile: formData.mobile,
                    address1: formData.address1,
                    address2: formData.address2,
                    city: formData.city,
                    state: formData.state,
                    pincode: formData.pincode,
                },
                items: summary.itemSummaries.map((x) => ({
                    id: x.id,
                    title: x.title,
                    author: x.author,
                    days: x.days,
                    pricePerDay: x.price,
                    rent: x.rent,
                    total: x.total,
                    image: x.image,
                })),
                totals: {
                    totalRent: summary.totalRent,
                    grandTotal: summary.grandTotal,
                }
            };

            apiPost("/api/orders", payload)
                .then(() => {
                    clearCart();
                    alert('Rental confirmed successfully!');
                    navigate('/my-orders');
                })
                .catch((e) => {
                    alert(e?.message || "Failed to save order to database. Is the server running?");
                });
        }
    };

    return (
        <div className="checkout-page">
            <div className="container my-5">
                <div className="py-4 text-center">
                    <h1 className="page-title">
                        <i className="fas fa-clipboard-list me-2"></i>Rental Details
                    </h1>
                            <div className="text-muted">Step 2: Enter your details</div>
                    <hr className="page-divider" />
                </div>

                <div className="row g-5">
                    <div className="col-md-5 col-lg-4 order-md-last">
                        <div className="card shadow sticky-top" style={{ top: '90px' }}>
                            <div className="card-header bg-primary text-white">
                                <h5 className="mb-0">
                                    <i className="fas fa-receipt me-2"></i>Bill Summary
                                </h5>
                            </div>

                            <div className="card-body">
                                <div className="checkout-items">
                                    {summary.itemSummaries.map((x) => (
                                        <div key={x.id} className="checkout-item">
                                            <div className="checkout-item-left">
                                                <img
                                                    src={x.image}
                                                    className="rounded checkout-book-thumb"
                                                    alt={x.title}
                                                />
                                            </div>
                                            <div className="checkout-item-right">
                                                <div className="fw-bold small">{x.title}</div>
                                                <div className="text-muted small">{x.days} days • ₹{x.price}/day</div>
                                                <div className="d-flex justify-content-between small mt-1">
                                                    <span className="text-muted">Rent total</span>
                                                    <span className="fw-bold">₹{x.total}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <hr />

                                <div className="mb-2 d-flex justify-content-between">
                                    <span className="text-muted">Total rent</span>
                                    <strong>₹{summary.totalRent}</strong>
                                </div>
                                <hr />
                                <div className="d-flex justify-content-between">
                                    <span className="fw-bold">Grand total</span>
                                    <span className="fw-bold" style={{ color: 'var(--primary)' }}>
                                        ₹{summary.grandTotal}
                                    </span>
                                </div>
                            </div>

                            <div className="card-footer">
                                <div className="small text-muted text-center">
                                    Final amount is total rent for selected days.
                                </div>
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
                                        <i className="fas fa-check-circle me-2"></i>Confirm Rental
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
