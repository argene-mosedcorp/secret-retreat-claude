"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";

import {
  ComponentContainer,
  ContentContainer,
  PropertyContainer,
  ImageContainer,
  TextContainer,
  PropertyName,
  PropertyLocation,
  PropertyDescription,
  PricesCapacityContainer,
  PricesCapacityContainerMobile,
  PricePerNight,
  PricePerWeek,
  Capacity,
  ForInviteOnly,
} from "./styles";

import FilterFunction from "@/components/filter-function";
import diamond_separator from "./images/diamond_separator.png";
import dotted_line from "./images/dotted_line.png";

import { getPropertyListing } from "@/shared-components/helpers";

const Contents = () => {
  const [mounted, setMounted] = useState(false);
  const [properties, setProperties] = useState(null);
  

  useEffect(() => {
    setMounted(true);
    setProperties(getPropertyListing());
  }, []);

  // function filterAndSortProperties(
  //   data,
  //   country,
  //   capacityOrder = null,
  //   priceOrder = null
  // ) {
  //   return (
  //     data
  //       // Step 1: Filter by country (if provided)
  //       .filter((property) => !country || property.country === country)
  //       // Step 2: Sort only if needed
  //       .sort((a, b) => {
  //         // If both orders are null, keep original order
  //         if (!capacityOrder && !priceOrder) return 0;

  //         // Compare capacity if order is provided
  //         if (capacityOrder) {
  //           let capacityComparison =
  //             capacityOrder === "asc"
  //               ? a.capacity_min - b.capacity_min
  //               : b.capacity_min - a.capacity_min;

  //           if (capacityComparison !== 0) return capacityComparison;
  //         }

  //         // Compare price if order is provided
  //         if (priceOrder) {
  //           return priceOrder === "asc"
  //             ? a.price_per_night - b.price_per_night
  //             : b.price_per_night - a.price_per_night;
  //         }

  //         return 0; // No sorting change
  //       })
  //   );
  // }

  function filterAndSortProperties(
    data,
    country,
    capacityOrder = null,
    priceOrder = null
  ) {
    const sortFilterProperties = getPropertyListing()
      // Step 1: Filter by country (if provided)
      .filter((property) => !country || property.country === country)
      // Step 2: Sort only if needed
      .sort((a, b) => {
        // If both orders are null, keep original order
        if (!capacityOrder && !priceOrder) return 0;

        // Compare capacity if order is provided
        if (capacityOrder) {
          let capacityComparison =
            capacityOrder === "asc"
              ? a.capacity_min - b.capacity_min
              : b.capacity_min - a.capacity_min;

          if (capacityComparison !== 0) return capacityComparison;
        }

        // Compare price if order is provided
        if (priceOrder) {
          return priceOrder === "asc"
            ? a.price_per_night - b.price_per_night
            : b.price_per_night - a.price_per_night;
        }
        return 0; // No sorting change
      });

    console.log("sortFilterProperties -- ", sortFilterProperties);
    setProperties(sortFilterProperties)
  }

  function handleClick(event) {
    //event.preventDefault();
    console.info("You clicked a breadcrumb.");
  }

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
  ];

  return (
    mounted && (
      <ComponentContainer>
        <ContentContainer>
          <Stack
            spacing={2}
            style={{
              width: "100%",
              height: "30px",
              margin: "10px 0 0",
              borderBottom: ".5px dashed lightgrey",
            }}
          >
            <Breadcrumbs separator="›" aria-label="breadcrumb">
              {breadcrumbs}
            </Breadcrumbs>
          </Stack>

          <FilterFunction
            properties={properties}
            filterAndSortProperties={filterAndSortProperties}
          />

          {properties?.map((property, index) => (
            <Link
              href={`our-properties/${property.slug}`}
              style={{
                display: "flex",
                justifyContent: "center",
                width: "100%",
                textDecoration: "none",
                color: "inherit",
              }}
              key={index}
            >
              <PropertyContainer>
                <ImageContainer>
                  <Image
                    src={property.images[0].image.src}
                    width={350}
                    height={200}
                    className="property_image"
                    alt="property_image"
                  />
                </ImageContainer>
                <TextContainer>
                  <PropertyName>{property.name}</PropertyName>
                  <PropertyLocation>
                    {property.location}, {property.country}
                  </PropertyLocation>
                  <PropertyDescription>
                    {property.description}
                  </PropertyDescription>

                  <ForInviteOnly>
                    {property.for_invite_only == true && property.note}
                  </ForInviteOnly>
                  {property.for_invite_only == false && (
                    <>
                      <PricesCapacityContainer>
                        {property.price_per_night || property.price_per_week
                          ? `Pricing: `
                          : ""}
                        <PricePerNight>
                          {property.price_per_night && (
                            <>
                              {`£${property.price_per_night}`}{" "}
                              <span>per night</span>
                            </>
                          )}
                        </PricePerNight>
                        {property.price_per_night &&
                          property.price_per_week && (
                            <Image
                              src={diamond_separator}
                              width="8px"
                              height="8px"
                              alt="diamond_separator"
                              style={{ margin: "0 10px" }}
                            />
                          )}
                        <PricePerWeek>
                          {property.price_per_week && (
                            <>
                              {`£${property.price_per_week}`}{" "}
                              <span>per week</span>
                            </>
                          )}
                        </PricePerWeek>
                        {property.price_per_night || property.price_per_week ? (
                          <Image
                            src={dotted_line}
                            width="1px"
                            height="50px"
                            alt="dotted_line"
                            style={{ margin: "0 10px" }}
                          />
                        ) : (
                          ""
                        )}
                        <Capacity>
                          {property.capacity_min && (
                            <>
                              <span>Capacity</span>{" "}
                              {`${property.capacity_min} ${
                                property.capacity_max
                                  ? -property.capacity_max
                                  : ""
                              }`}{" "}
                              pax
                            </>
                          )}
                        </Capacity>
                      </PricesCapacityContainer>
                      <PricesCapacityContainerMobile>
                        <div className="top_portion">
                          <PricePerNight>
                            {property.price_per_night && (
                              <>
                                {`£${property.price_per_night}`}{" "}
                                <span>per night</span>
                              </>
                            )}
                          </PricePerNight>
                          {property.price_per_night &&
                            property.price_per_week && (
                              <Image
                                src={diamond_separator}
                                width="8px"
                                height="8px"
                                alt="diamond_separator"
                                className="diamond_separator"
                              />
                            )}
                          <PricePerWeek>
                            {property.price_per_week && (
                              <>
                                {`£${property.price_per_week}`}{" "}
                                <span>per week</span>
                              </>
                            )}
                          </PricePerWeek>
                        </div>
                        {property.price_per_night || property.price_per_week ? (
                          <div className="divider"></div>
                        ) : (
                          ""
                        )}
                        <div className="bottom_portion">
                          <Capacity>
                            {property.capacity_min && (
                              <>
                                <span>Capacity</span>{" "}
                                {`${property.capacity_min} ${
                                  property.capacity_max
                                    ? -property.capacity_max
                                    : ""
                                }`}{" "}
                                pax
                              </>
                            )}
                          </Capacity>
                        </div>
                      </PricesCapacityContainerMobile>
                    </>
                  )}
                </TextContainer>
              </PropertyContainer>
            </Link>
          ))}
        </ContentContainer>
      </ComponentContainer>
    )
  );
};

export default Contents;
