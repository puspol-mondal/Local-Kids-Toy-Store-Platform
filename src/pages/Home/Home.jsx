import React from "react";
import "swiper/css";
import "swiper/css/pagination";

import { Swiper, SwiperSlide } from "swiper/react";

import { Pagination } from "swiper/modules";
import { useLoaderData } from "react-router";
import Card from "../../components/Card";
//  rating,reviews
const Home = () => {
  const data = useLoaderData();

  return (
    <>
      <div className=" grid grid-cols-4 gap-4">
        {data.map((d) => (
          <Card
            key={d.toyId}
            image={d.pictureURL}
            price={d.price}
            rating={d.rating}
            reviews={d.rating}
            toyName={d.toyName}
            toyId={d.toyId}
          />
        ))}
      </div>
    </>
  );
};

export default Home;
