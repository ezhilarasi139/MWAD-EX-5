# Ex05 Image Carousel
## NAME : EZHILARASI N
## REG NO : 212224040088
## Date: 08-12-2026


## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
App.jsx
```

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

```
App.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #eaf2f8;
}

.container {
  text-align: center;
  padding: 40px 15px;
}

h1 {
  color: #1b263b;
  margin-bottom: 30px;
}

.carousel {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
}

.carousel img {
  width: 650px;
  height: 380px;
  object-fit: cover;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

button {
  background: #1b4965;
  color: white;
  border: none;
  padding: 15px 20px;
  font-size: 22px;
  cursor: pointer;
  border-radius: 8px;
}

button:hover {
  background: #087e8b;
}

p {
  margin-top: 20px;
  font-size: 18px;
}

.dots {
  margin-top: 15px;
}

.dots span {
  color: #aaa;
  margin: 5px;
  cursor: pointer;
  font-size: 18px;
}

.dots .active {
  color: #087e8b;
}

@media (max-width: 700px) {
  .carousel img {
    width: 75%;
    height: 250px;
  }

  button {
    padding: 10px;
  }
}

```
## OUTPUT

<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/bdff3740-4e77-4c0f-b75a-1f58ff99606c" />


<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/a0feabbc-1aab-4f3a-b3d3-d9c6e13a7203" />


<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/ef52542d-a3ac-4fe7-96ec-3067a88156e6" />


<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/d441cf59-032c-4b2b-9317-3fd23cc9353d" />


<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/942b549e-770e-4fa1-9f83-7b4789d3c412" />


## RESULT
The program for creating Image Carousel using React is executed successfully.
