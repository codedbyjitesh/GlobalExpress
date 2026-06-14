import React, { useState, useEffect, useRef } from 'react';
import { data } from '../context/NavigationContext';
import './Holidays.css';

function Holidays() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [hoveredImage, setHoveredImage] = useState(null);
  const [bgImage, setBgImage] = useState(data[0].image);

  // States for double-layer background cross-fade
  const [bg1, setBg1] = useState(data[0].image);
  const [bg2, setBg2] = useState('');
  const [activeLayer, setActiveLayer] = useState(1);

  // Refs for rotation direct DOM styling to keep updates at 60fps
  const wrapperRef = useRef(null);
  const rotationRef = useRef(0);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startRotationRef = useRef(0);

  // Update background cross-fade layers
  useEffect(() => {
    if (!bgImage) return;
    if (activeLayer === 1) {
      if (bg1 === bgImage) return;
      setBg2(bgImage);
      setActiveLayer(2);
    } else {
      if (bg2 === bgImage) return;
      setBg1(bgImage);
      setActiveLayer(1);
    }
  }, [bgImage, activeLayer, bg1, bg2]);

  // RequestAnimationFrame loop for auto rotation
  useEffect(() => {
    let animationFrameId;

    const animate = () => {
      // Rotate automatically only when NOT dragging and NOT hovering
      if (!isDraggingRef.current && hoveredImage === null) {
        // Slow automatic rotation (moves left-to-right)
        rotationRef.current += 0.05;
        if (wrapperRef.current) {
          wrapperRef.current.style.setProperty('--_rotation-angle', `${rotationRef.current}deg`);
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [hoveredImage]);

  // Set up event listeners for scrolling & dragging
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const carouselContainer = wrapper.closest('.carousel');
    if (!carouselContainer) return;

    // Handle mouse wheel scrolling
    const handleWheel = (e) => {
      e.preventDefault();
      // Scroll down rotates right, scroll up rotates left
      rotationRef.current += e.deltaY * 0.15;
      wrapper.style.setProperty('--_rotation-angle', `${rotationRef.current}deg`);
    };

    // Drag helpers
    const handleDragStart = (clientX) => {
      isDraggingRef.current = true;
      startXRef.current = clientX;
      startRotationRef.current = rotationRef.current;
      carouselContainer.style.cursor = 'grabbing';
    };

    const handleMouseDown = (e) => {
      if (e.button !== 0) return; // only left click
      handleDragStart(e.clientX);
    };

    const handleTouchStart = (e) => {
      handleDragStart(e.touches[0].clientX);
    };

    const handleDragMove = (clientX) => {
      if (!isDraggingRef.current) return;
      const deltaX = clientX - startXRef.current;
      // Convert dragging distance to rotation degrees
      rotationRef.current = startRotationRef.current + deltaX * 0.25;
      wrapper.style.setProperty('--_rotation-angle', `${rotationRef.current}deg`);
    };

    const handleMouseMove = (e) => {
      if (!isDraggingRef.current) return;
      handleDragMove(e.clientX);
    };

    const handleTouchMove = (e) => {
      if (!isDraggingRef.current) return;
      // Prevent scrolling the page on touch screens when interacting with carousel
      if (e.cancelable) e.preventDefault();
      handleDragMove(e.touches[0].clientX);
    };

    const handleDragEnd = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        carouselContainer.style.cursor = 'grab';
      }
    };

    carouselContainer.addEventListener('wheel', handleWheel, { passive: false });
    carouselContainer.addEventListener('mousedown', handleMouseDown);
    carouselContainer.addEventListener('touchstart', handleTouchStart, { passive: true });

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('mouseup', handleDragEnd);
    window.addEventListener('touchend', handleDragEnd);

    return () => {
      carouselContainer.removeEventListener('wheel', handleWheel);
      carouselContainer.removeEventListener('mousedown', handleMouseDown);
      carouselContainer.removeEventListener('touchstart', handleTouchStart);

      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('mouseup', handleDragEnd);
      window.removeEventListener('touchend', handleDragEnd);
    };
  }, []);

  const handleMouseEnter = (index, url) => {
    setActiveIndex(index);
    setHoveredIndex(index);
    setHoveredImage(url);
    setBgImage(url);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    setHoveredImage(null);
  };

  const isHovered = hoveredImage !== null;
  const hoveredItem = hoveredIndex !== null ? data[hoveredIndex] : null;

  return (
    <>
      {/* Ambient Full-screen Background */}
      <div className={`ambient-bg-container ${isHovered ? 'hovered' : 'idle'}`}>
        <div
          className={`ambient-bg-layer ${activeLayer === 1 ? 'active' : ''}`}
          style={{ backgroundImage: bg1 ? `url('${bg1}')` : 'none' }}
        />
        <div
          className={`ambient-bg-layer ${activeLayer === 2 ? 'active' : ''}`}
          style={{ backgroundImage: bg2 ? `url('${bg2}')` : 'none' }}
        />
        
        <div className={`ambient-bg-overlay${isHovered ? ' hovered' : ''}`} />

      </div>
        {hoveredItem && (
    <div className="holiday-info">
      <div className="holiday-info-content">
        <span className="holiday-info-place">
          {hoveredItem.place}
        </span>

        <h1 className="holiday-info-title">
          {hoveredItem.title}
          <span className="title-accent">
            {" "}{hoveredItem.title2}
          </span>
        </h1>

        <p className="holiday-info-desc">
          {hoveredItem.description}
        </p>
      </div>
    </div>
  )}

      {/* 3D Carousel Container */}
      <div className="carousel">
        <ul
          ref={wrapperRef}
          className={`carousel-item-wrapper ${isHovered ? 'paused' : ''}`}
          style={{ '--_num-elements': data.length }}
        >
          {data.map((item, index) => (
            <li
              key={index}
              className="carousel-item"
              style={{
                '--_index': index + 1,
                '--_image-url': `url('${item.image}')`,
              }}
              onMouseEnter={() => handleMouseEnter(index, item.image)}
              onMouseLeave={handleMouseLeave}
            >
              <a href="#" onClick={(e) => e.preventDefault()}>
                {item.title}
              </a>
            </li>
          ))}
          <li className="carousel-ground"></li>
        </ul>
      </div>
    </>
  );
}

export default Holidays;