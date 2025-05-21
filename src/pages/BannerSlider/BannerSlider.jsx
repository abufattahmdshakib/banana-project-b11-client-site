import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router";

const slides = [
  {
    image: "https://i.ibb.co/GfgLRxJn/banana-tree-and-beautiful-mountain-free-photo.jpg",
    title: "Join the Eid Gardening Fest!",
    description: "Participate in our annual gardening event and win prizes!",
    buttonText: "Explore Events"
  },
  {
    image: "https://i.ibb.co/d4xNzb60/banana-garden-villa.jpg",
    title: "Tips for Growing Herbs at Home",
    description: "Discover easy herb gardening ideas for your balcony.",
    buttonText: "Read Tips"
  },
  {
    image: "https://i.ibb.co/NgvF6HmQ/83525178-big-banana-garden.jpg",
    title: "Composting Made Easy",
    description: "Learn how to compost effectively in small spaces.",
    buttonText: "Start Composting"
  }
];

const BannerSlider = () => {
  const navigate = useNavigate();
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000
  };

  const handleButtonClick = (index) => {
    if (index === 0) navigate("/events");
    else if (index === 1) navigate("/tips");
    else if (index === 2) navigate("/composting");
  };

  return (
    <div className="relative overflow-x-hidden w-full mt-12 pb-12">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="relative">
            {/* Background Image */}
            <img className="w-full h-[560px] object-cover" src={slide.image} alt={slide.title} />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/45 bg-opacity-10 z-10"></div>

            {/* Slide Content */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white px-4">
              <h2 className="lg:text-6xl text-3xl text-center font-bold">{slide.title}</h2>
              <p className="mt-2 lg:text-2xl text-base text-gray-100 font-medium text-center">{slide.description}</p>
              <button
                onClick={() => handleButtonClick(index)}
                className="mt-4 px-4 py-2 bg-green-600 hover:bg-green-700 rounded"
              >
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
