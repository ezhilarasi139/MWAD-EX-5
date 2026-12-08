
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const images = [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1000",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1000",
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % images.length
    );
  };

  const previousImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <h1>Image Carousel</h1>

      <div className="carousel">
        <button onClick={previousImage}>❮</button>

        <img
          src={images[currentIndex]}
          alt="Carousel"
        />

        <button onClick={nextImage}>❯</button>
      </div>

      <p>
        Image {currentIndex + 1} of {images.length}
      </p>

      <div className="dots">
        {images.map((image, index) => (
          <span
            key={index}
            className={currentIndex === index ? "active" : ""}
            onClick={() => setCurrentIndex(index)}
          >
            ●
          </span>
        ))}
      </div>
    </div>
  );
}

export default App;
