"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import secret_retreat_logo from "./images/secret_retreat_logo.png";

import beach_houses from "./images/beach_houses.png";
import asia from "./images/asia.png";
import europe from "./images/europe.png";
import concierge_services from "./images/concierge_services.png";
import special_event_venues from "./images/special_event_venues.png";

import right_arrow from "./images/right_arrow.png";
import left_arrow from "./images/left_arrow.png";

import {
  ComponentContainer,
  ContentContainer,
  SectionHeading,
  SectionDescription,
  SpecialFeaturesListContainer,
  FeaturesContainer,
  OverlayText,
  FeatureName,
  FeatureCTA,
  NavContainer,
  CustomPagination,
  PaginationDot,
} from "./styles";

const features = [
  {
    name: "Vacation Spots in Europe",
    image: europe,
    url: "/uk-properties",
  },
  {
    name: "24/7 Concierge Service",
    image: concierge_services,
    url: "/24-7-concierge-service",
  },
  {
    name: "Special Event Venues",
    image: special_event_venues,
    url: "",
  },
  {
    name: "Beach Houses",
    image: beach_houses,
    url: "",
  },
  {
    name: "Vacation Spots in Asia",
    image: asia,
    url: "",
  },

  {
    name: "Vacation Spots in Europe",
    image: europe,
    url: "/uk-properties",
  },
  {
    name: "24/7 Concierge Service",
    image: concierge_services,
    url: "/24-7-concierge-service",
  },
  {
    name: "Special Event Venues",
    image: special_event_venues,
    url: "",
  },
  {
    name: "Beach Houses",
    image: beach_houses,
    url: "",
  },
  {
    name: "Vacation Spots in Asia",
    image: asia,
    url: "",
  },

  // {
  //     name: "Vacation Spots in Europe",
  //     image: europe,
  // },
  // {
  //     name: "24/7 Concierge Service",
  //     image: concierge_services,
  // },
  // {
  //     name: "Special Event Venues",
  //     image: special_event_venues,
  // },

  // {
  //     name: "Beach Houses",
  //     image: beach_houses,

  // },
  // {
  //     name: "Vacation Spots in Asia",
  //     image: asia,
  // },
];

const swiperContents = () => {
  return features.map((service, index) => (
    <SwiperSlide key={index}>
      <Link href={service.url}>
        <FeaturesContainer>
          <Image
            src={service.image}
            width={300}
            height={360}
            alt="special_features_image"
          />
          <OverlayText>
            <FeatureName>{service.name}</FeatureName>
            <FeatureCTA>VIEW PROPERTIES</FeatureCTA>
          </OverlayText>
        </FeaturesContainer>
      </Link>
    </SwiperSlide>
  ));
};

const SpecialFeatures = () => {
  const [mounted, setMounted] = useState(false);
  const [activeDot, setActiveDot] = useState(0);
  // const nextRef = useRef(null);
  // const prevRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    mounted && (
      <ComponentContainer id="special-features">
        <ContentContainer>
          <Image
            src={secret_retreat_logo}
            width="20.64px"
            height="27.9px"
            alt="secret_retreat_logo"
            style={{ marginBottom: "10px" }}
          />

          <SectionHeading>SPECIAL FEATURES</SectionHeading>

          <SectionDescription>
            Take a look at our curated holiday collections. These are our most
            popular types of holidays that people are looking for.
          </SectionDescription>

          <SpecialFeaturesListContainer>
            <Swiper
              slidesPerView={5}
              centeredSlides={true}
              spaceBetween={20}
              loop={true}
              // pagination={{
              //   clickable: true,
              // }}

              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onRealIndexChange={(swiper) => {
                setActiveDot(swiper.realIndex % 5);
              }}
              // autoplay={{
              //   delay: 3000,
              //   disableOnInteraction: false,
              // }}
              navigation={{ prevEl: ".arrow-left", nextEl: ".arrow-right" }}
              modules={[Autoplay, Navigation]}
              className="swiper" // Remove the leading dot
              breakpoints={{
                // Specify breakpoints for responsive behavior
                768: {
                  slidesPerView: 4, // Show 1 slide when the width is below 768px
                },
              }}
            >
              <NavContainer className="nav-container">
                <div className="arrow-left arrow">
                  <Image
                    src={left_arrow}
                    width={16}
                    height={16}
                    alt="arrow-left"
                  />
                </div>

                <CustomPagination>
                  {[0, 1, 2, 3, 4].map((index) => (
                    <PaginationDot
                      key={index}
                      className={activeDot === index ? "active" : ""}
                      onClick={() => {
                        swiperRef.current?.slideToLoop(index);
                      }}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </CustomPagination>
                <div className="arrow-right arrow">
                  <Image
                    src={right_arrow}
                    width={16}
                    height={16}
                    alt="arrow-right"
                  />
                </div>
              </NavContainer>

              {swiperContents()}
            </Swiper>
          </SpecialFeaturesListContainer>
        </ContentContainer>
      </ComponentContainer>
    )
  );
};

export default SpecialFeatures;
