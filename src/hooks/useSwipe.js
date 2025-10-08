import { useState, useRef } from 'react';

export const useSwipe = (onSwipeLeft, onSwipeRight, threshold = 50) => {
  const [isSwiping, setIsSwiping] = useState(false);
  const startX = useRef(0);
  const startY = useRef(0);
  const currentX = useRef(0);
  const currentY = useRef(0);

  const handleStart = (e) => {
    const touch = e.type === 'mousedown' ? e : e.touches[0];
    startX.current = touch.clientX;
    startY.current = touch.clientY;
    currentX.current = touch.clientX;
    currentY.current = touch.clientY;
    setIsSwiping(true);
  };

  const handleMove = (e) => {
    if (!isSwiping) return;
    
    const touch = e.type === 'mousemove' ? e : e.touches[0];
    currentX.current = touch.clientX;
    currentY.current = touch.clientY;
  };

  const handleEnd = () => {
    if (!isSwiping) return;
    
    const deltaX = startX.current - currentX.current;
    const deltaY = Math.abs(startY.current - currentY.current);
    
    // Only trigger swipe if horizontal movement is greater than vertical
    if (Math.abs(deltaX) > threshold && Math.abs(deltaX) > deltaY) {
      if (deltaX > 0) {
        onSwipeLeft?.();
      } else {
        onSwipeRight?.();
      }
    }
    
    setIsSwiping(false);
    startX.current = 0;
    startY.current = 0;
  };

  return {
    onMouseDown: handleStart,
    onMouseMove: handleMove,
    onMouseUp: handleEnd,
    onTouchStart: handleStart,
    onTouchMove: handleMove,
    onTouchEnd: handleEnd,
  };
};

export default useSwipe;