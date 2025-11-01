"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

import sr_logo from "./images/secret_retreat.png"
import map_icon from "./images/map_icon.svg"
import email_icon from "./images/email_icon.svg"


import {
    ComponentContainer,
    ContentContainer,
    Logo,
    Description,
    CTA,
    CountrySection,
    CountrySectionLabel,
    CountryList,
    CountryContainer,
    CountryName,
    PropertyName,
    MapEmailSection,
    Map,
    Email,
    CopyrightPrivacySection,
    Copyright,
    CopyrightYear,
    Privacy
} from "./styles";


const propertyListings = [
    {
        country: "United Kingdom",
        properties: ["The Bunker", "The Beach House", "Ultimate Gwithian Beach House"]
    },
    {
        country: "Spain",
        properties: ["Casa Azalea"]
    },
    {
        country: "ITALY",
        properties: ["Villa Carmina"]
    },
    {
        country: "THAILAND",
        properties: ["Samujana Villa 12", "Samujana Villa 16", "Samujana Villa 19"]
    },
    {
        country: "cambodia",
        properties: ["The Bale"]
    },
    {
        country: "indonesia",
        properties: ["The Samata"]
    },
    {
        country: "JAPAN",
        properties: ["Suiboku Loft 1", "Suiboku Loft 3"]
    },
    {
        country: "HONG KONG",
        properties: ["House 1967"]
    },
]

const Footer = () => {
    const d = new Date();
    const year = d.getFullYear();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        mounted && (
            <ComponentContainer id="footer">

                <ContentContainer>
                    <Logo>
                        <Image
                            src={sr_logo}
                            width={300}
                            height={75}
                            alt="secret-retreat-logo-footer"
                        />
                    </Logo>
                    <Description>
                        Secret Retreat specialises in luxury holiday rentals, providing unique accommodation across the globe, underpinned by our outstanding customer service.
                    </Description>
                    <CTA>
                        <div className="cta_text_container">
                            <span className="highlight">Contact us</span> now and let’s talk about your dream getaway.
                        </div>
                    </CTA>
                    <CountrySection>
                        <CountrySectionLabel>Discover your Perfect Getaway</CountrySectionLabel>
                        <CountryList>

                            {propertyListings?.map((propertyListing, index) => (
                                <CountryContainer key={index}>
                                    <CountryName>
                                        {propertyListing.country}
                                    </CountryName>
                                    {propertyListing.properties?.map((property, index) => (<PropertyName key={index}>{property}</PropertyName>))}
                                </CountryContainer>
                            ))}

                        </CountryList>
                    </CountrySection>
                    <MapEmailSection>
                        <Map>
                            <Image
                                src={map_icon}
                                width={18.87}
                                height={23.05}
                                alt="secret-retreat-logo-footer"
                            />
                            1D, 38 Peel Street, Central, Hong Kong</Map>
                        <Email>
                            <Image
                                className="email_icon"
                                src={email_icon}
                                width={18.87}
                                height={23.05}
                                alt="secret-retreat-logo-footer"
                            />
                            stay@secretretreat.com</Email>
                    </MapEmailSection>

                    <CopyrightPrivacySection>

                        <Copyright>
                            {/* <CopyrightYear>
                                ©{year}
                            </CopyrightYear> */}

                            <div>
                                <span className="highlight"> ©{year}</span>  SecretRetreat.com
                            </div>
                        </Copyright>

                        <Privacy>
                            <Link href="/privacy-policy">
                            Privacy Policy
                            </Link>
                        </Privacy>

                    </CopyrightPrivacySection>

                </ContentContainer>

            </ComponentContainer>
        )
    );
};

export default Footer;