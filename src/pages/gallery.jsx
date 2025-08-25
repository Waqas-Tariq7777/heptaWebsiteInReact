import Header from '../components/Header';
import GalleryDisplay from '../components/galleryDisplay';
import Footer from '../components/footer';
import heroImage from '../assets/images/slider-2.jpg.webp';
export default function Gallery() {
     const visitColorlib = () => {
    window.open("https://colorlib.com", "_blank");
  };
    return (
        <div>
            <Header bgImage={heroImage} height='80vh' />
            <div className="hero-content">
                <h1>Gallery</h1>
                <p>A free template by{" "}
                    <span className='span-content' onClick={visitColorlib}>ColorLib</span>{" "}Download and share!
                </p>
            </div>

            <GalleryDisplay/>
        <Footer/>
        </div>

    )
}