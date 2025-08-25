import { useEffect } from "react";
import '../styles/components/slider.css';
import sliderimg1 from '../assets/images/slider-1.jpg.webp';
import sliderimg2 from '../assets/images/slider-2.jpg.webp';
import sliderimg3 from '../assets/images/slider-3.jpg.webp';
import sliderimg4 from '../assets/images/slider-4.jpg.webp';
import sliderimg5 from '../assets/images/slider-5.jpg.webp';
import sliderimg6 from '../assets/images/slider-6.jpg.webp';
import { motion } from 'framer-motion';
import { fadeIn } from '../components/variants.js';
export default function Slider() {
    useEffect(() => {
        const slider = document.querySelector(".slider");
        const slides = document.querySelectorAll(".slide");
        const prevBtn = document.querySelector(".prev-btn");
        const nextBtn = document.querySelector(".next-btn");

        let currentIndex = 0;
        let autoSlideInterval;
        let autoSlideTimeout;

        slider.style.transition = "transform 0.5s ease-in-out";

        function updateSlider() {
            slider.style.transform = `translateX(-${currentIndex * 100}%)`;
        }

        function startAutoSlide() {
            autoSlideInterval = setInterval(() => {
                currentIndex = currentIndex === slides.length - 1 ? 0 : currentIndex + 1;
                updateSlider();
            }, 4000);
        }

        function stopAutoSlide() {
            clearInterval(autoSlideInterval);
            clearTimeout(autoSlideTimeout);

            autoSlideTimeout = setTimeout(() => {
                startAutoSlide();
            }, 5000);
        }

        prevBtn.addEventListener("click", () => {
            stopAutoSlide();
            currentIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;
            updateSlider();
        });

        nextBtn.addEventListener("click", () => {
            stopAutoSlide();
            currentIndex = currentIndex === slides.length - 1 ? 0 : currentIndex + 1;
            updateSlider();
        });

        startAutoSlide();

        return () => {
            clearInterval(autoSlideInterval);
            clearTimeout(autoSlideTimeout);
            prevBtn.removeEventListener("click", () => { });
            nextBtn.removeEventListener("click", () => { });
        };
    }, []);

    return (
        <div>
            <section>
                <motion.div
                    variants={fadeIn('up', 0.5)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    class="slider-container">
                    <div class="slider">
                        <div class="slide">
                            <div class="image">
                                <img src={sliderimg1} alt="White houses valley" />
                            </div>
                        </div>
                        <div class="slide">
                            <div class="image">
                                <img src={sliderimg2} alt="Express Wash" />
                            </div>
                        </div>
                        <div class="slide">
                            <div class="image">
                                <img src={sliderimg3} alt="Detailing Services" />
                            </div>
                        </div>
                        <div class="slide">
                            <div class="image">
                                <img src={sliderimg4} alt="Detailing Services" />
                            </div>
                        </div>
                        <div class="slide">
                            <div class="image">
                                <img src={sliderimg5} alt="Detailing Services" />
                            </div>
                        </div>
                        <div class="slide">
                            <div class="image">
                                <img src={sliderimg6} alt="Detailing Services" />
                            </div>
                        </div>
                    </div>
                    <button class="prev-btn">&#10094;</button>
                    <button class="next-btn">&#10095;</button>
                </motion.div>
            </section>

        </div>
    )
}