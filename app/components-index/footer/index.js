"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import sr_logo from "./images/secret_retreat.png";
import map_icon from "./images/map_icon.svg";
import email_icon from "./images/email_icon.svg";

import { getPropertyListing } from "@/shared-components/helpers";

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
  Privacy,
} from "./styles";

const Footer = () => {
  const year = new Date().getFullYear();

  const [mounted, setMounted] = useState(false);
  const [propertiesData, setPropertiesData] = useState([]);

  useEffect(() => {
    setMounted(true);

    const data = getPropertyListing();

    setPropertiesData(data);

    console.log("getPropertyListing() -- ", data);
  }, []);

  /**
   * Desired country order
   */
  const countryOrder = [
    "United Kingdom",
    "Spain",
    "Italy",
    "Thailand",
    "Cambodia",
    "Indonesia",
    "Japan",
    "Hong Kong",
  ];

  /**
   * Temporary country corrections.
   *
   * These can eventually be fixed directly
   * inside getPropertyListing().
   */
  const propertyCountryOverrides = {
    "Casa Azalea": "Spain",
    "Villa Carmina": "Italy",
  };

  /**
   * Group properties by country
   * and arrange countries in the desired order.
   */
  const propertyListings = countryOrder
    .map((country) => {
      const properties = propertiesData
        .filter((property) => {
          const actualCountry =
            propertyCountryOverrides[property.name] || property.country;

          return (
            actualCountry?.toLowerCase() === country.toLowerCase()
          );
        })
        .map((property) => ({
          name: property.name,
          slug: property.slug,
        }));

      return {
        country,
        properties,
      };
    })
    .filter((country) => country.properties.length > 0);

  console.log("propertyListings -- ", propertyListings);

  if (!mounted) {
    return null;
  }

  return (
    <ComponentContainer id="footer">
      <ContentContainer>

        {/* Logo */}
        <Logo>
          <Image
            src={sr_logo}
            width={300}
            height={75}
            alt="Secret Retreat logo"
          />
        </Logo>

        {/* Description */}
        <Description>
          Secret Retreat specialises in luxury holiday rentals, providing
          unique accommodation across the globe, underpinned by our
          outstanding customer service.
        </Description>

        {/* CTA */}
        <CTA>
          <div className="cta_text_container">
            <span className="highlight">Contact us</span> now and let’s talk
            about your dream getaway.
          </div>
        </CTA>

        {/* Countries / Properties */}
        <CountrySection>
          <CountrySectionLabel>
            Discover your Perfect Getaway
          </CountrySectionLabel>

          <CountryList>
            {propertyListings.map((propertyListing) => (
              <CountryContainer key={propertyListing.country}>

                <CountryName>
                  {propertyListing.country}
                </CountryName>

                {propertyListing.properties.map((property) => (
                  <PropertyName key={property.slug}>
                    <Link href={`/our-properties/${property.slug}`}>
                      {property.name}
                    </Link>
                  </PropertyName>
                ))}

              </CountryContainer>
            ))}
          </CountryList>
        </CountrySection>

        {/* Address / Email */}
        <MapEmailSection>

          <Map>
            <Image
              src={map_icon}
              width={18.87}
              height={23.05}
              alt="Location"
            />

            1D, 38 Peel Street, Central, Hong Kong
          </Map>

          <Email>
            <Image
              className="email_icon"
              src={email_icon}
              width={18.87}
              height={23.05}
              alt="Email"
            />

            stay@secretretreat.com
          </Email>

        </MapEmailSection>

        {/* Copyright / Privacy */}
        <CopyrightPrivacySection>

          <Copyright>
            <CopyrightYear>
              ©{year}
            </CopyrightYear>

            <div>
              SecretRetreat.com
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
  );
};

export default Footer;