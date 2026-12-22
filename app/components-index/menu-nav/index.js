"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

import sr_logo from "./images/secret_retreat.png"
import mobile_menu_icon from "./images/mobile_menu.png"
import close_icon from "./images/close.png"
import arrow_down_icon from "./images/arrow_down.svg"
import arrow_up_icon from "./images/arrow_up.svg"

import united_kingdom from "./images/united_kingdom.png"
import spain from "./images/spain.png"
import italy from "./images/italy.png"
import thailand from "./images/thailand.png"
import cambodia from "./images/cambodia.png"
import indonesia from "./images/indonesia.png"
import japan from "./images/japan.png"
import hong_kong from "./images/hong_kong.png"

import locations_icon from "./images/locations_icon.png";
import our_properties_icon from "./images/our_properties_icon.png";
import about_us_icon from "./images/about_us_icon.png";
import contact_us_icon from "./images/contact_us_icon.png";


import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import Grow from '@mui/material/Grow';
import { useTheme } from '@mui/material/styles';

import { color } from "@/app/variables";


import {
    ComponentContainer,
    ContentContainer,
    Logo,
    MenuItemsContainer,
    MenuItemSC,
    MenuItemHover,
    ContactUsButton,
    MobileMenu,
    Continent
} from "./styles";
import MenuNavMobile from "../menu-nav-mobile";


const menuList = [
    { country: "United Kingdom", flag: united_kingdom, continent: "Europe" },
    { country: "Spain", flag: spain, continent: "Europe" },
    { country: "Italy", flag: italy, continent: "Europe" },
    { country: "Thailand", flag: thailand, continent: "Asia" },
    { country: "Cambodia", flag: cambodia, continent: "Asia" },
    { country: "Indonesia", flag: indonesia, continent: "Asia" },
    { country: "Japan", flag: japan, continent: "Asia" },
    { country: "Hong Kong", flag: hong_kong, continent: "Asia" },
]

const menuNavigationData = [
    {
        name: "Locations",
        ordering: 1,
        url_link: "locations",
        icon: locations_icon,
        countries: [
            {
                country: "United Kingdom",
                flag: united_kingdom,
                properties: [
                    {
                        name: "The Bunker",
                        location: "Wimbledon"
                    },
                    {
                        name: "The Beach House",
                        location: "Perranuthnoe"
                    },
                    {
                        name: "The Beach House",
                        location: "Gwithian"
                    }
                ]
            },
            {
                country: "Spain",
                flag: spain,
                properties: [
                    {
                        name: "Caza Azalea",
                        location: ""
                    },
                ]
            },
            {
                country: "Italy",
                flag: italy,
                properties: [
                    {
                        name: "Villa Carmina",
                        location: ""
                    },
                ]
            },
            {
                country: "Thailand",
                flag: thailand,
                properties: [
                    {
                        name: "Samujana Villa 12",
                        location: "Koh Samui"
                    },
                    {
                        name: "Samujana Villa 16",
                        location: "Koh Samui"
                    },
                    {
                        name: "Samujana Villa 19",
                        location: "Koh Samui"
                    },
                ]
            },
            {
                country: "Cambodia",
                flag: cambodia,
                properties: [
                    {
                        name: "The Bale",
                        location: ""
                    },
                ]
            },
            {
                country: "Indonesia",
                flag: indonesia,
                properties: [
                    {
                        name: "The Samata",
                        location: ""
                    },
                ]
            },
            {
                country: "Japan",
                flag: japan,
                properties: [
                    {
                        name: "Suiboku Loft 1",
                        location: ""
                    },
                    {
                        name: "Suiboku Loft 2",
                        location: ""
                    },
                ]
            },
            {
                country: "Hong Kong",
                flag: hong_kong,
                properties: [
                    {
                        name: "House 1967",
                        location: ""
                    },
                ]
            }
        ]
    },
    { name: "Our Properties", ordering: 2, url_link: "/our-properties", icon: our_properties_icon },
    { name: "About Us", ordering: 3, url_link: "/about-us", icon: about_us_icon },
    { name: "Contact Us", ordering: 4, url_link: "/contact-us", icon: contact_us_icon },
]


const MenuNav = () => {

    const theme = useTheme();

    const [mounted, setMounted] = useState(false);

    const [isSideNavOpen, setIsSideNavOpen] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);

    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    useEffect(() => {
        setMounted(true);
    }, []);


    const disableScroll = () => {
        document.body.addEventListener('scroll', preventScroll, { passive: false });
        document.body.addEventListener('touchmove', preventScroll, { passive: false });
        document.body.addEventListener('wheel', preventScroll, { passive: false });
    };

    const enableScroll = () => {
        document.body.removeEventListener('scroll', preventScroll);
        document.body.removeEventListener('touchmove', preventScroll);
        document.body.removeEventListener('wheel', preventScroll);
    };

    const preventScroll = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    useEffect(() => {

        if (open || isSideNavOpen) {
            disableScroll();
        } else {
            enableScroll();
        }

        return () => enableScroll(); // Clean up on unmount
    }, [open, isSideNavOpen]);

    const groupedByContinent = menuList.reduce((acc, item) => {
        const { continent } = item;
        if (!acc[continent]) {
            acc[continent] = [];
        }
        acc[continent].push(item);
        return acc;
    }, {});

    const toggleSideNav = () => {
        setIsSideNavOpen((prevOpen) => !prevOpen);
    };

    return (
        mounted && (
            <ComponentContainer id="menu-nav">

                <MenuNavMobile menuNavigationData={menuNavigationData} open={isSideNavOpen} onClose={() => setIsSideNavOpen(false)} />

                <ContentContainer>
                    <Logo>
                        <Link href="/">
                            <Image
                                src={sr_logo}
                                width={200}
                                height={39.9}
                                alt="secret-retreat-logo-menu-nav"
                            />
                        </Link>
                    </Logo>
                    <MenuItemsContainer>
                        <MenuItemSC onClick={handleClick}>
                            <MenuItemHover className="menu_item_hover" />
                            Locations
                            <Image
                                className="arrow_down"
                                src={arrow_down_icon}
                                width={9.43}
                                height={5.17}
                                alt="arrow_down_icon_menu_nav"
                                style={{ marginLeft: "10px" }}
                            />
                            <Image
                                className="arrow_up"
                                src={arrow_up_icon}
                                width={9.43}
                                height={5.17}
                                alt="arrow_up_icon_menu_nav"
                                style={{ marginLeft: "10px" }}
                            />
                        </MenuItemSC>


                        <Menu
                            id="basic-menu"
                            anchorEl={anchorEl}
                            open={open}
                            onClose={handleClose}
                            MenuListProps={{
                                'aria-labelledby': 'basic-button',
                            }}
                            sx={{
                                '& .MuiPaper-root': {
                                    borderTop: "3px solid red",
                                    borderRadius: "3px",
                                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
                                    marginLeft: "-80px",
                                    marginTop: "-4px",
                                    width: "100%",
                                    maxWidth: "250px",
                                    minWidth: "160px",
                                    padding: "30px",
                                    [theme.breakpoints.down(768)]: {
                                        display: "none"
                                    },
                                },
                            }}
                            TransitionComponent={Grow}
                            transitionDuration={0}
                            disableScrollLock={true}
                        >
                            {/* {menuList.map((menu, index) => (<MenuItem
                                onClick={handleClose}
                                sx={{
                                    color: color.bright_red, 
                                    borderTop: "1px dotted lightgrey",
                                    display: "flex",
                                    justifyContent: "flex-start",
                                    padding: "10px 0",
                                    // '&:hover': { backgroundColor: 'white' },
                                }}
                            >
                                 <Image
                                className="country_flag"
                                src={menu.flag}
                                width={20}
                                height={15}
                                alt={menu.country}
                                style={{ marginRight: "10px" }}
                            />
                                {menu.country}
                            </MenuItem>))} */}


                            {Object.entries(groupedByContinent).map(([continent, countries]) => (
                                <div key={continent}>

                                    <Continent isAsia={continent === "Asia"}>{continent}</Continent>

                                    {countries.map(({ country, flag }) => (
                                        <MenuItem
                                            onClick={handleClose}
                                            sx={{
                                                color: color.bright_red,
                                                borderTop: "1px dotted lightgrey",
                                                display: "flex",
                                                justifyContent: "flex-start",
                                                padding: "10px 0",
                                                //'&:hover': { backgroundColor: 'white' },
                                            }}
                                            key={country}
                                        >


                                            <Image
                                                className="country_flag"
                                                src={flag}
                                                width={20}
                                                height={15}
                                                alt={country}
                                                style={{ marginRight: "10px" }}
                                            />

                                            {country}
                                        </MenuItem>
                                    ))}

                                </div>
                            ))}
                        </Menu>


                        <MenuItemSC>
                            <MenuItemHover className="menu_item_hover" />
                            <Link href="/our-properties">Our Properties </Link>
                        </MenuItemSC>


                        <MenuItemSC>
                            <MenuItemHover className="menu_item_hover" />
                            <Link href="/about-us">About Us </Link>
                        </MenuItemSC>

                        <MenuItemSC>
                            <Link href="/contact-us">
                                <ContactUsButton>Contact Us</ContactUsButton>
                            </Link>
                        </MenuItemSC>

                    </MenuItemsContainer>

                    <MobileMenu onClick={toggleSideNav}>
                        {isSideNavOpen ? <Image
                            src={close_icon}
                            width={30}
                            height={30}
                            alt="secret-retreat-logo-menu-nav"
                        /> : <Image
                            src={mobile_menu_icon}
                            width={30}
                            height={30}
                            alt="secret-retreat-logo-menu-nav"
                        />}



                    </MobileMenu>

                </ContentContainer>

            </ComponentContainer>
        )
    );
};

export default MenuNav;