import Header from '../components/Header';
import heroImage from '../assets/images/img_5.jpg.webp';
import sliderimg5 from '../assets/images/slider-5.jpg.webp';
import sliderimg6 from '../assets/images/slider-6.jpg.webp';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import '../styles/pages/news.css';
import { useState } from "react";
import Footer from '../components/footer';
import { motion } from 'framer-motion';
import { fadeIn } from '../components/variants.js';
export default function News() {
    const visitColorlib = () => {
        window.open("https://colorlib.com", "_blank");
    };


    const [active, setActive] = useState(1); // default active = 1
    const [visited, setVisited] = useState([1]); // keeps track of all clicked

    const handleClick = (num) => {
        setActive(num);
        if (!visited.includes(num)) {
            setVisited([...visited, num]); // add border forever
        }
        // scroll on every click
        window.scrollTo({ top: 0, behavior: "smooth" });
    };
    return (
        <div>
            <Header bgImage={heroImage} height='80vh' />
            <div className="hero-content">
                <h1>Blogs</h1>
                <p>A free template by{" "}
                    <span className='span-content' onClick={visitColorlib}>ColorLib</span>{" "}Download and share!
                </p>
            </div>

            <section className='bg'>
                <div>
                    <div className="news-grid">
                        <div className="news-left-grid">
                            <motion.div
                                variants={fadeIn('up', 0.5)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.1 }}
                                className="news-item">
                                <img
                                    src={sliderimg5}
                                    alt="White houses valley"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
                                <p className='gray-text'>February 26, 2018</p>
                                <p className='para-hover' onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>Free Template by Colorlib</p>
                            </motion.div>
                            <motion.div
                                variants={fadeIn('up', 0.5)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.1 }}
                                className="news-item">
                                <img
                                    src={sliderimg6}
                                    alt="White houses valley"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                                />

                                <p className='gray-text'>February 26, 2018</p>
                                <p className='para-hover' onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>Free Template by Colorlib</p>
                            </motion.div>
                            <motion.div
                                variants={fadeIn('up', 0.5)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.1 }}
                                className="news-item">
                                <img
                                    src={sliderimg5}
                                    alt="White houses valley"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                                />
                                <p className='gray-text'>February 26, 2018</p>
                                <p className='para-hover' onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>Free Template by Colorlib</p>
                            </motion.div>
                            <motion.div
                                variants={fadeIn('up', 0.5)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.1 }}
                                className="news-item">
                                <img
                                    src={sliderimg6}
                                    alt="White houses valley"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />

                                <p className='gray-text'>February 26, 2018</p>
                                <p className='para-hover' onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>Free Template by Colorlib</p>
                            </motion.div>
                            <motion.div
                                variants={fadeIn('up', 0.5)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.1 }}
                                className="news-item">
                                <img
                                    src={sliderimg5}
                                    alt="White houses valley"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />

                                <p className='gray-text'> February 26, 2018</p>
                                <p className='para-hover' onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>Free Template by Colorlib</p>
                            </motion.div>
                            <motion.div
                                variants={fadeIn('up', 0.5)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.1 }}
                                className="news-item">
                                <img
                                    src={sliderimg6}
                                    alt="White houses valley"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />

                                <p className='gray-text'>February 26, 2018</p>
                                <p className='para-hover' onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>Free Template by Colorlib</p>
                            </motion.div>
                        </div>

                        <div className="news-right">
                            <motion.div
                                variants={fadeIn('up', 0.5)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.1 }}
                                className="search">
                                <input type="search" placeholder="Search..." />
                                <FontAwesomeIcon icon={faSearch} className="search-icon" />
                            </motion.div>
                            <motion.div
                                variants={fadeIn('up', 0.5)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.1 }}
                                className="post">
                                <h4>Popular Post</h4>
                                <div className="post-content" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>
                                    <div className="post-img">
                                        <img src={sliderimg5} alt="White houses valley" />
                                    </div>
                                    <div className="post-content-1">
                                        <p className='gray-text-2'>February 26, 2018</p>
                                        <p>Free Template by Colorlib</p>
                                    </div>
                                </div>
                                <div className="post-content" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>
                                    <div className="post-img">
                                        <img src={sliderimg6} alt="White houses valley" />
                                    </div>
                                    <div className="post-content-1">
                                        <p className='gray-text-2'> February 26, 2018</p>
                                        <p>Free Template by Colorlib</p>
                                    </div>
                                </div>
                                <div className="post-content" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>
                                    <div className="post-img">
                                        <img src={sliderimg5} alt="White houses valley" />
                                    </div>
                                    <div className="post-content-1">
                                        <p className='gray-text-2'>February 26, 2018</p>
                                        <p>Free Template by Colorlib</p>
                                    </div>
                                </div>
                                <div className="post-content" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>
                                    <div className="post-img">
                                        <img src={sliderimg6} alt="White houses valley" />
                                    </div>
                                    <div className="post-content-1">
                                        <p className='gray-text-2'>February 26, 2018</p>
                                        <p>Free Template by Colorlib</p>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                variants={fadeIn('up', 0.5)}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.1 }}
                                className="categories">
                                <h4>Categories</h4>
                                <div className="categories-content">
                                    <p onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>Events <span className='categories-num'>(12)</span></p>
                                    <p onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>Resto Bar <span className='categories-num'>(4)</span></p>
                                    <p onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>Celebration <span className='categories-num'>(23)</span></p>
                                    <p onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>Promos <span className='categories-num'>(8)</span></p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="number-container">
                {[1, 2, 3].map((num) => (
                    <div
                        key={num}
                        className={`circle 
            ${active === num ? "active" : ""} 
            ${visited.includes(num) ? "visited" : ""}`}
                        onClick={() => handleClick(num)}
                        style={{ cursor: "pointer" }}
                    >
                        {num}
                    </div>
                ))}
            </div>

            <Footer />
        </div>
    )
}