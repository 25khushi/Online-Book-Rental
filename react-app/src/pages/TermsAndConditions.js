import React from 'react';
import { Link } from 'react-router-dom';

const TermsAndConditions = () => {
    return (
        <div className="container my-5">
            <h1 className="page-title">
                <i className="fas fa-file-contract me-2"></i>Terms And Conditions
            </h1>
            <hr className="page-divider" />

            <div className="row justify-content-center">
                <div className="col-lg-8">
                    {/* Introduction */}
                    <div className="card shadow mb-4">
                        <div className="card-header bg-primary text-white">
                            <h5 className="mb-0">
                                <i className="fas fa-info-circle me-2"></i>Introduction
                            </h5>
                        </div>
                        <div className="card-body">
                            <p>Welcome to Book Rental! By using our services, you agree to comply with the following terms and conditions. Please read them carefully before renting any books.</p>
                        </div>
                    </div>

                    {/* Rental Terms */}
                    <div className="card shadow mb-4">
                        <div className="card-header bg-light">
                            <h5 className="mb-0">
                                <i className="fas fa-book me-2 text-primary"></i>Rental Terms
                            </h5>
                        </div>
                        <div className="card-body">
                            <ul className="list-group list-group-flush">
                                <li className="list-group-item">
                                    <i className="fas fa-check-circle text-success me-2"></i>
                                    Minimum rental period varies by book (shown on book details page)
                                </li>
                                <li className="list-group-item">
                                    <i className="fas fa-check-circle text-success me-2"></i>
                                    Rental price is charged per day
                                </li>
                                <li className="list-group-item">
                                    <i className="fas fa-check-circle text-success me-2"></i>
                                    Security deposit is required and refundable upon book return
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Damaged Books */}
                    <div className="card shadow mb-4">
                        <div className="card-header bg-warning">
                            <h5 className="mb-0">
                                <i className="fas fa-exclamation-triangle me-2"></i>If Book is Returned Damaged
                            </h5>
                        </div>
                        <div className="card-body">
                            <p>The damage cost will be evaluated and will be deducted from your security deposit.</p>
                            <div className="alert alert-warning mb-0">
                                <i className="fas fa-info-circle me-2"></i>
                                If the damage exceeds the security deposit amount, the additional cost will be collected from the renter.
                            </div>
                        </div>
                    </div>

                    {/* Late Returns */}
                    <div className="card shadow mb-4">
                        <div className="card-header bg-danger text-white">
                            <h5 className="mb-0">
                                <i className="fas fa-clock me-2"></i>If Book is Returned Late
                            </h5>
                        </div>
                        <div className="card-body">
                            <p>Late fees will be charged based on the daily rental rate.</p>
                            <ul>
                                <li>Late fee = Rent per day × Number of late days</li>
                                <li>Late fees will be deducted from the security deposit</li>
                                <li>Please return books on time to avoid additional charges</li>
                            </ul>
                        </div>
                    </div>

                    {/* Delivery & Return */}
                    <div className="card shadow mb-4">
                        <div className="card-header bg-info text-white">
                            <h5 className="mb-0">
                                <i className="fas fa-shipping-fast me-2"></i>Delivery & Return
                            </h5>
                        </div>
                        <div className="card-body">
                            <ul>
                                <li><strong>ID Verification:</strong> Aadhar card (original + photocopy) required at delivery</li>
                                <li><strong>Delivery Time:</strong> 2-5 business days depending on location</li>
                                <li><strong>Return Process:</strong> Schedule a pickup through our website or app</li>
                            </ul>
                        </div>
                    </div>

                    {/* Contact */}
                    <div className="card shadow">
                        <div className="card-body text-center">
                            <h5>Have Questions?</h5>
                            <p className="text-muted">Feel free to contact us for any clarifications.</p>
                            <Link to="/contact" className="btn btn-primary">
                                <i className="fas fa-envelope me-2"></i>Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsAndConditions;
