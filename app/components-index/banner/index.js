"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

import banner_background from "./images/banner_background.png"

import {
    ComponentContainer,
    ContentContainer,
    DarkTransparentLayer,
    TextLayer,
    Title,
    Description,
    Button
} from "./styles";



const Banner = () => {

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        mounted && (
            <ComponentContainer id="Banner">

                <ContentContainer>

                    <Image
                        src={banner_background}
                        width={1920}
                        height={1080}
                        alt="banner"
                    />
                    <DarkTransparentLayer />
                    <TextLayer>
                        <Title>Discover Unparalleled Luxury
                        with Secret Retreat</Title>
                        <Description>
                        Explore our exquisite collection of luxury holiday rentals and curated travel experiences. Elevate your journey with comfort, style, and impeccable service. 
                        </Description>
                        <Button>
                        Explore Our Destinations
                        </Button>
                    </TextLayer>
                </ContentContainer>



            </ComponentContainer>
        )
    );
};

export default Banner;