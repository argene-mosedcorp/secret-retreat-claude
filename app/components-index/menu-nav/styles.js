import styled from "styled-components";
import { color, font, breakpoints, content_width } from "@/app/variables";

export const ComponentContainer = styled.div`
  background-color: ${color.dark_gray};
  display: flex;
  justify-content: center;
  width: 100%;
  height: 80px;
  padding: 0 20px;
  position: relative;
  z-index: 3000;
  @media (max-width: ${breakpoints.tablet}) {

  }
`;

export const ContentContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1200px;

  @media (max-width: ${breakpoints.tablet}) {

  }

  @media (max-width: ${breakpoints.mobile_large}) {

  }
`;


export const Logo = styled.div`

margin-right: 40px;

  @media (max-width: ${breakpoints.tablet}) {

  }
`;


export const MenuItemsContainer = styled.div`
display: flex;
  justify-content: space-between;
  width: 100%;
  height: 100%;
  max-width: 578.43px;
  overflow-x: hidden;

  @media (max-width: ${breakpoints.tablet}) {
 display: none;
  }
`;

export const MenuItemSC = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  color: ${color.light_gray};
  font-family: ${font.primary};
  font-size: 16px;
  font-weight: 600;  
  line-height: 24px;

  // width: 100%;
  // max-width: 139px;
  margin: 0 10px;

  // border: 4px solid red;

  cursor: pointer;

  .menu_item_hover{
   display: none;
  }

  .arrow_up{
   display: none;
  }

  &:hover {
     transition: transform 0.2s; 
     color: ${color.white};

    .menu_item_hover{
     display: block;
     }

    .arrow_up{
     display: block;
    }

    .arrow_down{
   display: none;
  }
  }

  @media (max-width: ${breakpoints.tablet}) {

  }
`;

export const MenuItemHover = styled.div`
position: absolute;
top: 76px;
width: 100%;
height: 4px;
background-color: ${color.bright_red};
border-top-left-radius: 3px;
border-top-right-radius: 3px;
z-index: 0;
`;

export const ContactUsButton = styled.div`

display: flex;
 justify-content: center;
  align-items: center;

background: linear-gradient(250deg, #9A0438, #DA1C5C);
 color: ${color.white};
font-family: ${font.primary};
  font-size: 16px;
  font-weight: 600;  
  line-height: 24px;

width: 150px;
height: 50px;
border-radius: 3px;
padding: 0 10px;

text-align: center;

  @media (max-width: ${breakpoints.tablet}) {

  }
`;

export const MobileMenu = styled.div`

display: none;

  @media (max-width: ${breakpoints.tablet}) {
   display: block;

  }
`;

export const Continent = styled.div.withConfig({
  shouldForwardProp: (prop) => prop,
})`

 color: ${color.dark_gray};
  font-family: ${font.primary};
  font-size: 20px;
  font-weight: 600;  
  line-height: 24px;
  margin-top: ${(props) => props.isAsia ? "30px" : "0"};
  margin-bottom: 10px;
`;





