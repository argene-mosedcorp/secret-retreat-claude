"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { color } from "@/app/variables";

import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";

import map_pin from "./images/map_pin.png";
import camera_icon from "./images/camera_icon.png";
import arrow from "./images/arrow.png";

import {
  ComponentContainer,
  ContentContainer,
  TitleAndButtonsContainer,
  PropertyName,
  EnquireButton,
  BookButton,
  Subtitle,
  Description,
  ImageContainer,
  MainImageContainer,
  OtherImageContainer,
  LocationPriceContainer,
  Location,
  PriceContainer,
  Price,
  PriceDivider,
  LocationPriceDivider,
  InfoAndGuideLines,
  SubtitleDescContainer,
  BookingGuideLinesContainer,
  BookingGuideLinesTitle,
  BookingGuideLinesItems,
  LayoutAccomodationsSection,
  LayoutAccomodationsLabel,
  LayoutAccomodationsTabsSection,
  LayoutAccomodationsTab,
  TabTextContainer,
  LayoutAccomodationsDetails,
  LayoutAccomodationsDetailsText,
  MoreDetails,
  LayoutAccomodationsDetailsImageContainer,
  TabMarker,
  SectionDivider,
  AboutSectionHeading,
  AboutSection,
  ChipSection,
  Chip,
  AboutSubSection,
  AboutSubSectionLabel,
  AboutSubSectionListContainer,
  AreaSectionHeading,
  AreaSection,
  AreaSectionSubHeading,
  AreaSectionDescription,
  MapContainer,
  TabsContainer,
  TabItemsContainer,
  TabItem,
  TabsContentContainer,
} from "./styles";

// import { data } from "@/app/property/components/data.js";

// import { data as bunker } from "@/api/static-data/the-bunker/index.js";
// import { data } from "@/api/static-data/the-bunker/index.js";
// import { data } from "@/api/static-data/the-beach-house/index.js";
// import { data } from "@/api/static-data/ultimate-gwithian-beach-house/index.js";
// import { data } from "@/api/static-data/casa-azalea/index.js";
// import { data } from "@/api/static-data/villa-carmina/index.js";
// import { data } from "@/api/static-data/cheung-chau-house/index.js";
// import { data } from "@/api/static-data/the-bale/index.js";
// import { data } from "@/api/static-data/the-samata/index.js";
// import { data } from "@/api/static-data/suiboku/index.js";
import { data } from "@/data/static-data/samujana/index.js";

const Contents = () => {
  const [mounted, setMounted] = useState(false);
  const [selectedSubTabIndex, setSelectedSubTabIndex] = useState(0);
  const [selectedLayoutTabIndex, setSelectedLayoutTabIndex] = useState(0);
  const [expandDetails, setExpandDetails] = useState(false);

  useEffect(() => {
    //console.log("data: ", data);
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
      href="/properties"
      // onClick={handleClick}
    >
      Properties
    </Link>,
    <Link
      className="breadcrumb_text"
      underline="hover"
      key="2"
      color="inherit"
      href="/property"
      // onClick={handleClick}
    >
      The Bunker
    </Link>,
  ];

  const BreadcrumbsSection = () => {
    return (
      <>
        <Stack
          spacing={2}
          style={{
            width: "100%",
            margin: "10px 0",
            borderBottom: ".5px dashed lightgrey",
          }}
        >
          <Breadcrumbs separator="›" aria-label="breadcrumb">
            {breadcrumbs}
          </Breadcrumbs>
        </Stack>
      </>
    );
  };

  const AboveFold = () => {
    return (
      <>
        <TitleAndButtonsContainer>
          <PropertyName>{data.name}</PropertyName>
          <div style={{ display: "flex" }}>
            {data.enquire_button && <EnquireButton>Enquire</EnquireButton>}
            {data.book_button && <BookButton>Book Now</BookButton>}
          </div>
        </TitleAndButtonsContainer>
        <ImageContainer>
          <MainImageContainer>
            <Image
              src={data.images[0].image}
              width="800px"
              height="450px"
              alt="property_main_image"
            />
          </MainImageContainer>
          <OtherImageContainer>
            <div>
              <Image
                src={data.images[1].image}
                width="390px"
                height="220px"
                alt="property_2nd_image"
              />
            </div>
            <div>
              <Image
                src={data.images[2].image}
                width="390px"
                height="220px"
                alt="property_3rd_image"
              />
            </div>
          </OtherImageContainer>
        </ImageContainer>

        <LocationPriceContainer>
          <Location>
            <Image src={map_pin} width={30} height={30} alt={"map_pin"} />
            {data.location}
          </Location>
          <LocationPriceDivider />
          <PriceContainer>
            {data.price_per_night && (
              <Price>
                {`£${data.price_per_night.toLocaleString()} `}
                <span>per night</span>
              </Price>
            )}
            <PriceDivider />
            {data.price_per_week && (
              <Price>
                {`£${data.price_per_week.toLocaleString()} `}
                <span>per week</span>
              </Price>
            )}
          </PriceContainer>
        </LocationPriceContainer>

        <InfoAndGuideLines>
          <SubtitleDescContainer>
            <Subtitle>{data.subtitle}</Subtitle>
            <Description>{data.description}</Description>
          </SubtitleDescContainer>
          {data.booking_guidelines && (
            <BookingGuideLinesContainer>
              <BookingGuideLinesTitle>
                Booking Guidelines
              </BookingGuideLinesTitle>
              {data.booking_guidelines.map((item, index) => (
                <BookingGuideLinesItems key={index}>
                  <span>{item.field_name}</span>
                  {item.value}
                </BookingGuideLinesItems>
              ))}
            </BookingGuideLinesContainer>
          )}
        </InfoAndGuideLines>
      </>
    );
  };

  const LayoutAccomodations = () => {
    return (
      <LayoutAccomodationsSection>
        <LayoutAccomodationsLabel>
          {data.layout_accomodations.label}
        </LayoutAccomodationsLabel>
        <LayoutAccomodationsTabsSection>
          {data.layout_accomodations.tabs.map((tab, index) => (
            <LayoutAccomodationsTab
              onClick={() => setSelectedLayoutTabIndex(index)}
              key={index}
            >
              <TabTextContainer
                style={{
                  color:
                    index == selectedLayoutTabIndex
                      ? color.dark_gray
                      : color.bright_red,
                }}
              >
                {tab.name}
                {index == selectedLayoutTabIndex ? <TabMarker /> : ""}
              </TabTextContainer>
            </LayoutAccomodationsTab>
          ))}
        </LayoutAccomodationsTabsSection>

        <LayoutAccomodationsDetails expanddetails={expandDetails.toString()}>
          <LayoutAccomodationsDetailsText>
            <div className="name">
              {data.layout_accomodations.tabs[selectedLayoutTabIndex].name}
            </div>
            <br />
            <div
              className="description"
              dangerouslySetInnerHTML={{
                __html:
                  data.layout_accomodations.tabs[selectedLayoutTabIndex]
                    .description,
              }}
            />
            <br />
            <MoreDetails
              onClick={() => {
                setExpandDetails(!expandDetails);
              }}
            >
              See more details
              <Image src={arrow} width="24px" height="24px" alt="arrow" />
            </MoreDetails>
          </LayoutAccomodationsDetailsText>
          <LayoutAccomodationsDetailsImageContainer>
            <Image
              src={data.layout_accomodations.tabs[selectedLayoutTabIndex].image}
              width="480px"
              height="270px"
              alt="layout_accomodation_image"
            />
            <div className="image_note">
              To view images on each floor, please click on the{" "}
              <span style={{ width: "24px", height: "24px" }}>
                <Image
                  src={camera_icon}
                  width="24px"
                  height="24px"
                  alt="camera_icon"
                />
              </span>
              icon(s)
            </div>
          </LayoutAccomodationsDetailsImageContainer>
        </LayoutAccomodationsDetails>
      </LayoutAccomodationsSection>
    );
  };

  const About = () => {
    return (
      <>
        <AboutSectionHeading>About the Place</AboutSectionHeading>
        <AboutSection>
          <ChipSection>
            {data.about.chips.map((chip, index) => (
              <Chip key={index}>
                <Image
                  src={chip.image}
                  width="30px"
                  height="30px"
                  alt="chip_image"
                />
                <span className="label">{chip.label}</span>
                <span className="value">{chip.value}</span>
              </Chip>
            ))}
          </ChipSection>

          <AboutSubSection>
            {data.about.tabs && (
              <>
                <AboutSubSectionLabel>
                  {data.about.tabs.label}
                </AboutSubSectionLabel>
                <TabsContainer>
                  <TabItemsContainer>
                    {data.about.tabs.tab_items.map((tab, index) => (
                      <TabItem
                        style={{
                          color:
                            index == selectedSubTabIndex
                              ? color.dark_gray
                              : color.bright_red,
                          borderLeft:
                            index == selectedSubTabIndex
                              ? `4px solid ${color.bright_red}`
                              : "",
                        }}
                        onClick={() => setSelectedSubTabIndex(index)}
                        key={index}
                      >
                        {tab.tab_name}
                      </TabItem>
                    ))}
                  </TabItemsContainer>
                  <TabsContentContainer>
                    {data.about.tabs.tab_items[selectedSubTabIndex].tab_content}
                  </TabsContentContainer>
                </TabsContainer>
              </>
            )}

            {data.about.sub_section_list?.map((sub_section, index) => (
              <div key={index}>
                <AboutSubSectionLabel>{sub_section.label}</AboutSubSectionLabel>
                <AboutSubSectionListContainer
                  dark_background={sub_section.dark_background.toString()}
                >
                  <ul>
                    {sub_section.list_items.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </AboutSubSectionListContainer>
                {data.about.sub_section_list.length == index + 1 ? (
                  ""
                ) : (
                  <SectionDivider />
                )}
              </div>
            ))}
          </AboutSubSection>
        </AboutSection>
      </>
    );
  };

  const Area = () => {
    return (
      data.area && (
        <>
          <AreaSectionHeading>The Area</AreaSectionHeading>
          <AreaSection>
            {data.area.image && (
              <Image
                src={data.area.image}
                width="1160px"
                height="614px"
                alt="chip_image"
              />
            )}

            {data.area.subheading && <AreaSectionSubHeading>
              {data.area.subheading}
            </AreaSectionSubHeading>}
            <AreaSectionDescription
              dangerouslySetInnerHTML={{
                __html: data.area.description,
              }}
            />
          </AreaSection>
        </>
      )
    );
  };

  const Map = () => {
    return data.map && <MapContainer>{data.map}</MapContainer>;
  };

  return (
    mounted && (
      <ComponentContainer>
        <ContentContainer>
          {BreadcrumbsSection()}
          {AboveFold()}
          <SectionDivider />
          {LayoutAccomodations()}
          {About()}
          {Area()}
          {Map()}
        </ContentContainer>
      </ComponentContainer>
    )
  );
};

export default Contents;
