import Header from '../components/Header'
import Feature from '../components/features'
import heroImage from '../assets/images/slider-4.jpg.webp';
import bannerImg from '../assets/images/slider-1.jpg.webp';
import bannerImg2 from '../assets/images/slider-2.jpg.webp';
import '../styles/pages/hotels.css';
import Slider from '../components/slider';
import sliderimg1 from '../assets/images/slider-1.jpg.webp';
import sliderimg2 from '../assets/images/slider-2.jpg.webp';
import sliderimg4 from '../assets/images/slider-4.jpg.webp';
import sliderimg5 from '../assets/images/slider-5.jpg.webp';
import sliderimg6 from '../assets/images/slider-6.jpg.webp';
import desImg4 from '../assets/images/img_4.jpg.webp';
import Footer from '../components/footer';
import { motion } from 'framer-motion';
import { fadeIn } from '../components/variants.js';
export default function Hotel() {
    const visitColorlib = () => {
        window.open("https://colorlib.com", "_blank");
    };
    return (
        <div>
            <Header bgImage={heroImage} height='80vh' />
            <div className="hero-content">
                <h1>Our Hotel</h1>
                <p>A free template by{" "}
                    <span className='span-content' onClick={visitColorlib}>ColorLib</span>{" "}Download and share!
                </p>
            </div>

            <Feature />

            {/* rooms Section */}
            <section className='container'>
                <motion.div
                    variants={fadeIn('up', 0.5)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="room">
                    <div className="room-img"><img src={bannerImg} alt="Mountain image" /></div>
                    <div className="room-content">
                        <h2>Family Room</h2>
                        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
                        <p>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
                        <button style={{ cursor: "pointer" }}
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>LEARN MORE</button>
                    </div>
                </motion.div>
                <motion.div
                    variants={fadeIn('up', 0.5)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="room">
                    <div className="room-content">
                        <h2>Presidential Room</h2>
                        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
                        <p>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
                        <button style={{ cursor: "pointer" }}
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>LEARN MORE</button>
                    </div>
                    <div className="room-img"><img src={bannerImg2} alt="Mountain image" /></div>
                </motion.div>
            </section>

            {/* Gallery Section */}
            <section>
                <motion.div
                    variants={fadeIn('up', 0.5)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="top-content-2">
                    <h2>Hotel Gallery</h2>
                    <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
                </motion.div>
                <Slider />
            </section>

            <section>
                <motion.div
                    variants={fadeIn('up', 0.5)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="moreFeatures-background">
                    <div className="moreFeatures-top-content">
                        <h2>More Hotel Features</h2>
                        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
                    </div>
                    <div className="moreFeatures-grid">
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="moreFeatures-item">
                            <img
                                src={sliderimg5}
                                alt="White houses valley"
                                style={{ cursor: "pointer" }}
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
                            <p onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>Five Reasons to Stay at Villa Resort</p>
                        </motion.div>
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="moreFeatures-item">
                            <img
                                src={sliderimg6}
                                alt="White houses valley"
                                style={{ cursor: "pointer" }}
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            />
                            <p onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>Five Reasons to Stay at Villa Resort</p>
                        </motion.div>
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="moreFeatures-item">
                            <img
                                src={desImg4}
                                alt="White houses valley"
                                style={{ cursor: "pointer" }}
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            />
                            <p onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>Five Reasons to Stay at Villa Resort</p>
                        </motion.div>
                    </div>
                </motion.div>
            </section>
            <Footer />
        </div>
    )
}