import { useState } from "react";
import galleryArrow from "../assets/gallery-arrow.svg";

function Slideshow({ pictures }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((previousIndex) =>
      previousIndex === pictures.length - 1 ? 0 : previousIndex + 1,
    );
  };

  const previousImage = () => {
    setCurrentIndex((previousIndex) =>
      previousIndex === 0 ? pictures.length - 1 : previousIndex - 1,
    );
  };

  return (
    <section className="slideshow" aria-label="Property photos">
      <img
        className="slideshow-image"
        src={pictures[currentIndex]}
        alt={`Property photo ${currentIndex + 1}`}
      />

      {pictures.length > 1 && (
        <>
          <button
            type="button"
            className="slideshow-arrow slideshow-arrow-left"
            onClick={previousImage}
            aria-label="Previous image"
          >
            <img src={galleryArrow} alt="" />
          </button>

          <button
            type="button"
            className="slideshow-arrow slideshow-arrow-right"
            onClick={nextImage}
            aria-label="Next image"
          >
            <img src={galleryArrow} alt="" />
          </button>

          <span className="slideshow-counter" aria-live="polite">
            {currentIndex + 1}/{pictures.length}
          </span>
        </>
      )}
    </section>
  );
}

export default Slideshow;
