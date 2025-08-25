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

                        <div style={{ width: "100%", aspectRatio: "16/9" }}>
                            <iframe
                                width="100%"
                                height="100%"
                                src="https://www.youtube.com/embed/xuP4g7IDgDM"
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>

                    </div>
                </div>
            )}
        </>
    );
}
