// 📁 src/components/BannerSlider.jsx
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const slides = [
  {
    image: "https://i.ibb.co/example1.jpg",
    title: "Join Spring Gardening Fest",
    description: "Participate in our annual gardening event and win prizes!",
    buttonText: "Explore Events"
  },
  {
    image: "https://i.ibb.co/example2.jpg",
    title: "Tips for Growing Herbs at Home",
    description: "Discover easy herb gardening ideas for your balcony.",
    buttonText: "Read Tips"
  },
  {
    image: "https://i.ibb.co/example3.jpg",
    title: "Composting Made Easy",
    description: "Learn how to compost effectively in small spaces.",
    buttonText: "Start Composting"
  }
];

const BannerSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 5000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000
  };

  return (
    <div className="overflow-hidden max-w-full mt-12">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="relative">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-[560px] object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-white">
              <h2 className="text-2xl text-center px-2 font-bold">{slide.title}</h2>
              <p className="mt-2  text-center px-2">{slide.description}</p>
              <button className="mt-4 px-4 py-2 bg-green-600 rounded">
                {slide.buttonText}
              </button>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default BannerSlider;
