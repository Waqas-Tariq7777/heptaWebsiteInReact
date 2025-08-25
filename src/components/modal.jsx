import '../styles/components/modal.css';
import popupVideo from '../assets/videos/1.mp4';

export default function Modal({ modal, toggleModal }) {
    return (
        <>
            {modal && (
                <div id="video-popup" className="popup">
                    <div className="popup-content">
                        <button type="button" className="close-btn" onClick={toggleModal}>
                            &times;
                        </button>

                        <video controls autoPlay width="100%">
                            <source src={popupVideo} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </div>
            )}
        </>
    );
}
