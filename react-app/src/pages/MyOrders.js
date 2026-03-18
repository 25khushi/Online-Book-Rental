import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiGet } from "../utils/api";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    apiGet("/api/orders")
      .then((data) => setOrders(data.orders || []))
      .catch(() => setOrders([]));
  }, []);

  return (
    <div className="container my-5">
      <div className="py-3 text-center">
        <h1 className="page-title">
          <i className="fas fa-receipt me-2"></i>My Orders
        </h1>
        <hr className="page-divider" />
      </div>

      {orders.length === 0 ? (
        <div className="card shadow p-4 text-center">
          <h5 className="mb-2">No orders yet</h5>
          <p className="text-muted mb-4">Confirm a rental from My Rentals to see it here.</p>
          <Link to="/my-rentals" className="btn btn-primary">
            <i className="fas fa-shopping-bag me-2"></i>Go to My Rentals
          </Link>
        </div>
      ) : (
        <div className="row g-3">
          {orders.map((o) => (
            <div key={o.id} className="col-12">
              <div className="card shadow p-3 order-card">
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
                  <div>
                    <div className="d-flex align-items-center gap-2 flex-wrap">
                      <div className="fw-bold">Order #{o.id}</div>
                      <span className="badge order-status-badge">
                        <i className="fas fa-clock me-1"></i>Processing
                      </span>
                    </div>
                    <div className="text-muted small mt-1">
                      <i className="far fa-calendar-alt me-2"></i>
                      {new Date(o.createdAt).toLocaleString()}
                      <span className="mx-2">•</span>
                      <i className="far fa-credit-card me-2"></i>
                      {o.paymentMethod.toUpperCase()}
                    </div>
                  </div>

                  <div className="text-end">
                    <div className="text-muted small">Grand total</div>
                    <div className="fw-bold order-total">₹{o.totals.grandTotal}</div>
                  </div>
                </div>

                <hr className="my-3" />

                <div className="row g-3">
                  <div className="col-lg-6">
                    <div className="small">
                      <div className="fw-bold mb-2">
                        <i className="fas fa-map-marker-alt me-2"></i>Delivery details
                      </div>
                      <div className="text-muted">
                        {o.customer.fullName} • {o.customer.mobile}
                      </div>
                      <div className="text-muted">
                        {o.customer.address1}
                        {o.customer.address2 ? `, ${o.customer.address2}` : ""}, {o.customer.city},{" "}
                        {o.customer.state} - {o.customer.pincode}
                      </div>
                    </div>

                    <div className="order-bill mt-3">
                      <div className="d-flex justify-content-between small mb-1">
                        <span className="text-muted">Rent total</span>
                        <strong>₹{o.totals.totalRent}</strong>
                      </div>
                      <div className="d-flex justify-content-between small order-bill-total">
                        <span>Grand total</span>
                        <strong>₹{o.totals.grandTotal}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-6">
                    <div className="small fw-bold mb-2">
                      <i className="fas fa-book me-2"></i>Items ({o.items.length})
                    </div>
                    <div className="order-items">
                      {o.items.map((x) => (
                        <div key={x.id} className="order-item-row">
                          <img className="order-item-thumb" src={x.image} alt={x.title} />
                          <div className="order-item-main">
                            <div className="fw-bold">{x.title}</div>
                            <div className="text-muted small">
                              {x.days} days • ₹{x.pricePerDay}/day
                            </div>
                          </div>
                          <div className="order-item-price text-muted">₹{x.total}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;

