import React, { useState, useRef, useEffect } from "react";
import useSwipe from "../hooks/useSwipe";
import { sampleImages, fallbackImages } from "../assets/sampleImages";
import { useTheme } from "../contexts/ThemeContext";
import "./PixelPen.css";

const PixelPen = () => {
  const { isDark } = useTheme();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedText, setSelectedText] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const carouselRef = useRef(null);

  // User uploaded images
  const [userImages, setUserImages] = useState([
    { id: 1, url: sampleImages[0]?.url || fallbackImages[0], name: "Image 1" },
    { id: 2, url: sampleImages[1]?.url || fallbackImages[1], name: "Image 2" },
    { id: 3, url: sampleImages[2]?.url || fallbackImages[2], name: "Image 3" },
  ]);

  const [selectedImageId, setSelectedImageId] = useState(1);

  // Text elements for each image
  const [textElements, setTextElements] = useState({
    1: [
      {
        id: 1,
        text: "Default Text 1",
        x: 50,
        y: 100,
        fontSize: 24,
        fontFamily: "Arial",
        color: "#ffffff",
      },
    ],
    2: [
      {
        id: 2,
        text: "Default Text 2",
        x: 50,
        y: 100,
        fontSize: 24,
        fontFamily: "Arial",
        color: "#ffffff",
      },
    ],
    3: [
      {
        id: 3,
        text: "Default Text 3",
        x: 50,
        y: 100,
        fontSize: 24,
        fontFamily: "Arial",
        color: "#ffffff",
      },
    ],
  });

  const fontFamilies = [
    "Arial",
    "Times New Roman",
    "Helvetica",
    "Georgia",
    "Verdana",
  ];
  const fontSizes = [12, 16, 20, 24, 28, 32, 36, 48];
  const colors = [
    "#ffffff",
    "#000000",
    "#ff0000",
    "#00ff00",
    "#0000ff",
    "#ffff00",
    "#ff00ff",
    "#00ffff",
  ];

  // Image selection
  const selectImage = (imageId) => {
    setSelectedImageId(imageId);
    setSelectedText(null);
  };

  // Navigation functions
  const nextImage = () => {
    const currentIndex = userImages.findIndex(
      (img) => img.id === selectedImageId
    );
    const nextIndex = (currentIndex + 1) % userImages.length;
    setSelectedImageId(userImages[nextIndex].id);
    setSelectedText(null);
  };

  const prevImage = () => {
    const currentIndex = userImages.findIndex(
      (img) => img.id === selectedImageId
    );
    const prevIndex =
      (currentIndex - 1 + userImages.length) % userImages.length;
    setSelectedImageId(userImages[prevIndex].id);
    setSelectedText(null);
  };

  // Add new image
  const addNewImage = (file) => {
    const newId = Date.now();
    const imageUrl = URL.createObjectURL(file);
    setUserImages((prev) => [
      ...prev,
      { id: newId, url: imageUrl, name: file.name },
    ]);
    setTextElements((prev) => ({ ...prev, [newId]: [] }));
  };

  // Handle file upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      addNewImage(file);
    }
  };

  const currentImage = userImages.find((img) => img.id === selectedImageId);
  const currentTexts = textElements[selectedImageId] || [];

  // Text dragging functions
  const handleTextMouseDown = (e, textId) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const containerRect = e.currentTarget.parentElement.getBoundingClientRect();

    setSelectedText(textId);
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !selectedText) return;

    const container = document.querySelector(".image-container");
    const containerRect = container.getBoundingClientRect();

    const newX = e.clientX - containerRect.left - dragOffset.x;
    const newY = e.clientY - containerRect.top - dragOffset.y;

    // Boundary constraints
    const textElement = document.querySelector(
      `[data-text-id="${selectedText}"]`
    );
    const textRect = textElement.getBoundingClientRect();

    const maxX = containerRect.width - textRect.width;
    const maxY = containerRect.height - textRect.height;

    const constrainedX = Math.max(0, Math.min(newX, maxX));
    const constrainedY = Math.max(0, Math.min(newY, maxY));

    setTextElements((prev) => ({
      ...prev,
      [currentSlide]: prev[currentSlide].map((text) =>
        text.id === selectedText
          ? { ...text, x: constrainedX, y: constrainedY }
          : text
      ),
    }));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Add new text
  const addNewText = () => {
    const newId = Date.now();
    setTextElements((prev) => ({
      ...prev,
      [selectedImageId]: [
        ...(prev[selectedImageId] || []),
        {
          id: newId,
          text: "New Text",
          x: 50,
          y: 50,
          fontSize: 24,
          fontFamily: "Arial",
          color: "#ffffff",
        },
      ],
    }));
  };

  // Update selected text properties
  const updateTextProperty = (property, value) => {
    if (!selectedText) return;

    setTextElements((prev) => ({
      ...prev,
      [selectedImageId]: (prev[selectedImageId] || []).map((text) =>
        text.id === selectedText ? { ...text, [property]: value } : text
      ),
    }));
  };

  // Delete selected text
  const deleteSelectedText = () => {
    if (!selectedText) return;

    setTextElements((prev) => ({
      ...prev,
      [selectedImageId]: (prev[selectedImageId] || []).filter(
        (text) => text.id !== selectedText
      ),
    }));
    setSelectedText(null);
  };

  // Get selected text object
  const getSelectedTextObject = () => {
    if (!selectedText) return null;
    return currentTexts.find((text) => text.id === selectedText);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedText(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, selectedText, dragOffset]);

  const selectedTextObj = getSelectedTextObject();

  return (
    <div className={`pixel-pen ${isDark ? "dark" : ""}`}>
      <div className="three-panel-layout">
        {/* Left Panel - Image Gallery */}
        <div className="gallery-panel">
          <div className="gallery-header">
            <h3>Image Gallery</h3>
            <label className="upload-btn">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
              </svg>
              Add Image
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                hidden
              />
            </label>
          </div>
          <div className="gallery-list">
            {userImages.map((image) => (
              <div
                key={image.id}
                className={`gallery-item ${
                  selectedImageId === image.id ? "active" : ""
                }`}
                onClick={() => selectImage(image.id)}
              >
                <img src={image.url} alt={image.name} />
                <span className="image-name">{image.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Center Panel - Main Canvas */}
        <div className="canvas-panel">
          <div className="canvas-container">
            {userImages.length > 1 && (
              <button
                className="nav-btn prev-btn"
                // onClick={prevImage}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                </svg>
              </button>
            )}

            {currentImage && (
              <div className="image-container">
                <img
                  src={currentImage.url}
                  alt={currentImage.name}
                  className="canvas-image"
                  draggable={false}
                />

                {currentTexts.map((textEl) => (
                  <div
                    key={textEl.id}
                    data-text-id={textEl.id}
                    className={`text-element ${
                      selectedText === textEl.id ? "selected" : ""
                    }`}
                    style={{
                      left: textEl.x,
                      top: textEl.y,
                      fontSize: textEl.fontSize,
                      fontFamily: textEl.fontFamily,
                      color: textEl.color,
                    }}
                    onMouseDown={(e) => handleTextMouseDown(e, textEl.id)}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedText(textEl.id);
                    }}
                  >
                    {textEl.text}
                  </div>
                ))}
              </div>
            )}

            {userImages.length > 1 && (
              <button className="nav-btn next-btn" onClick={nextImage}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Right Panel - Editing Tools */}
        <div className="tools-panel">
          <div className="tools-header">
            <h3>Editing Tools</h3>
          </div>

          <div className="tools-content">
            <button className="add-text-btn" onClick={addNewText}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
              </svg>
              Add Text
            </button>

            {selectedTextObj && (
              <div className="text-editor">
                <div className="editor-header">
                  <h4>Edit Text</h4>
                  <button
                    className="close-editor"
                    onClick={() => setSelectedText(null)}
                  >
                    ×
                  </button>
                </div>

                <div className="editor-content">
                  <div className="editor-group">
                    <label>Text Content</label>
                    <input
                      type="text"
                      value={selectedTextObj.text}
                      onChange={(e) =>
                        updateTextProperty("text", e.target.value)
                      }
                      placeholder="Enter text..."
                    />
                  </div>

                  <div className="editor-row">
                    <div className="editor-group">
                      <label>Font</label>
                      <select
                        value={selectedTextObj.fontFamily}
                        onChange={(e) =>
                          updateTextProperty("fontFamily", e.target.value)
                        }
                      >
                        {fontFamilies.map((font) => (
                          <option key={font} value={font}>
                            {font}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="editor-group">
                      <label>Size</label>
                      <select
                        value={selectedTextObj.fontSize}
                        onChange={(e) =>
                          updateTextProperty(
                            "fontSize",
                            parseInt(e.target.value)
                          )
                        }
                      >
                        {fontSizes.map((size) => (
                          <option key={size} value={size}>
                            {size}px
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="editor-group">
                    <label>Color</label>
                    <div className="color-picker">
                      {colors.map((color) => (
                        <button
                          key={color}
                          className={`color-swatch ${
                            selectedTextObj.color === color ? "selected" : ""
                          }`}
                          style={{ backgroundColor: color }}
                          onClick={() => updateTextProperty("color", color)}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    className="delete-text-btn"
                    onClick={deleteSelectedText}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                    </svg>
                    Delete Text
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PixelPen;
