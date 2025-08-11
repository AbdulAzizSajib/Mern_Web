import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import slide_one from "../../assets/images/slider/slider_one.jpeg";
import slide_two from "../../assets/images/slider/slide_two.jpeg";
import slide_three from "../../assets/images/slider/slide_three.jpeg";

export default function SimpleSlider() {
  const data = [
    {
      id: 1,
      title: "Grow Best Food",
      subtitle: "The most healthy organic food is safe for health",
      image: slide_one,
      buttonText: "Shop Now",
      buttonLink: "/products/smartphones",
      bgColor: "#f0f4f8",
    },
    {
      id: 2,
      title: "Next-Gen Laptops",
      subtitle:
        "Sleek design. Supreme speed. Get your productivity boost today.",
      image: slide_two,
      buttonText: "Explore Laptops",
      buttonLink: "/products/laptops",
      bgColor: "#ffffff",
    },
    {
      id: 2,
      title: "Next-Gen Laptops",
      subtitle:
        "Sleek design. Supreme speed. Get your productivity boost today.",
      image: slide_three,
      buttonText: "Explore Laptops",
      buttonLink: "/products/laptops",
      bgColor: "#ffffff",
    },
  ];

  var settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };
  return (
    <Slider {...settings}>
      {data.map((item) => (
        <div
          key={item.id}
          className="flex flex-col items-center justify-center relative  "
          style={{ backgroundColor: item.bgColor }}
        >
          <img src={item.image} className="w-[42%] h-full object-cover mb-4" />
          <div className="absolute top-0  bottom-0 right-32 flex flex-col items-start justify-center text-center p-6">
            <h2 className="text-7xl font-bold mb-2  text-[#fcc83f]">
              {item.title}
            </h2>
            <p className="text-lg mb-4">{item.subtitle}</p>
            <a
              href={item.buttonLink}
              className="bg-blue-600  text-white px-6 py-2 rounded hover:bg-blue-700 transition"
            >
              {item.buttonText}
            </a>
          </div>
        </div>
      ))}
    </Slider>
  );
}
