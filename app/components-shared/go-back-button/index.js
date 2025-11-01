"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

import arrow from "./images/arrow.png";

import { ComponentContainer, ContentContainer } from "./styles";

const GoBackButton = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    mounted && (
      <ComponentContainer>
        <ContentContainer>
          <Image
            src={arrow}
            width="16px"
            height="16px"
            alt="arrow"
            className="arrow_img"
            priority
          />
          Go Back
        </ContentContainer>
      </ComponentContainer>
    )
  );
};

export default GoBackButton;
