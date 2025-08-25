import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { motion } from 'framer-motion';
import { fadeIn } from '../components/variants.js';
import {
    faFacebook,
    faInstagram,
    faTwitter,
    faLinkedin,
    faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import "../styles/components/footer.css";

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <motion.footer
            variants={fadeIn('up', 0.5)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="footer-background">
            <div className="footer-content">
                <motion.div
                    variants={fadeIn('up', 0.5)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="footer-item">
                    <h3>Quick Link</h3>
                    <Link to="/" onClick={scrollToTop}>About Us</Link>
                    <Link to="/" onClick={scrollToTop}>Terms & Conditions</Link>
                    <Link to="/" onClick={scrollToTop}>Privacy Policy</Link>
                    <Link to="/" onClick={scrollToTop}>Help</Link>
                    <Link to="/" onClick={scrollToTop}>Rooms</Link>

                </motion.div>
                <motion.div
                    variants={fadeIn('up', 0.5)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="footer-item">
                    <h3>Support</h3>
                    <Link to="/" onClick={scrollToTop}>Our Location</Link>
                    <Link to="/" onClick={scrollToTop}>The Hosts</Link>
                    <Link to="/" onClick={scrollToTop}>About</Link>
                    <Link to="/" onClick={scrollToTop}>Contact</Link>
                    <Link to="/" onClick={scrollToTop}>Restaurant</Link>

                </motion.div>
                <motion.div
                    variants={fadeIn('up', 0.5)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="footer-item">
                    <h3>Contact Info</h3>
                    <h5>Address:</h5>
                    <p>98 West 21th Street, Suite 721 New York NY 10016</p>
                    <h5>Phone:</h5>
                    <p>(+1) 435 3533</p>
                    <h5>Email:</h5>
                    <p>Info@yourdomain.com</p>
                </motion.div>
                <motion.div
                    variants={fadeIn('up', 0.5)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="footer-item subscribe">
                    <h3>Subscribe</h3>
                    <h5>Sign up for our newsletter</h5>
                    <div className="subscribe-box">
                        <input type="email" placeholder="Your Email...." />
                        <button className="send-btn">
                            <FontAwesomeIcon icon={faPaperPlane} />
                        </button>
                    </div>
                </motion.div>
            </div>
            <motion.div
                variants={fadeIn('up', 0.5)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                className="bottom">
                <p>
                    Copyright © 2025 All rights reserved | This template is made with 🩶
                    by Colorlib
                </p>
                <div className="icons">
                    <Link to="/" onClick={scrollToTop}>
                        <FontAwesomeIcon icon={faFacebook} />
                    </Link>
                    <Link to="/" onClick={scrollToTop}>
                        <FontAwesomeIcon icon={faInstagram} />
                    </Link>
                    <Link to="/" onClick={scrollToTop}>
                        <FontAwesomeIcon icon={faTwitter} />
                    </Link>
                    <Link to="/" onClick={scrollToTop}>
                        <FontAwesomeIcon icon={faLinkedin} />
                    </Link>
                    <Link to="/" onClick={scrollToTop}>
                        <FontAwesomeIcon icon={faYoutube} />
                    </Link>

                </div>
            </motion.div>
        </motion.footer>
    );
}
