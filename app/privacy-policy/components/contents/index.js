"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";

import ExploreNow from "@/shared-components/explore-now";

import {
  ComponentContainer,
  ContentContainer,
  AboutUsSection,
  SectionHeading,
} from "./styles";


const accordionData = [
    {
        summaryText: `Secret Retreat Legal & Privacy Notice`,
        detailsText: [
            "Clearly defined scrum master for each team responsible for reporting team commitments & delivery and working across teams to unblock dependencies.",
            "2 weekly sprints, with delivery of user stories and tasks updated daily via a JIRA board​.",
            "Velocity estimation and management to help build confidence in the delivery of user stories.",
            "Functionality is delivered alongside well-documented technical guides that can be used either by other teams or our B2B licensees."
        ]
    },
    {
        summaryText: `How We Collect Personal Data`,
        detailsText: [
            "Lerum Ipsum.",
        ]
    },
    {
        summaryText: `How We Use Your Data`,
        detailsText: [
            "Lerum Ipsum.",
        ]
    },
    {
        summaryText: `How We Store Your Data`,
        detailsText: [
            "Lerum Ipsum.",
        ]
    },
    {
        summaryText: `Security Of Transaction`,
        detailsText: [
            "Lerum Ipsum.",
        ]
    },
    {
        summaryText: `Payment Methods`,
        detailsText: [
            "Lerum Ipsum.",
        ]
    },
    {
        summaryText: `Security`,
        detailsText: [
            "Lerum Ipsum.",
        ]
    },
    {
        summaryText: `Cookies Policy`,
        detailsText: [
            "Cookies are tools used by web servers to store and retrieve information about their visitors. They are small text files which we send to your computer in order to maintain a record of your preferences and remember them upon your return.",
            "These cookies can store information in order to, for example: show contents and offers of special interest in accordance with your profile, or to register the number of times a message is shown to a user.",
            "We use cookies to ensure you get the best experience when accessing our website, understand the relevance, interest, frequency of visit to our website and also to personalize your experience when accessing our online platform.",
            "How can you disable the cookies? You can allow, block or delete the cookies installed in your equipment through the configuration options of the browser installed in your computer. Visit the ‘options’ or ‘preferences’ menu on your browser to change the settings and seek assistance with your computer or software vendor",
        ]
    },
];

import DynamicAccordion from "../dynamic-accordion";

const Contents = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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
      href="/privacy-policy"
      // onClick={handleClick}
    >
      Privacy Policy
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
              margin: "10px 0",
              borderBottom: ".5px dashed lightgrey",
            }}
          >
            <Breadcrumbs separator="›" aria-label="breadcrumb">
              {breadcrumbs}
            </Breadcrumbs>
          </Stack>

          <AboutUsSection>
            <SectionHeading>Privacy Policy</SectionHeading>
            <DynamicAccordion accordionData={accordionData}/>
          </AboutUsSection>

          <ExploreNow />
        </ContentContainer>
      </ComponentContainer>
    )
  );
};

export default Contents;
