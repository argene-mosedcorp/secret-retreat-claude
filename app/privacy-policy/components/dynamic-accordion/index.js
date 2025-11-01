"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

import { styled } from "@mui/system";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import IconButton from "@mui/material/IconButton";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

import {
  AccordionContainer,
  SummaryText,
  DetailsText,
  ListContainer,
  Item,
  SelectedRoleSection,
  SelectedRoleContent,
  JobDescription,
  CustomUl,
  CustomLi,
  JobFooter,
} from "./styles";

import { color, animationDuration } from "@/app/variables";

import summary_expanded_icon from "./images/summary_expanded_icon.png";
import summary_collapsed_icon from "./images/summary_collapsed_icon.png";
import check from "./images/check.png";
import chevron from "./images/chevron.png";
import chevron_black from "./images/chevron_black.png";

const CustomAccordion = styled(Accordion)(({ theme }) => ({
  border: "none",
  boxShadow: "none",
  margin: "0 0 10px",
  "&:before": {
    display: "none",
  }, 
  backgroundColor: "transparent",
  "&.Mui-expanded": {
    margin: 0,
  },
}));
const CustomAccordionSummary = styled(AccordionSummary)(({ theme }) => ({
  flexDirection: "row-reverse", // This will reverse the order of items
  justifyContent: "space-between", // Align items to fill the space
  alignItems: "center",
  padding: "0 20px", // Adjust padding as needed
  backgroundColor: color.black_lighter,
  //backgroundColor: "transparent",
  borderRadius: 4,
  //margin: "0 0 10px",
  overflow: "hidden",
  height: 51,
  minHeight: 51,
  color: color.bright_red,
  border: `1px solid ${color.lightest_gray}`, // Remove the default border
  "& .summary_text": {
    transition: `color ${animationDuration.short} ease`, // Add transition here for the color
  },
  "&:hover": {
    "& .summary_text": {
      color: color.bright_red, // Replace with your desired text hover color
    },
  },
  "&.Mui-expanded": {
    "& .summary_text": {
      color: color.bright_red, // Replace with your desired expanded text color
    },
    height: 51,
    minHeight: 51,
  },
  "@media (max-width: 768px)": {
    height: 51,
    minHeight: 51,
    // Additional styles for smaller screens
    "&.Mui-expanded": {
      minHeight: 51,
      height: 51,
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0,
    },
  },
}));
const CustomAccordionDetails = styled(AccordionDetails)({
  backgroundColor: color.lighter_gray,
  display: "block", // Ensure the AccordionDetails take full width
  padding: "0", // Remove any padding
  marginBottom: "20px",
  borderLeft: `1px solid ${color.lightest_gray}`,
  borderRight: `1px solid ${color.lightest_gray}`,
  borderBottom: `1px solid ${color.lightest_gray}`,
  borderBottomLeftRadius: 4,
  borderBottomRightRadius: 4,
});

const iconContainerStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "20px",
  height: "20px",
};

const SummaryExpandedIcon = () => {
  return (
    <div style={iconContainerStyle}>
      <Image
        src={summary_expanded_icon}
        width={"11.67px"}
        height={"1.67px"}
        alt="summary_expanded_icon"
      />
    </div>
  );
};

const SummaryCollapsedIcon = () => {
  return (
    <div style={iconContainerStyle}>
      <Image
        src={summary_collapsed_icon}
        width={"20px"}
        height={"20px"}
        alt="summary_collapsed_icon"
      />
    </div>
  );
};

const DynamicAccordion = ({ section = "tech", accordionData = [] }) => {
  const [mounted, setMounted] = useState(false);
  const [selectedRole, setSelectedRole] = useState(accordionData[0]);
  const [expanded, setExpanded] = useState(false);
  const [snackBarOpen, setSnackBarOpen] = useState(false);
  const [isDialogApplyOpen, setIsDialogApplyOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleChange = (panel) => (event, isExpanded) => {
    const indexString = panel.replace("panel", "");
    const index = Number(indexString);
    setSelectedRole(accordionData[index]);

    setExpanded(isExpanded ? panel : false);
  };

  const handleClickSnackBar = () => {
    setSnackBarOpen(true);
  };

  const handleCloseSnackBar = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackBarOpen(false);
  };

  return (
    mounted && (
      <AccordionContainer data-aos="fade-up">
        <Snackbar
          open={snackBarOpen}
          autoHideDuration={4000}
          onClose={handleCloseSnackBar}
        >
          <Alert
            onClose={handleCloseSnackBar}
            severity="success"
            variant="filled"
            sx={{ width: "100%" }}
          >
            Your application has been received!
          </Alert>
        </Snackbar>

        {accordionData.map((item, index) => (
          <CustomAccordion
            expanded={expanded === `panel${index}`}
            onChange={handleChange(`panel${index}`)}
            key={index}
          >
            <CustomAccordionSummary
              aria-controls="panel1bh-content"
              id="panel1bh-header"
              sx={{}}
            >
              <SummaryText className="summary_text">
                {section == "tech" ? item.summaryText : item.name}{" "}
              </SummaryText>
              <IconButton
                style={{
                  transform:
                    expanded === `panel${index}`
                      ? "rotate(180deg)"
                      : "rotate(0deg)",
                  transition: "transform 300ms ease-in-out",
                  marginLeft: "auto",
                }}
              >
                 <SummaryCollapsedIcon />
              </IconButton>
            </CustomAccordionSummary>
            <CustomAccordionDetails>
              {section == "tech" && (
                <ListContainer>
                  {item.detailsText.map((item, index) => (
                    <li key={index}>
                      <Item>
                        {/* <Image
                          src={check}
                          width={30}
                          height={30}
                          alt={"accordion_item"}
                          priority
                          className="accordion_item"
                        /> */}
                        <div className="item_text">{item}</div>
                      </Item>
                    </li>
                  ))}
                </ListContainer>
              )}
            </CustomAccordionDetails>
          </CustomAccordion>
        ))}
      </AccordionContainer>
    )
  );
};

export default DynamicAccordion;
