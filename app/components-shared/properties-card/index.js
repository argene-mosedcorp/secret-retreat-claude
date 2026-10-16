import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Card,
  CardImage,
  CardPropertyInfo,
  CardPropertyLocation,
  CardPropertyName,
  CardPropertyDesc,
  CardBadgeContainer,
  CardBadge,
} from "./styles";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import right_arrow from "./images/right_arrow.png";
import left_arrow from "./images/left_arrow.png";
import map_pin from "./images/map_pin.png";

import { color } from "@/app/variables";

const PropertiesCard = ({ property }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const swiperContents = (property) => {
    return property.images.map((image, index) => (
      <SwiperSlide className=".swiper-slide" key={index}>
        <Image
          className="property_images"
          src={image.image.src}
          alt="property_images"
          width={387}
          height={250}
          priority
        />
      </SwiperSlide>
    ));
  };

  return (
    mounted && (
      <Card color_card={color.white}>
        <CardImage>
          <Swiper
            id="property_image_slider"
            slidesPerView={"1"}
            centeredSlides={false}
            //loop={true}
            pagination={{
              clickable: true,
            }}
            navigation={{
              prevEl: ".arrow-left",
              nextEl: ".arrow-right",
            }}
            spaceBetween={100}
            modules={[Autoplay, Navigation, Pagination]}
            className=".swiper"
          >
            <div className="arrow-left arrow">
              <Image
                src={left_arrow}
                width={40}
                height={40}
                alt={"arrow-left"}
              />
            </div>
            <div className="arrow-right arrow">
              <Image
                src={right_arrow}
                width={40}
                height={40}
                alt={"arrow-right"}
              />
            </div>
            {swiperContents(property)}
          </Swiper>
        </CardImage>
        <Link href={`/our-properties/${property.slug}`} style={{height:"100%"}}>
          <CardPropertyInfo>
            <CardPropertyLocation>
              <Image src={map_pin} width={16} height={16} alt={"map_pin"} />
              {property.location}, {property.country}
            </CardPropertyLocation>
            <CardPropertyName>{property.name}</CardPropertyName>
            <CardPropertyDesc>{property.description}</CardPropertyDesc>

            <CardBadgeContainer>
              {property.accomodation_section.badges.map((badge, index) => (
                <CardBadge
                  key={index}
                  color={badge.color}
                  color_badge={color.beige}
                >
                  {badge.name}
                </CardBadge>
              ))}
            </CardBadgeContainer>
          </CardPropertyInfo>
        </Link>
      </Card>
    )
  );
};

export default PropertiesCard;
