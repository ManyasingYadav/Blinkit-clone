import React from "react";
import "./footer.css";

function Footer(){
    return(
        <footer className="footer">
            <div className="foot-container">
                {/*Company section */}
                <div className="footer-section">
                    <h2 className="footer-logo">blinkit</h2>
                    <p>
                        India's last-minute delivery app.
                        Get Your groceries and daily essentials
                        delivered to your doorstep.
                    </p>
                </div>
            </div>
            {/*links */}
            <div className="footer-section">
    <h3>Useful Links</h3>
    <ul>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Careers</a></li>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Press</a></li>
        <li><a href="#">Partner with us</a></li>
    </ul>
</div>

{/* Customer Support Section */}
<div className="footer-section">
    <h3>Customer Support</h3>
    <ul>
        <li><a href="#">Contact Us</a></li>
        <li><a href="#">FAQs</a></li>
        <li><a href="#">Privacy Policy</a></li>
        <li><a href="#">Terms & Conditions</a></li>
        <li><a href="#">Refund Policy</a></li>
    </ul>
</div>

{/* Categories Section */}
<div className="footer-section">
    <h3>Categories</h3>
    <ul>
        <li><a href="#">Vegetables & Fruits</a></li>
        <li><a href="#">Dairy & Breakfast</a></li>
        <li><a href="#">Snacks & Munchies</a></li>
        <li><a href="#">Cold Drinks</a></li>
        <li><a href="#">Personal Care</a></li>
    </ul>
</div>
<div className="footer-bottom">
    <p>© 2026 Blinkit Clone. All rights reserved.</p>

    <div className="social-links">
        <a href="#">Instagram</a>
        <a href="#">Facebook</a>
        <a href="#">LinkedIn</a>
    </div>
</div>

        </footer>
    )
}
export default Footer;