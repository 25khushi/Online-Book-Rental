import React, { useState } from 'react';
import { Validator } from '../utils/validator';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        message: ''
    });
    const [errors, setErrors] = useState({});
    const [charCount, setCharCount] = useState(0);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        
        if (name === 'message') {
            setCharCount(value.length);
        }
        
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};

        if (!Validator.isValidName(formData.name)) {
            newErrors.name = 'Please enter a valid name (min 3 characters)';
        }
        if (!Validator.isValidEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        if (!Validator.isValidMobile(formData.mobile)) {
            newErrors.mobile = 'Please enter a valid 10-digit mobile number';
        }
        if (formData.message.length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            alert('Thank you! Your message has been sent successfully.');
            setFormData({ name: '', email: '', mobile: '', message: '' });
            setCharCount(0);
        }
    };

    return (
        <div className="container my-5">
            <h1 className="page-title">
                <i className="fas fa-envelope me-2"></i>Contact Us
            </h1>
            <hr className="page-divider" />

            <div className="row g-5">
                {/* Contact Form */}
                <div className="col-lg-8">
                    <div className="card shadow">
                        <div className="card-header bg-primary text-white">
                            <h5 className="mb-0">
                                <i className="fas fa-paper-plane me-2"></i>Send us a Message
                            </h5>
                        </div>
                        <div className="card-body p-4">
                            <form id="contactForm" onSubmit={handleSubmit} noValidate>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">
                                            <i className="fas fa-user me-2"></i>Your Name
                                        </label>
                                        <input 
                                            type="text" 
                                            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="John Doe" 
                                            required
                                        />
                                        {errors.name && (
                                            <div className="text-danger small mt-1">{errors.name}</div>
                                        )}
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">
                                            <i className="fas fa-envelope me-2"></i>Email Address
                                        </label>
                                        <input 
                                            type="email" 
                                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="name@example.com" 
                                            required
                                        />
                                        {errors.email && (
                                            <div className="text-danger small mt-1">{errors.email}</div>
                                        )}
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label fw-bold">
                                            <i className="fas fa-phone me-2"></i>Mobile Number
                                        </label>
                                        <input 
                                            type="tel" 
                                            className={`form-control ${errors.mobile ? 'is-invalid' : ''}`}
                                            id="mobile"
                                            name="mobile"
                                            value={formData.mobile}
                                            onChange={handleChange}
                                            placeholder="9876543210" 
                                            maxLength="10" 
                                            required
                                        />
                                        {errors.mobile && (
                                            <div className="text-danger small mt-1">{errors.mobile}</div>
                                        )}
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label fw-bold">
                                            <i className="fas fa-comment-alt me-2"></i>Your Message
                                        </label>
                                        <textarea 
                                            className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows="5" 
                                            placeholder="Write your message here..." 
                                            maxLength="500" 
                                            required
                                        ></textarea>
                                        <div className="d-flex justify-content-between">
                                            {errors.message && (
                                                <div className="text-danger small mt-1">{errors.message}</div>
                                            )}
                                            <small className="text-muted ms-auto">
                                                <span id="charCount">{charCount}</span>/500
                                            </small>
                                        </div>
                                    </div>

                                    <div className="col-12">
                                        <button type="submit" className="btn btn-primary btn-lg w-100">
                                            <i className="fas fa-paper-plane me-2"></i>Send Message
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="col-lg-4">
                    <div className="card shadow mb-4">
                        <div className="card-header bg-light">
                            <h5 className="mb-0">
                                <i className="fas fa-info-circle me-2"></i>Contact Information
                            </h5>
                        </div>
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <i className="fas fa-map-marker-alt fa-2x text-primary me-3"></i>
                                <div>
                                    <h6 className="mb-0">Address</h6>
                                    <small className="text-muted">123 Book Street, Library City, 246401</small>
                                </div>
                            </div>

                            <div className="d-flex align-items-center mb-3">
                                <i className="fas fa-phone fa-2x text-primary me-3"></i>
                                <div>
                                    <h6 className="mb-0">Phone</h6>
                                    <small className="text-muted">+91 98765 43210</small>
                                </div>
                            </div>

                            <div className="d-flex align-items-center mb-3">
                                <i className="fas fa-envelope fa-2x text-primary me-3"></i>
                                <div>
                                    <h6 className="mb-0">Email</h6>
                                    <small className="text-muted">support@bookrental.com</small>
                                </div>
                            </div>

                            <div className="d-flex align-items-center">
                                <i className="fas fa-clock fa-2x text-primary me-3"></i>
                                <div>
                                    <h6 className="mb-0">Working Hours</h6>
                                    <small className="text-muted">Mon - Sat: 9AM - 6PM</small>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="card shadow">
                        <div className="card-header bg-light">
                            <h5 className="mb-0">
                                <i className="fas fa-share-alt me-2"></i>Follow Us
                            </h5>
                        </div>
                        <div className="card-body text-center">
                            <a href="#" className="btn btn-outline-primary btn-lg m-1">
                                <i className="fab fa-facebook-f"></i>
                            </a>
                            <a href="#" className="btn btn-outline-info btn-lg m-1">
                                <i className="fab fa-twitter"></i>
                            </a>
                            <a href="#" className="btn btn-outline-danger btn-lg m-1">
                                <i className="fab fa-instagram"></i>
                            </a>
                            <a href="#" className="btn btn-outline-dark btn-lg m-1">
                                <i className="fab fa-linkedin-in"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
