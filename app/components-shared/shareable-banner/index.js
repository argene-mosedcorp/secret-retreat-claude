"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

import {
  ComponentContainer,
  BannerOverlay,
  BannerTitle,
  PropertyName,
  PropertyLocation,
} from "./styles";

import GoBackButton from "../go-back-button";

const ShareableBanner = ({
  bannerImage,
  bannerTitle,
  propertyName,
  propertyLocation,
  bannerTitleMaxWidth
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    mounted && (
      <ComponentContainer>
        <BannerOverlay>
          <div style={{ width: "100%" }}>
            <GoBackButton />
          </div>
          <BannerTitle style={{maxWidth:bannerTitleMaxWidth}}>{bannerTitle}</BannerTitle>
          <div style={{ width: "100%" }}>
            <PropertyName>{propertyName}</PropertyName>
            <PropertyLocation>{propertyLocation}</PropertyLocation>
          </div>
        </BannerOverlay>
        <Image
          src={bannerImage}
          width={1200}
          height={600}
          alt="concierge__banner"
        />
      </ComponentContainer>
    )
  );
};

export default ShareableBanner;
