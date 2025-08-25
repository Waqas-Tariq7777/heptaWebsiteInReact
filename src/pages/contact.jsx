import Header from '../components/Header';
import heroImage from '../assets/images/slider-3.jpg.webp';
import '../styles/pages/contact.css';
import personImg1 from '../assets/images/person_1.jpg.webp';
import personImg2 from '../assets/images/person_2.jpg.webp';
import personImg3 from '../assets/images/person_3.jpg.webp';
import Footer from '../components/footer';
import { motion } from 'framer-motion';
import { fadeIn } from '../components/variants.js';
export default function Contact() {
    const visitColorlib = () => {
        window.open("https://colorlib.com", "_blank");
    };
    return (
        <div>
            <Header bgImage={heroImage} height='80vh' />
            <div className="hero-content">
                <h1>Contact</h1>
                <p>A free template by{" "}
                    <span className='span-content' onClick={visitColorlib}>ColorLib</span>{" "}Download and share!
                </p>
            </div>

            <section className='form-section'>
                <div className="contact">
                    <motion.div
                        variants={fadeIn('up', 0.5)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.1 }}
                        className="form">
                        <div className="row">
                            <div>
                                <label htmlFor="Name">Name</label>
                                <input type="text" />
                            </div>
                            <div>
                                <label htmlFor="Phone">Phone</label>
                                <input type="number" />
                            </div>
                        </div>
                        <label htmlFor="Email">Email</label>
                        <input type="email" />
                        <label htmlFor="Message">Write Message</label>
                        <textarea name="message"></textarea>
                        <button type='submit'>Send Message</button>
                    </motion.div>
                    <motion.div
                        variants={fadeIn('up', 0.5)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.1 }}
                        className="details">
                        <h5>Address:</h5>
                        <p>98 West 21th Street, Suite 721 New York NY 10016</p>
                        <h5>Phone:</h5>
                        <p>(+1) 435 3533</p>
                        <h5>Email:</h5>
                        <p>info@yourdomain.com</p>
                    </motion.div>
                </div>
            </section>


            {/* Customers Section */}
            <section className='contact-customer'>
                <div className="customer-background">
                    <motion.div
                        variants={fadeIn('up', 0.5)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.1 }}
                        className="customer">
                        <h2>Happy Customers</h2>
                    </motion.div>
                    <div className="customers-grid">
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="customers-item">
                            <img src={personImg1} alt="person" />
                            <p>“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”</p>
                            <p className="c-name">— Clare Gupta</p>
                        </motion.div>
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="customers-item">
                            <img src={personImg2} alt="person" />
                            <p>“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.rdquo;</p>
                            <p className="c-name">— Rogie Slater</p>
                        </motion.div>
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="customers-item">
                            <img src={personImg3} alt="person" />
                            <p>“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”</p>
                            <p className="c-name">— John Doe</p>
                        </motion.div>
                    </div>
                </div>
                </section>
                <Footer />
        </div>
    )
}