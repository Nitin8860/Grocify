import React from "react";
import Heading from "../Heading/Heading";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Customer1 from "../../assets/customer1.jpg";
import Customer2 from "../../assets/customer2.jpg";
import Customer3 from "../../assets/customer3.jpg";
import Customer4 from "../../assets/customer4.jpg";
import Customer5 from "../../assets/customer5.jpg";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// import required modules
import { Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import { FaStar } from "react-icons/fa6";

const Testimonials = () => {
  return (
    <section>
      <div className="max-w-[1200px] mx-auto px-10 py-20">
        <Heading highlight="Customers" heading="Saying" />

        <div className="flex justify-end py-5 gap-x-3">

          <button className="custom-prev text-2xl rounded-lg w-11 h-11 bg-zinc-100 flex items-center justify-center text-zinc-800 hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer">
            {" "}
            <IoIosArrowBack />{" "}
          </button>

          <button className="custom-next text-2xl rounded-lg w-11 h-11 bg-zinc-100 flex items-center justify-center text-zinc-800 hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer">
            {" "}
            <IoIosArrowForward />{" "}
          </button>

        </div>

        <Swiper navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev"

        }}
        loop={true}
        breakpoints={{
            640: {slidesPerView: 1, spaceBetween: 20},
            768: {slidesPerView: 2, spaceBetween: 20},
            1024:{slidesPerView: 3, spaceBetween: 20},
        }}
        modules={[Navigation]} className="mySwiper">
          
          {review.map((items) => {
            return (
                 <SwiperSlide className='bg-zinc-100 rounded-xl p-8'>

                        <div className='flex gap-5 items-center'>

                            <div className='w-16 h-16 rounded-full bg-red-500 outline-2 outline-orange-500      outline-offset-4 overflow-hidden'>
                                <img src={items.image} className="w-full h-gull " />
                            </div>

                            <div>
                                <h5 className='text-xl font-bold'>{items.name}</h5>
                                <p className='text-zinc-600'> {items.proffesion} </p>
                                <span className="flex text-yellow-400 mt-2 text-xl gap-1">
                                    {Array.from({length: items.rating}, (_, index) =>(
                                        <FaStar />
                                    ))}
                                </span>
                            </div>

                        </div>

                        <div className='mt-10 min-h-[15vh]'>
                            <p className='text-zinc-600 '>{items.para}</p>
                        </div>
                </SwiperSlide>
            )
          })}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;

const review = [
  {
    id: 1,
    name: "Emily Johnson",
    proffesion: "food Blogger",
    rating: "3",
    para: "FreshBasket is my go-to store for all grocery needs. Their productsis always fresh, and the delivery is super fast . I love the user-friendly..",
    image: Customer1,
  },
  {
    id: 2,
    name: "david Smith",
    proffesion: "Chef",
    rating: "4",
    para: "FreshBasket is my go-to store for all grocery needs. Their productsis always fresh, and the delivery is super fast . I love the user-friendly..",
    image: Customer2,
  },
  {
    id: 3,
    name: "Alya Zahra",
    proffesion: "model",
    rating: "3",
    para: "FreshBasket is my go-to store for all grocery needs. Their productsis always fresh, and the delivery is super fast . I love the user-friendly..",
    image: Customer3,
  },
  {
    id: 4,
    name: "Carlos Mendes",
    proffesion: "Fitness Coach",
    rating: "5",
    para: "FreshBasket is my go-to store for all grocery needs. Their productsis always fresh, and the delivery is super fast . I love the user-friendly..",
    image: Customer4,
  },
  {
    id: 5,
    name: "Natcha Phochgai",
    proffesion: "Nutritionist",
    rating: "4",
    para: "FreshBasket is my go-to store for all grocery needs. Their productsis always fresh, and the delivery is super fast . I love the user-friendly..",
    image: Customer5,
  },
];
