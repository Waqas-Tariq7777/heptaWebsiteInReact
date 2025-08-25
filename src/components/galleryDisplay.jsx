import LightGallery from 'lightgallery/react';
import '../styles/components/galleryDisplay.css';

// import styles
import 'lightgallery/css/lightgallery.css';
import 'lightgallery/css/lg-zoom.css';
import 'lightgallery/css/lg-thumbnail.css';
import 'lightgallery/css/lg-autoplay.css';
import 'lightgallery/css/lg-fullscreen.css';
import 'lightgallery/css/lg-share.css';
import 'lightgallery/css/lg-rotate.css';

// import plugins
import lgThumbnail from 'lightgallery/plugins/thumbnail';
import lgZoom from 'lightgallery/plugins/zoom';
import lgAutoplay from 'lightgallery/plugins/autoplay';
import lgFullscreen from 'lightgallery/plugins/fullscreen';
import lgShare from 'lightgallery/plugins/share';
import lgRotate from 'lightgallery/plugins/rotate';

// ✅ import images properly from src/assets/images
import img1 from '../assets/images/gallery/1.jpg';
import img2 from '../assets/images/gallery/2.jpg';
import img3 from '../assets/images/gallery/3.webp';
import img4 from '../assets/images/gallery/4.webp';
import img5 from '../assets/images/gallery/5.webp';
import img6 from '../assets/images/gallery/6.webp';
import img7 from '../assets/images/gallery/7.webp';
import img8 from '../assets/images/gallery/8.webp';
import img9 from '../assets/images/gallery/9.webp';
import img10 from '../assets/images/gallery/10.webp';
import img11 from '../assets/images/gallery/1.jpg';
import img12 from '../assets/images/gallery/2.jpg';
import img13 from '../assets/images/gallery/3.webp';
import { motion } from 'framer-motion';
import { fadeIn } from '../components/variants.js';

const images = [
    { src: img1, alt: "Flag of India" },
    { src: img2, alt: "2" },
    { src: img3, alt: "3" },
    { src: img4, alt: "4" },
    { src: img5, alt: "5" },
    { src: img6, alt: "6" },
    { src: img7, alt: "7" },
    { src: img8, alt: "8" },
    { src: img9, alt: "9" },
    { src: img10, alt: "10" },
    { src: img11, alt: "11" },
    { src: img12, alt: "12" },
    { src: img13, alt: "13" },

];

export default function GalleryDisplay() {
    const onInit = () => {
        console.log('lightGallery has been initialized');
    };

    return (
        <motion.div
            variants={fadeIn('up', 0.5)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="galleryDisplay">
            <LightGallery
                onInit={onInit}
                speed={500}
                plugins={[lgThumbnail, lgZoom, lgAutoplay, lgFullscreen, lgRotate, lgShare]}
            >
                {images.map((image, index) => (
                    <a href={image.src} key={index}>
                        <motion.div
                            variants={fadeIn('up', 0.5)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            className="galleryDisplay"> <img alt={image.alt} src={image.src} /></motion.div>
                    </a>
                ))}
            </LightGallery>
        </motion.div>
    );
}
