"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';

import ExploreNow from "@/shared-components/explore-now";

import about_us_banner from "./images/about_us_banner.png"
import the_beach_house from "./images/the_beach_house.png"
import suiboku_loft from "./images/suiboku_loft.png"
import the_bale from "./images/the_bale.png"

import {
    ComponentContainer,
    ContentContainer,
    BannerSection,
    TextLayer,
    AboutUsSection,
    SectionHeading,
    SectionSubHeading,
    SectionDescription,
    OtherPropertiesSection,
    Property,
    OurStorySection,
    PropertyName,
    PropertyLocation
} from "./styles";



const Contents = () => {

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    function handleClick(event) {
        //event.preventDefault();
        console.info('You clicked a breadcrumb.');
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
            href="/about-us"
        // onClick={handleClick}
        >
            About Us
        </Link>,
    ];

    return (
        mounted && (
            <ComponentContainer >

                <ContentContainer>

                    <Stack spacing={2} style={
                        {
                            width: "100%",
                            height: "30px",
                            margin: "10px 0",
                            borderBottom: ".5px dashed lightgrey"
                        }
                    }>
                        <Breadcrumbs separator="›" aria-label="breadcrumb">
                            {breadcrumbs}
                        </Breadcrumbs>
                    </Stack>


                    <BannerSection>
                        <TextLayer>
                            <PropertyName>Villa Carmina</PropertyName>
                            <PropertyLocation>Todi, Italy</PropertyLocation>
                        </TextLayer>
                        <Image
                            src={about_us_banner}
                            width={1200}
                            height={675}
                            alt="about_us_banner"
                        />
                    </BannerSection>



                    <AboutUsSection>
                        <SectionHeading>About Us</SectionHeading>
                        <SectionSubHeading>We take pride in providing luxury experiences, providing unique accommodation across the globe, underpinned by our outstanding customer service.</SectionSubHeading>
                        <SectionDescription>Secret Retreat specialises in luxury holiday rentals, providing unique accommodation across the globe, underpinned by our outstanding customer service. From finding the ideal romantic getaway on the Thai island of Koh Samui, to helping you organise your family holiday in Spain, to planning the perfect wedding at an Italian Estate, your perfect holiday is our priority.</SectionDescription>
                    </AboutUsSection>


                    <OtherPropertiesSection>
                        <Property>
                            <TextLayer>
                                <PropertyName>The Beach House</PropertyName>
                                <PropertyLocation> Perranuthnoe, United Kingdom</PropertyLocation>
                            </TextLayer>
                            <Image
                                src={the_beach_house}
                                width={380}
                                height={214}
                                alt="the_beach_house"
                            />
                        </Property>

                        <Property>
                            <TextLayer>
                                <PropertyName>Suiboku Loft 1</PropertyName>
                                <PropertyLocation>Niseko, Japan</PropertyLocation>
                            </TextLayer>
                            <Image
                                src={suiboku_loft}
                                width={380}
                                height={214}
                                alt="the_beach_house"
                            />
                        </Property>

                        <Property>
                            <TextLayer>
                                <PropertyName>The Bale</PropertyName>
                                <PropertyLocation>Phnom Penh, Cambodia</PropertyLocation>
                            </TextLayer>
                            <Image
                                src={the_bale}
                                width={380}
                                height={214}
                                alt="the_beach_house"
                            />
                        </Property>

                    </OtherPropertiesSection>


                    <OurStorySection>
                        <SectionHeading className="our_story_heading">Our Story</SectionHeading>
                        <SectionDescription className="our_story_description">For over a decade we have owned and operated hotels and villas in Asia, right from the development phase to fully fledged holiday destinations. This has given us the opportunity to learn what makes the perfect getaway for our guests and how to provide them with the best possible customer service.<br /><br />

                            The increasing popularity and desire for private rentals over commercial hotel stays lead us to create Secret Retreats. We wanted to provide our customers with a unique experience; luxury, concierge style service combined with privacy and a holiday they could really make their own.<br /><br />

                            With an ever-expanding portfolio of properties spread across Asia and Europe we now have the ability to cater to all kinds of holidays. We have built the knowledge and have earned a reputation as leading provider of luxury holiday rentals.</SectionDescription>
                    </OurStorySection>

                    <ExploreNow/>


                </ContentContainer>

            </ComponentContainer>
        )
    );
};

export default Contents;