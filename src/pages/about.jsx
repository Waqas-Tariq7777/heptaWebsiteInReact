import Header from '../components/Header';
import heroImage from '../assets/images/slider-2.jpg.webp';
import '../styles/pages/about.css';
import bannerImg from '../assets/images/slider-1.jpg.webp';
import { Link } from "react-router-dom";
import Slider from '../components/slider';
import personImg1 from '../assets/images/person_1.jpg.webp';
import personImg2 from '../assets/images/person_2.jpg.webp';
import personImg3 from '../assets/images/person_3.jpg.webp';
import Footer from '../components/footer';
import { motion } from 'framer-motion';
import { fadeIn } from '../components/variants.js';
export default function About() {
  const visitColorlib = () => {
    window.open("https://colorlib.com", "_blank");
  };
  return (
    <div>
      <Header bgImage={heroImage} height='80vh' />
      <div className="hero-content">
        <h1>About Us</h1>
        <p>A free template by{" "}
          <span className='span-content' onClick={visitColorlib}>ColorLib</span>{" "}Download and share!
        </p>
      </div>

      {/* banner Section */}
      <section className='container'>
        <motion.div
          variants={fadeIn('up', 0.5)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="about-banner">
          <div className="about-banner-img"><img src={bannerImg} alt="Mountain image" /></div>
          <div className="about-banner-content">
            <h2>Welcome Travel & Tours</h2>
            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
            <p>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
            <button style={{ cursor: "pointer" }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>LEARN MORE</button>
          </div>
        </motion.div>
      </section>

      {/* slider Section */}
      <motion.div
        variants={fadeIn('up', 0.5)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="top-content-2">
        <h2>Home Gallery</h2>
        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
      </motion.div>
      <Slider />


      {/* Team Section */}
      <section>
        <div className="Team">
          <motion.div
            variants={fadeIn('up', 0.5)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="Team-top-content">
            <h2>Team</h2>
            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
          </motion.div>
          <div className="team-grid">
            <motion.div
              variants={fadeIn('up', 0.5)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              className="team-item">
              <img
                src={personImg1}
                alt="Person"
                style={{ cursor: "pointer" }}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              />
              <p>CEO, Co-Founder</p>
              <h4>Vince Richardson</h4>
            </motion.div>
            <motion.div
              variants={fadeIn('up', 0.5)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              className="team-item">
              <img
                src={personImg2}
                alt="Person"
                style={{ cursor: "pointer" }}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              />
              <p>CTO, Co-Founder</p>
              <h4>Vince Richardson</h4>
            </motion.div>
            <motion.div
              variants={fadeIn('up', 0.5)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              className="team-item">
              <img
                src={personImg3}
                alt="Person"
                style={{ cursor: "pointer" }}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              />
              <p>Marketer, Co-Founder</p>
              <h4>Vince Richardson</h4>
            </motion.div>
            <motion.div
              variants={fadeIn('up', 0.5)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              className="team-item">
              <img
                src={personImg1}
                alt="Person"
                style={{ cursor: "pointer" }}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              />
              <p>CEO, Co-Founder</p>
              <h4>Vince Richardson</h4>
            </motion.div>
            <motion.div
              variants={fadeIn('up', 0.5)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              className="team-item">
              <img
                src={personImg2}
                alt="Person"
                style={{ cursor: "pointer" }}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              />
              <p>CTO, Co-Founder</p>
              <h4>Vince Richardson</h4>
            </motion.div>
            <motion.div
              variants={fadeIn('up', 0.5)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              className="team-item">
              <img
                src={personImg3}
                alt="Person"
                style={{ cursor: "pointer" }}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              />
              <p>Marketer, Co-Founder</p>
              <h4>Vince Richardson</h4>
            </motion.div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}