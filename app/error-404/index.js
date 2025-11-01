"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ComponentContainer,
  ContentContainer,
  PageHeading,
  PageSubheading,
  PageBody,
  GrayBox,
} from "./styles";

const Error404 = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    mounted && (
      <ComponentContainer id="Error404">
        <ContentContainer>
          <PageHeading>Oops! Room Not Found!</PageHeading>
          <PageSubheading>Error 404: The Suite Escape</PageSubheading>
          <PageBody>
            It seems you've wandered down a corridor that leads nowhere. <br />
            The room you’re looking for must be hiding, or perhaps it’s just
            taking a little vacation of its own!
          </PageBody>

          <GrayBox>
            <div>What to do now?</div>
            <ul>
                <li>Return to the Lobby: Head back to our <span><Link href="/">Homepage</Link></span> and start your search fresh.</li>
           
                <li>Explore the Amenities: Check out <span><Link href="/our-properties">Our Properties</Link></span> to see what awaits you during your stay.</li>
                
                <li>Need Assistance? Our concierge is always here to help. <span><Link href="/contact-us">Contact us.</Link></span></li>
             </ul>
          </GrayBox>
        </ContentContainer>
      </ComponentContainer>
    )
  );
};

export default Error404;
