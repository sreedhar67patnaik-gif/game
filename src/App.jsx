import React, { useState, useEffect, useRef } from "react";
import img1 from "./assets/img1.jpeg";
import img2 from "./assets/img2.jpeg";
import img3 from "./assets/img3.jpeg";
import img4 from "./assets/img4.jpeg";
import img5 from "./assets/img5.jpeg";
import song from "./assets/song.mp3";

export default function CatchTheCutieGame() {
  const [basketX, setBasketX] = useState(window.innerWidth / 2 - 50);
  const [items, setItems] = useState([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  const gameAreaRef = useRef(null);

  const cutieImages = [img1, img2, img3, img4, img5];

  const loveMessages = [
    "You Caught Every Piece Of My Heart 💖",
  ];

  const bgMusic =
    "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3?filename=beautiful-piano-ambient-110624.mp3";

  useEffect(() => {
    const interval = setInterval(() => {
      if (!gameOver) {
        createFallingItem();
      }
    }, 900);

    return () => clearInterval(interval);
  }, [gameOver]);

  useEffect(() => {
    const gameLoop = setInterval(() => {
      moveItems();
    }, 40);

    return () => clearInterval(gameLoop);
  }, [items, basketX]);

  useEffect(() => {
    if (gameOver) return;

    if (timeLeft <= 0) {
      setGameOver(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, gameOver]);

  const createFallingItem = () => {
    const randomImage =
      cutieImages[Math.floor(Math.random() * cutieImages.length)];

    const newItem = {
      id: Date.now(),
      x: Math.random() * (window.innerWidth - 80),
      y: -80,
      image: randomImage,
    };

    setItems((prev) => [...prev, newItem]);
  };

  const moveItems = () => {
    setItems((prevItems) => {
      return prevItems
        .map((item) => ({
          ...item,
          y: item.y + 7,
        }))
        .filter((item) => {
          const basketTop = window.innerHeight - 130;

          const caught =
            item.y + 70 >= basketTop &&
            item.x > basketX - 40 &&
            item.x < basketX + 100;

          if (caught) {
            setScore((s) => s + 1);
            return false;
          }

          return item.y <= window.innerHeight;
        });
    });
  };

  const handleTouchMove = (e) => {
    const touchX = e.touches[0].clientX;
    setBasketX(touchX - 50);
  };

  const handleMouseMove = (e) => {
    setBasketX(e.clientX - 50);
  };

  const restartGame = () => {
    setItems([]);
    setScore(0);
    setGameOver(false);
    setTimeLeft(30);
  };

  const randomMessage =
    loveMessages[Math.floor(Math.random() * loveMessages.length)];

  return (
    <div
      ref={gameAreaRef}
      onTouchMove={handleTouchMove}
      onMouseMove={handleMouseMove}
      className="relative w-screen h-screen overflow-hidden bg-gradient-to-b from-pink-300 via-rose-200 to-pink-100"
    >
      {/* Music */}
      <audio
        autoPlay
        loop
        controls
        className="absolute top-3 right-3 z-50 scale-90"
      >
        <source src={bgMusic} type="audio/mp3" />
      </audio>

      {/* Header */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 text-center z-40">
        <h1 className="text-4xl font-bold text-pink-700 drop-shadow-lg">
          Catch The Cutie 💖
        </h1>

        <p className="text-lg mt-2 font-medium text-rose-700">
          Score: {score} | Time Left: {timeLeft}s
        </p>
      </div>

      {/* Falling Images */}
      {items.map((item) => (
        <img
          key={item.id}
          src={item.image}
          alt="cutie"
          className="absolute rounded-2xl shadow-2xl border-4 border-white object-cover"
          style={{
            left: item.x,
            top: item.y,
            width: 70,
            height: 70,
          }}
        />
      ))}

      {/* Basket */}
      <div
        className="absolute bottom-8 bg-pink-600 rounded-3xl shadow-2xl border-4 border-white flex items-center justify-center text-white font-bold"
        style={{
          left: basketX,
          width: 110,
          height: 45,
        }}
      >
        Catch Me 😘
      </div>

      {/* Final Popup */}
      {gameOver && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-[30px] p-8 text-center max-w-sm shadow-2xl">
            <h2 className="text-4xl font-bold text-pink-700 mb-4">
              Happy Birthday My Love 🎂💖
            </h2>

            <p className="text-xl text-gray-700 mb-3">
              Final Score: <span className="font-bold">{score}</span>
            </p>

            <p className="text-pink-600 font-semibold text-lg mb-6">
              {randomMessage}
            </p>

            <button
              onClick={restartGame}
              className="bg-pink-600 hover:bg-pink-700 transition text-white px-6 py-3 rounded-2xl text-lg font-bold shadow-lg"
            >
              Play Again ✨
            </button>
          </div>
        </div>
      )}

      {/* Floating Hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-400 opacity-40 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${20 + Math.random() * 30}px`,
            }}
          >
            ❤️
          </div>
        ))}
      </div>
    </div>
  );
}