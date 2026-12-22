"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";

import banner_img from "./images/banner.png";

import { ComponentContainer, ContentContainer, Description } from "./styles";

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
      href="/uk-properties"
      // onClick={handleClick}
    >
      UK Properties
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
            bannerTitle="VACATION ACCOMODATION IN UNITED KINGDOM"
            propertyName="Gwithian Beach"
            propertyLocation="Gwithian, United Kingdom"
            bannerTitleMaxWidth="820px"
          />

          <Description>
          There’s a lot to love about Gwithian holidays; nestled in St Ives Bay and with staggering views out over Godrevy Lighthouse, Gwithian beach remains a popular vacation destination thanks to golden sand, clear water and wild dunes that shelter the beach from the elements.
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
