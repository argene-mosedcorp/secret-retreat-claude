"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";

import banner_img from "./images/banner.png";

import {
  ComponentContainer,
  ContentContainer,
  Description,
} from "./styles";

import PropertiesCard from "@/app/components-shared/properties-card";
import CardContainer from "@/app/components-shared/card-container";
import GoBackButton from "@/app/components-shared/go-back-button";
import ShareableBanner from "@/app/components-shared/shareable-banner";

import { getPropertyListing } from "@/shared-components/helpers";

// Curated selection shown on this page (unchanged from the original design).
// Cards are built from the central property data so PropertiesCard receives
// the shape it expects (images[].image, accomodation_section.badges, slug).
const FEATURED_PROPERTY_SLUGS = [
  "ultimate-gwithian-beach-house",
  "casa-azalea",
  "the-bunker",
];

const getFeaturedProperties = () => {
  const listing = getPropertyListing();
  return FEATURED_PROPERTY_SLUGS.map((slug) =>
    listing.find((property) => property.slug === slug)
  ).filter(Boolean);
};

const Contents = () => {
  const [mounted, setMounted] = useState(false);
  const properties = getFeaturedProperties();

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
      key="3"
      color="inherit"
      href="/24-7-concierge-service"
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
