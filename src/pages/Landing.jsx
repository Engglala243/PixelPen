import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { increment, decrement } from "../features/Counter";

const Landing = () => {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter);
  return (
    <>
      <h1 className="text-3xl font-bold underline">Landing Page!</h1>
      <div>Testing redux values</div>
      <div>This is Count: {count}</div>
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded m-4"
        onClick={() => dispatch(increment())}
      >
        Increment
      </button>
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded m-4"
        onClick={() => dispatch(decrement())}
      >
        Decrement
      </button>
      
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Try PixelPen!</h2>
        <p className="text-gray-600 mb-4">
          Interactive image editor with draggable text overlays. Browse images, add text, and customize fonts, sizes, and colors.
        </p>
        <Link 
          to="/pixelpen" 
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg inline-block transition-colors"
        >
          Launch PixelPen →
        </Link>
      </div>
    </>
  );
};

export default Landing;
