import itemImg1 from '../assets/images/001-breakfast.svg';
import itemImg2 from '../assets/images/002-planet-earth.svg';
import itemImg3 from '../assets/images/003-airplane.svg';
import itemImg4 from '../assets/images/004-beach.svg';
import itemImg5 from '../assets/images/005-mountains.svg';
import itemImg6 from '../assets/images/006-hot-air-balloon.svg';
import '../styles/components/features.css';
import { motion } from 'framer-motion';
import { fadeIn } from '../components/variants.js';
export default function Features() {
    return (
        <div>
            {/* features Section */}
            <motion.div
                variants={fadeIn('up', 0.5)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                className="features">
                <div className="container">
                    <div className="features-grid">
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="item">
                            <img src={itemImg1} alt="breakfast svg" />
                            <h3>Good Foods</h3>
                            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        </motion.div>
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="item">
                            <img src={itemImg2} alt="" />
                            <h3>Travel Anywhere</h3>
                            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        </motion.div>
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="item">
                            <img src={itemImg3} alt="" />
                            <h3>Airplane</h3>
                            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        </motion.div>
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="item">
                            <img src={itemImg4} alt="" />
                            <h3>Beach Resort</h3>
                            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        </motion.div>
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="item">
                            <img src={itemImg5} alt="" />
                            <h3>Mountain Climbing</h3>
                            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        </motion.div>
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="item">
                            <img src={itemImg6} alt="" />
                            <h3>Hot Air Balloon</h3>
                            <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        </motion.div>
                    </div>
                </div>
            </motion.div>

        </div>
    )
}