import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Categories from './pages/Categories';
import BookDetail from './pages/BookDetail';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Search from './pages/Search';
import ThankYou from './pages/ThankYou';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import TermsAndConditions from './pages/TermsAndConditions';
import MyRentals from './pages/MyRentals';
import MyOrders from './pages/MyOrders';
import RequireAuth from './components/RequireAuth';
import SocialLogin from './pages/SocialLogin';
import './styles/Style.css';

function App() {
    return (
        <Router>
            <div className="App">
                <Header />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/categories" element={<Categories />} />
                        <Route path="/book/:id" element={<BookDetail />} />
                        <Route
                            path="/rental"
                            element={
                                <RequireAuth>
                                    <Checkout />
                                </RequireAuth>
                            }
                        />
                        <Route path="/my-rentals" element={<MyRentals />} />
                        <Route path="/my-orders" element={<MyOrders />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/login/:provider" element={<SocialLogin />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/search" element={<Search />} />
                        <Route path="/thankyou" element={<ThankYou />} />
                        <Route path="/about" element={<AboutUs />} />
                        <Route path="/contact" element={<ContactUs />} />
                        <Route path="/terms" element={<TermsAndConditions />} />
                    </Routes>
                </main>
                <Footer />
                <ScrollToTop />
            </div>
        </Router>
    );
}

export default App;
