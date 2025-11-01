"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { color } from "@/app/variables";

import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";

import banner_img from "./images/banner.png";
import ultimate_gwithian from "./images/ultimate_gwithian.png";
import casa_azalea from "./images/casa_azalea.png";
import the_bunker from "./images/the_bunker.png";
import the_beach_house from "./images/the_beach_house.png";
import villa_carmina from "./images/villa_carmina.png";

import {
  ComponentContainer,
  ContentContainer,
  Description,
} from "./styles";

import PropertiesCard from "@/app/components-shared/properties-card";
import CardContainer from "@/app/components-shared/card-container";
import GoBackButton from "@/app/components-shared/go-back-button";
import ShareableBanner from "@/app/components-shared/shareable-banner";

const properties = [
  {
    images: [ultimate_gwithian, ultimate_gwithian, ultimate_gwithian],
    location: "Gwithian, United Kingdom",
    name: "Ultimate Gwithian Beach House",
    description:
      "A Three-level  Beach-Front House located in the midst of the Gwithian Towans with unborken views over St. Ives Bay. Fully furnished with beach/surfing equipment. Great for group holidays.",
    badges: [
      { name: "From £1,000 per night", color: "dark_gray" },
      { name: "10-16 pax", color: "dark_gray" },
    ],
    color_badge: color.white,
    color_card: color.beige,
  },
  {
    images: [casa_azalea, casa_azalea, casa_azalea],
    location: "Sotogrande, Spain",
    name: "Casa Azalea",
    description:
      "This spectacular, south-facing, 7-bedroom villa is located within the prestigious gated community of Sotogrande Costa with its golden beaches, as well as a magnificent yachting marina which offers tapas and fine-dining experiences.",
    badges: [
      { name: "From £1,100 per night", color: "dark_gray" },
      { name: "16-20 pax", color: "dark_gray" },
    ],
    color_badge: color.white,
    color_card: color.beige,
  },
  {
    images: [the_bunker, the_bunker, the_bunker],
    location: "Wimbledon, United Kingdom",
    name: "The Bunker",
    description:
      "A 5,000 sq ft subterranean entertainment complex in Wimbledon equipped with a bar area, bowling lanes, a gym and a 17-seater iMax Theatre. Great for private gatherings.",
    badges: [
      { name: "From £10,000 per night", color: "dark_gray" },
      { name: "50 pax", color: "dark_gray" },
    ],
    color_badge: color.white,
    color_card: color.beige,
  },
  // {
  //   images: [the_beach_house, the_beach_house, the_beach_house],
  //   location: "Perranuthnoe, United Kingdom",
  //   name: "The Beach House",
  //   description:
  //     "Sitting on a cliff-top position, this two-property beach house has  unbroken panoramic views of the seafront that  sits in a plot of 2.5 acres including a meadow, surrounded by Cornish hedges on three sides providing guests with private and quiet escape from the city.",
  //   badges: [
  //     { name: "From £1,000 per night", color: "dark_gray" },
  //     { name: "12-16 pax", color: "dark_gray" },
  //   ],
  //   color_badge: color.white,
  //   color_card: color.beige
  // },
  // {
  //   images: [villa_carmina, villa_carmina, villa_carmina],
  //   location: "Todi, Italy",
  //   name: "Villa Carmina",
  //   description:
  //     "This ancient Italian estate is a hamlet development comprising four beautifully-renovated stone villas, sleeping 24 at full capacity. Villas can be rented separately, but are more typically utilised as a single venue for weddings, corporate gatherings, or exclusive extended-family holidays.",
  //   badges: [{ name: "By Personal Invitation Only", color: "bright_red" }],
  //   color_badge: color.white,
  //   color_card: color.beige
  // },
];

const Contents = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const breadcrumbs = [
    <Link
      className="breadcrumb_text"
      underline="hover"
      key="1"
      color="inherit"
      href="/"
      // onClick={handleClick}
    >
      Home
    </Link>,
    <Link
      className="breadcrumb_text"
      underline="hover"
      key="2"
      color="inherit"
      href="/our-properties"
      // onClick={handleClick}
    >
      Our Properties
    </Link>,
    <Link
      className="breadcrumb_text"
      underline="hover"
      key="2"
      color="inherit"
      href="/our-properties"
      // onClick={handleClick}
    >
      24/7 Concierge Service
    </Link>,
  ];

  return (
    mounted && (
      <ComponentContainer>
        <ContentContainer>
          <Stack
            spacing={2}
            style={{
              width: "100%",
              //height: "30px",
              margin: "10px 0",
              borderBottom: ".5px dashed lightgrey",
            }}
          >
            <Breadcrumbs separator="›" aria-label="breadcrumb">
              {breadcrumbs}
            </Breadcrumbs>
          </Stack>

          <ShareableBanner 
          bannerImage={banner_img}
          bannerTitle="24/7 Concierge Service"
          propertyName="Samujana"
          propertyLocation="Koh Samui, Thailand"
          bannerTitleMaxWidth="635px"
          />

          <Description>
            Indulge in the epitome of personalized service with our 24/7
            Concierge Service. Whether you're planning a spontaneous getaway or
            a meticulously organized adventure, our dedicated concierge team is
            at your service around the clock. From securing last-minute
            reservations at exclusive restaurants to arranging bespoke travel
            itineraries, our concierge service ensures that every detail of your
            journey is seamlessly taken care of. Whether you're exploring a
            bustling city, unwinding in a tranquil retreat, or embarking on a
            grand adventure, our concierge service is your gateway to a truly
            unforgettable experience, tailored precisely to your preferences and
            needs
          </Description>

          <CardContainer>
            {properties.map((property, index) => (
              <PropertiesCard property={property} key={index} />
            ))}
          </CardContainer>
        </ContentContainer>
      </ComponentContainer>
    )
  );
};

export default Contents;
