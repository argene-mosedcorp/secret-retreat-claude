import React, { useState } from "react";
import Image from "next/image";

import { usePathname } from 'next/navigation'
import Link from "next/link";
import Drawer from "@mui/material/Drawer";
import { useRouter } from "next/navigation";
import { color } from "@/app/variables";

import { styled } from '@mui/material/styles';
import Accordion from '@mui/material/Accordion';
import AccordionActions from '@mui/material/AccordionActions';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import Button from '@mui/material/Button';

import diamond_separator from "./images/diamond_separator.png"
import accordion_arrow from "./images/accordion_arrow.png"


import {
  Container,
  MenuItemsContainer,
  MenuItemsInnerContainer,
  MenuItem,
  MenuCountry
} from "./styles";
import zIndex from "@mui/material/styles/zIndex";

const style = {
  width: "90%",
  //minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  // backgroundColor: color.black,
  // ["@media (maxWidth: 768px)"]: {
  //   width: "50%",
  // },
};

const AccordionArrowIcon = () => {
  return (
    <div style={{ display: "flex", justifyContent:"center",alignItems: "center", width: "10px", height:"6px"}}>
      <Image
        src={accordion_arrow}
        width="9.43px"
        height="5.17px"
        alt="accordion_arrow"
        style={{margin:0}}
      />
    </div>
  );
};


const LocationAccordion = styled((props) => (
  <Accordion
  expandIcon={AccordionArrowIcon()}
    {...props}
  />
))(({ theme }) => ({
  border: "none",
  boxShadow: "none",
  "&:before": {
    display: "none",
  },
  backgroundColor: "transparent",
  '&.Mui-expanded': {                  
    margin: 0
  },
}));

const LocationAccordionSummary = styled((props) => (
  <AccordionSummary
  expandIcon={AccordionArrowIcon()}
    {...props}
  />
))(({ theme }) => ({
  width:"100%",
  borderBottom: "1px dashed lightgrey",
  boxShadow: "none",
  '& .MuiAccordionSummary-content': {
    marginLeft: 0
  },
  ...theme.applyStyles('dark', {
    backgroundColor: 'rgba(255, 255, 255, .05)',
  }),
}));

const CountryAccordion = styled((props) => (
  <Accordion
  expandIcon={AccordionArrowIcon()}
    {...props}
  />
))(({ theme }) => ({
  border: "none",
  boxShadow: "none",
  "&:before": {
    display: "none",
  },
  backgroundColor: "transparent",
  '&.Mui-expanded': {                  
    margin: 0
  },                
}));

const CountryAccordionSummary = styled((props) => (
  <AccordionSummary
  expandIcon={AccordionArrowIcon()}
    {...props}
  />
))(({ theme }) => ({
  width:"100%",
  backgroundColor: 'rgba(0, 0, 0, .03)',
  borderBottom: "1px dashed lightgrey",
  boxShadow: "none",
  '& .MuiAccordionSummary-content': {
    marginLeft: theme.spacing(1),
    display:"flex",
    alignItems:"center", 
  },
  ...theme.applyStyles('dark', {
    backgroundColor: 'rgba(255, 255, 255, .05)',
  }),
}));

const MenuNavMobile = ({ menuNavigationData, open, onClose }) => {

  const pathname = usePathname()
  const router = useRouter();

  const [isDrawerContactOpen, setIsDrawerContactOpen] = useState(false);
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);
  const [subMenuData, setSubMenuData] = useState(null);

  const handleLinkClick = (path) => {
    console.log("path: ", path)
    if (path) {
      router.push(path);
    }
    onClose();
  }

  const toggleDrawerContact = () => {
    setIsDrawerContactOpen((prevOpen) => !prevOpen);
  };

  const displayPropertyAccordion = (properties) => {

    return properties.map((property, index) => (


      <MenuItem style={{ 
        textAlign: "left", 
        padding: "17px 0 17px 50px", 
        borderBottom: "1px dashed lightgrey",
        fontSize:"14px"
        }} 
         key={index}
      >
        <span>{property.name}</span>

        {property.location ?
          <>
            <Image
              src={diamond_separator}
              width={6}
              height={6}
              alt={"diamond_separator"}
              style={{marginLeft:"10px"}}
            />
             <span className="location">{property.location}</span>
          </>
          :
          ""}
      </MenuItem>


    ))
  }

  const displayCountryAccordion = (countries) => {

    return countries.map((country, index) => (

      <CountryAccordion sx={{ width: "100%", padding: 0, border: "none"}} key={index}>
        <CountryAccordionSummary
          expandIcon={AccordionArrowIcon()}
          aria-controls="panel1-content"
          id="panel1-header"
          sx={{
            display: "flex", 
            justifyContent:"center", 
            alignItems:"center"}}
        >
          <Image
            src={country.flag}
            width={20}
            height={15}
            alt={country}
          />
          <MenuCountry>{country.country}</MenuCountry>

        </CountryAccordionSummary>
        <AccordionDetails sx={{ width: "100%", padding: 0 }} >

          {displayPropertyAccordion(country.properties)}

        </AccordionDetails>
      </CountryAccordion>

    ))

  }

  const displayMenu = (menu, index) => {



    if (menu.url_link.toLowerCase() == "[contact-modal]") {
      return <MenuItem onClick={toggleDrawerContact}>
        <Link href={pathname}>
          {menu.name}
        </Link>
      </MenuItem>
    }

    if (menu.add_row_form) {
      return <MenuItem key={index} onClick={() => {
        setIsSideNavOpen(true)
        setSubMenuData(menu.add_row_form)
      }}>
        {menu.name}
      </MenuItem>
    }

    if (menu.name.toLowerCase() == "locations") {
      return <MenuItem key={index} style={{borderBottom:" 1px solide red"}}>

        <LocationAccordion sx={{ width: "100%", border:"none"}}>
          <LocationAccordionSummary
            expandIcon={AccordionArrowIcon()}
            aria-controls="panel1-content"
            id="panel1-header"
            style={{padding: "0 20px"}}
          >
            <Image
              src={menu.icon}
              width={30}
              height={30}
              alt={menu.name}
            />
           <MenuItem>{menu.name}</MenuItem> 
          </LocationAccordionSummary>
          <AccordionDetails  style={{padding: 0}}>

            {displayCountryAccordion(menu.countries)}


          </AccordionDetails>
        </LocationAccordion>


      </MenuItem>
    }

    return <MenuItem key={index} onClick={() => handleLinkClick(menu.url_link)} style={{padding: "13px 20px"}}>
      <Image
        src={menu.icon}
        width={30}
        height={30}
        alt={menu.name}
      />
      {menu.name}
    </MenuItem>

  }

  const menuList = () => {
    return (
      menuNavigationData && <>
        {menuNavigationData.map((menu, index) => (
          <MenuItemsInnerContainer key={index}>
            {displayMenu(menu, index)}
          </MenuItemsInnerContainer>

        ))}</>
    );
  };


  return (
    <Drawer anchor="left"
      open={open}
      onClose={onClose}
      PaperProps={{ style }}
      sx={{
        '& .MuiDrawer-paper': {
          zIndex: "1300", // Set your desired zIndex value here
        },
      }}
    >

      <Container>

        <MenuItemsContainer>
          {menuList()}
          <MenuItem onClick={() => handleLinkClick("")}>
            {/* <Close
                image_desktop={close}
                image_mobile={close}
                onClick={onClose}
              /> */}
          </MenuItem>
        </MenuItemsContainer>
      </Container>
    </Drawer>
  );
};

export default MenuNavMobile;
