import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const categories = [
  "Frontend Developer",
  "Backend Developer",
  "Data Science",
  "Graphic Designer",
  "FullStack Developer",
  "DevOps",
  "UI/UX",
  "AI/ML",
];

const Arrow = ({ onClick, direction }) => (
  <button
    onClick={onClick}
    className={`
      absolute top-1/2 -translate-y-1/2 z-10
      ${direction === "left" ? "left-0" : "right-0"}
      bg-white shadow-md rounded-full h-9 w-9
      flex items-center justify-center
      hover:scale-105 transition
    `}
  >
    {direction === "left" ? "‹" : "›"}
  </button>
);

const CategoryCarousel = () => {
  const settings = {
    infinite: false,
    speed: 400,
    slidesToShow: 3, // shows 3, rest scroll
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <Arrow direction="right" />,
    prevArrow: <Arrow direction="left" />,
    responsive: [
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="relative max-w-4xl mx-auto px-8 py-6">
      <Slider {...settings}>
        {categories.map((cat, index) => (
          <div key={index} className="px-2">
            <button
              className="
                w-full
                py-3
                rounded-full
                border
                bg-gray-100
                hover:bg-blue-600 hover:text-white
                transition
                font-medium
              "
            >
              {cat}
            </button>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default CategoryCarousel;
