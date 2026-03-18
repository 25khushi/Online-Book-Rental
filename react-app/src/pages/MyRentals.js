import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { clearCart, getCart, removeFromCart, updateCartItemDays } from "../utils/cart";

const MyRentals = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(getCart());
  }, []);

  const totals = useMemo(() => {
    const totalRent = items.reduce((sum, x) => sum + (x.price || 0) * (x.days || 0), 0);
    return { totalRent, grandTotal: totalRent };
  }, [items]);

  const handleRemove = (id) => {
    setItems(removeFromCart(id));
  };

  const handleProceedCheckout = () => {
    localStorage.removeItem("checkoutBook");
    localStorage.setItem("rentalCart", "1");
    navigate("/rental");
  };

  const handleClear = () => {
    setItems(clearCart());
  };

  const changeDays = (item, delta) => {
    const min = item.minDays || 1;
    const next = Math.max(min, (item.days || min) + delta);
    setItems(updateCartItemDays(item.id, next));
  };

  return (
    <div className="container my-5">
      <div className="py-3 text-center">
        <h1 className="page-title">
          <i className="fas fa-book-reader me-2"></i>My Rentals
        </h1>
        <hr className="page-divider" />
      </div>

      {items.length === 0 ? (
        <div className="card shadow p-4 text-center">
          <h5 className="mb-2">Your rentals cart is empty</h5>
          <p className="text-muted mb-4">Browse books and click Rent to add them here.</p>
          <Link to="/" className="btn btn-primary">
            <i className="fas fa-search me-2"></i>Browse Books
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card shadow p-3">
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
                <h5 className="mb-0">
                  <i className="fas fa-shopping-bag me-2"></i>Cart Items
                </h5>
                <button className="btn btn-outline-secondary btn-sm" onClick={handleClear}>
                  <i className="fas fa-trash me-2"></i>Clear cart
                </button>
              </div>
              <hr className="my-2" />

              <div className="cart-list">
                {items.map((x) => {
                  const rent = (x.price || 0) * (x.days || 0);
                  const itemTotal = rent;
                  return (
                    <div key={x.id} className="cart-row">
                      <div className="rental-thumb-wrap">
                        <img className="rental-thumb" src={x.image} alt={x.title} />
                      </div>

                      <div className="cart-main">
                        <div className="d-flex justify-content-between align-items-start gap-2">
                          <div>
                            <div className="cart-title">{x.title}</div>
                            <div className="text-muted small">By {x.author}</div>
                          </div>
                          <button className="btn btn-link cart-remove" onClick={() => handleRemove(x.id)}>
                            Remove
                          </button>
                        </div>

                        <div className="cart-meta">
                          <span className="badge bg-primary">₹{x.price}/day</span>
                          <span className="badge bg-secondary">Min {x.minDays} days</span>
                        </div>

                        <div className="cart-bottom">
                          <div className="days-stepper days-stepper--compact">
                            <div className="days-stepper-label fw-bold">Days</div>
                            <div className="days-stepper-control" role="group" aria-label={`Days for ${x.title}`}>
                              <button
                                type="button"
                                className="days-stepper-btn"
                                onClick={() => changeDays(x, -1)}
                                aria-label="Decrease days"
                              >
                                <i className="fas fa-minus"></i>
                              </button>
                              <div className="days-stepper-value" aria-live="polite">
                                {x.days}
                              </div>
                              <button
                                type="button"
                                className="days-stepper-btn"
                                onClick={() => changeDays(x, 1)}
                                aria-label="Increase days"
                              >
                                <i className="fas fa-plus"></i>
                              </button>
                            </div>
                          </div>

                          <div className="cart-prices">
                            <div className="cart-price-line">
                              <span className="text-muted">Rent</span>
                              <strong>₹{rent}</strong>
                            </div>
                            <div className="cart-price-line cart-price-line--total">
                              <span>Total</span>
                              <strong>₹{itemTotal}</strong>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card shadow sticky-top" style={{ top: "90px" }}>
              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">
                  <i className="fas fa-receipt me-2"></i>Summary
                </h5>
              </div>
              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <span>Items</span>
                  <strong>{items.length}</strong>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Total rent</span>
                  <strong>₹{totals.totalRent}</strong>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-3">
                  <span className="fw-bold">Grand total</span>
                  <span className="fw-bold" style={{ color: "var(--primary)" }}>
                    ₹{totals.grandTotal}
                  </span>
                </div>

                <button className="w-100 btn btn-primary" onClick={handleProceedCheckout}>
                  <i className="fas fa-credit-card me-2"></i>Proceed to Rental
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyRentals;

