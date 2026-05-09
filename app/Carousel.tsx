"use client";

import { useState } from "react";

const slides = [
  {
    src: "assets/gallery-groomed-dog.png",
    alt: "真实宠物洗护店内刚洗护完成的蓬松狗狗",
    label: "洗护后蓬松出片"
  },
  {
    src: "assets/gallery-wash-area.png",
    alt: "真实宠物洗护店内干净明亮的洗浴护理区",
    label: "干净明亮洗浴区"
  },
  {
    src: "assets/gallery-cat-corner.png",
    alt: "真实宠物洗护店内安静舒适的猫咪护理角",
    label: "猫咪安静护理角"
  }
];

export function Carousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  function showSlide(index: number) {
    setActiveIndex((index + slides.length) % slides.length);
  }

  return (
    <div className="carousel" aria-label="店内环境轮播图">
      <div
        className="carousel-track"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {slides.map((slide) => (
          <figure className="slide" key={slide.src}>
            <img src={slide.src} alt={slide.alt} />
            <figcaption className="photo-label">{slide.label}</figcaption>
          </figure>
        ))}
      </div>
      <button
        className="carousel-button prev"
        type="button"
        aria-label="上一张店内环境图"
        onClick={() => showSlide(activeIndex - 1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        className="carousel-button next"
        type="button"
        aria-label="下一张店内环境图"
        onClick={() => showSlide(activeIndex + 1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
      <div className="carousel-dots" aria-label="切换店内环境图">
        {slides.map((slide, index) => (
          <button
            className={`carousel-dot${index === activeIndex ? " is-active" : ""}`}
            type="button"
            aria-label={`查看${slide.label}`}
            key={slide.src}
            onClick={() => showSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}
