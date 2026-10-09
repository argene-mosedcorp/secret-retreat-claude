"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

import { color } from "@/app/variables";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

import secret_retreat_logo from "./images/secret_retreat_logo.png";
import ultimate_gwithian from "./images/ultimate_gwithian.png";
import casa_azalea from "./images/casa_azalea.png";
import the_bunker from "./images/the_bunker.png";
import the_beach_house from "./images/the_beach_house.png";
import villa_carmina from "./images/villa_carmina.png";

import {
  ComponentContainer,
  ContentContainer,
  SectionHeading,
  SectionDescription,
  OptionsContainer,
  Option,
  ViewAccomodationsBtn,
} from "./styles";

import PropertiesCard from "@/app/components-shared/properties-card";
import CardContainer from "@/app/components-shared/card-container";

import { getPropertyListing } from "@/shared-components/helpers";

import { accomodationCategories } from "@/data/static-data/accomodation-categories";


// const properties = [
  // {
  //   images: [ultimate_gwithian, ultimate_gwithian, ultimate_gwithian],
  //   location: "Gwithian, United Kingdom",
  //   name: "Ultimate Gwithian Beach House",
  //   description:
  //     "A Three-level  Beach-Front House located in the midst of the Gwithian Towans with unborken views over St. Ives Bay. Fully furnished with beach/surfing equipment. Great for group holidays.",
  //   badges: [
  //     { name: "From £1,000 per night", color: "dark_gray" },
  //     { name: "10-16 pax", color: "dark_gray" },
  //   ],
  //   color_badge: color.beige,
  //   color_card: color.white,
  //   accomodation_category: accomodationCategories[0].id,
  // },
  // {
  //   images: [casa_azalea, casa_azalea, casa_azalea],
  //   location: "Sotogrande, Spain",
  //   name: "Casa Azalea",
  //   description:
  //     "This spectacular, south-facing, 7-bedroom villa is located within the prestigious gated community of Sotogrande Costa with its golden beaches, as well as a magnificent yachting marina which offers tapas and fine-dining experiences.",
  //   badges: [
  //     { name: "From £1,100 per night", color: "dark_gray" },
  //     { name: "16-20 pax", color: "dark_gray" },
  //   ],
  //   color_badge: color.beige,
  //   color_card: color.white,
  //   accomodation_category: accomodationCategories[0].id,
  // },
  // {
  //   images: [the_bunker, the_bunker, the_bunker],
  //   location: "Wimbledon, United Kingdom",
  //   name: "The Bunker",
  //   description:
  //     "A 5,000 sq ft subterranean entertainment complex in Wimbledon equipped with a bar area, bowling lanes, a gym and a 17-seater iMax Theatre. Great for private gatherings.",
  //   badges: [
  //     { name: "From £10,000 per night", color: "dark_gray" },
  //     { name: "50 pax", color: "dark_gray" },
  //   ],
  //   color_badge: color.beige,
  //   color_card: color.white,
  //   accomodation_category: accomodationCategories[0].id,
  // },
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
  //   color_badge: color.beige,
  //   color_card: color.white,
  //   accomodation_category: accomodationCategories[0].id,
  // },
  // {
  //   images: [villa_carmina, villa_carmina, villa_carmina],
  //   location: "Todi, Italy",
  //   name: "Villa Carmina",
  //   description:
  //     "This ancient Italian estate is a hamlet development comprising four beautifully-renovated stone villas, sleeping 24 at full capacity. Villas can be rented separately, but are more typically utilised as a single venue for weddings, corporate gatherings, or exclusive extended-family holidays.",
  //   badges: [{ name: "By Personal Invitation Only", color: "bright_red" }],
  //   color_badge: color.beige,
  //   color_card: color.white,
  //   accomodation_category: accomodationCategories[0].id,
  // },
  // {
  //   images: [villa_carmina, villa_carmina, villa_carmina],
  //   location: "Todi, Italy",
  //   name: "Villa Carmina",
  //   description:
  //     "This ancient Italian estate is a hamlet development comprising four beautifully-renovated stone villas, sleeping 24 at full capacity. Villas can be rented separately, but are more typically utilised as a single venue for weddings, corporate gatherings, or exclusive extended-family holidays.",
  //   badges: [{ name: "By Personal Invitation Only", color: "bright_red" }],
  //   color_badge: color.beige,
  //   color_card: color.white,
  //   accomodation_category: accomodationCategories[1].id,
  // },
// ];

let properties = null;

const Accomodations = () => {
  const [mounted, setMounted] = useState(false);
  const [selectedAccomodationCategory, setSelectedAccomodationCategory] =
    useState(0);

  useEffect(() => {
    properties = getPropertyListing();
    setMounted(true);
  }, []);

  // useEffect(() => {
  //   console.log(
  //     "selectedAccomodationCategory - ",
  //     selectedAccomodationCategory,
  //   );
  // }, [selectedAccomodationCategory]);

  return (
    mounted && (
      <ComponentContainer id="accomodations">
        <ContentContainer>
          <Image
            src={secret_retreat_logo}
            width="20.64px"
            height="27.9px"
            alt="secret_retreat_logo"
            style={{ marginBottom: "10px" }}
          />

          <SectionHeading>ACCOMODATIONS</SectionHeading>

          <SectionDescription>
            Indulge in exceptional luxury and comfort with our elegantly
            designed holiday rentals, offering premium amenities and stunning
            views.
          </SectionDescription>

          <OptionsContainer>
            {accomodationCategories.map((accomodationCategory, index) => (
              <Option
                onClick={() =>
                  setSelectedAccomodationCategory(accomodationCategory.id)
                }
                key={index}
              >
                {accomodationCategory.name}
              </Option>
            ))}

            {/*<Option>Europe</Option>
            <Option>Asia</Option>
            <Option>Events Place</Option> */}

          </OptionsContainer>

          <CardContainer>
            {properties.map(
              (property, index) =>
                property.accomodation_section.category ===
                  selectedAccomodationCategory && (
                  <PropertiesCard
                    property={property}
                    color_badge={property.color_badge}
                    color_card={property.color_card}
                    key={index}
                  />
                ),
            )}
          </CardContainer>

          <ViewAccomodationsBtn>VIEW ALL ACCOMMODATIONS</ViewAccomodationsBtn>
        </ContentContainer>
      </ComponentContainer>
    )
  );
};

export default Accomodations;
