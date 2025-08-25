import { Link } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import Header from '../components/Header';
import Footer from '../components/footer';
import '../styles/pages/home.css';
import bannerImg from '../assets/images/banner_img.jpg';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faVideo } from "@fortawesome/free-solid-svg-icons";
import Modal from '../components/modal';
import Slider from '../components/slider';
import sliderimg1 from '../assets/images/slider-1.jpg.webp';
import sliderimg2 from '../assets/images/slider-2.jpg.webp';
import sliderimg3 from '../assets/images/slider-3.jpg.webp';
import sliderimg4 from '../assets/images/slider-4.jpg.webp';
import sliderimg5 from '../assets/images/slider-5.jpg.webp';
import sliderimg6 from '../assets/images/slider-6.jpg.webp';
import personImg1 from '../assets/images/person_1.jpg.webp';
import personImg2 from '../assets/images/person_2.jpg.webp';
import personImg3 from '../assets/images/person_3.jpg.webp';
import desImg4 from '../assets/images/img_4.jpg.webp';
import desImg5 from '../assets/images/img_5.jpg.webp';
import heroImage from '../assets/images/slider-1.jpg.webp';
import Features from '../components/features';
import { motion } from 'framer-motion';
import { fadeIn } from '../components/variants.js';
export default function Home() {
    const [modal, setModal] = useState(false);
    const toggleModal = () => setModal(!modal);

    const visitColorlib = () => {
        window.open("https://colorlib.com", "_blank");
    };

    return (
        <div>
            <Header bgImage={heroImage} height='100vh' />
            <motion.div
                variants={fadeIn('up', 0.2)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.7 }}
                className="hero-content"
            >
                <h1>Travel & Tours</h1>
                <p>A free template by Colorlib. Download and share!</p>
                <div>
                    <button onClick={visitColorlib}>VISIT COLORLIB</button>
                </div>
            </motion.div>   {/* ✅ fixed closing tag */}

            <section className='container'>
                <motion.div
                    variants={fadeIn('up', 0.5)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="banner">
                    <div className="banner-img"><img src={bannerImg} alt="Mountain image" /></div>
                    <div className="banner-content">
                        <h2>Welcome To Our Website</h2>
                        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
                        <p>Far far away, behind the word mountains...</p>

                        <span className="video-wrapper" onClick={toggleModal}>
                            <FontAwesomeIcon icon={faVideo} className="video-icon" />
                            <span className="video-text">WATCH THE VIDEO</span>
                        </span>
                    </div>
                </motion.div>
            </section>
            <Modal modal={modal} toggleModal={toggleModal} />

            {/* features Section */}
            <motion.div
                variants={fadeIn('up', 0.5)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                className="top-content">
                <h2>Experience Once In Your Life Time</h2>
                <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
            </motion.div>
            <Features />

            {/* slider Section */}
            <motion.div
                variants={fadeIn('up', 0.5)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                className="top-content-2">
                <h2>International Tour Management.</h2>
                <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
            </motion.div>
            <Slider />
            {/* Blog Section */}
            <section>
                <motion.div
                    variants={fadeIn('up', 0.5)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="blog-background">
                    <motion.div
                        variants={fadeIn('up', 0.5)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.1 }}
                        className="blog-top-content">
                        <h2>Recent Blog Post</h2>
                        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
                    </motion.div>
                    <div className="blog-grid">
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="blog-item">
                            <img
                                src={sliderimg1}
                                alt="White houses valley"
                                style={{ cursor: "pointer" }}
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            />

                            <p>February 26, 2018</p>
                            <h3>45 Best Places To Unwind</h3>
                            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        </motion.div>
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="blog-item">
                            <img
                                src={sliderimg2}
                                alt="White houses valley"
                                style={{ cursor: "pointer" }}
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            />

                            <p>February 26, 2018</p>
                            <h3>45 Best Places To Unwind</h3>
                            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        </motion.div>
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="blog-item">
                            <img
                                src={sliderimg4}
                                alt="White houses valley"
                                style={{ cursor: "pointer" }}
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            />

                            <p>February 26, 2018</p>
                            <h3>45 Best Places To Unwind</h3>
                            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        </motion.div>
                    </div>
                </motion.div>
            </section>

            {/* Customers Section */}
            <section>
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

            {/* Destination Section */}
            <section>
                <motion.div
                    variants={fadeIn('up', 0.5)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="destination">
                    <h2>Top Destination</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. In dolor, iusto doloremque quo odio repudiandae sunt eveniet? Enim facilis laborum voluptate id porro, culpa maiores quis, blanditiis laboriosam alias. Sed.</p>
                    <div className="destination-grid">
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="destination-item">
                            <img
                                src={sliderimg6}
                                alt="White houses valley"
                                style={{ cursor: "pointer" }}
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            />
                            <h3>Food & Wines</h3>
                            <div class="stars">★★★★☆<span className="reviews">3,239 reviews</span></div>
                        </motion.div>
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="destination-item">
                            <img
                                src={sliderimg5}
                                alt="White houses valley"
                                style={{ cursor: "pointer" }}
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            />
                            <h3>Resort & Spa</h3>
                            <div class="stars">★★★★☆<span className="reviews">4,921 reviews</span></div>
                        </motion.div>
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="destination-item">
                            <img
                                src={desImg4}
                                alt="White houses valley"
                                style={{ cursor: "pointer" }}
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            />
                            <h3>Hotel Rooms</h3>
                            <div class="stars">★★★★★<span className="reviews">2,112 reviews</span></div>
                        </motion.div>
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="destination-item">
                            <img
                                src={desImg5}
                                alt="White houses valley"
                                style={{ cursor: "pointer" }}
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            />
                            <h3>Mountain Climbing</h3>
                            <div class="stars">★★★★★<span className="reviews">6,421 reviews</span></div>
                        </motion.div>
                    </div>
                </motion.div>
            </section>

            <Footer />
        </div>

    )
}
