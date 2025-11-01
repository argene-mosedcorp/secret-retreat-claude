import styled from "styled-components";
import { color, font, breakpoints, content_width } from "@/app/variables";

const transformTransition = () => {
  return `transition: 0.5s;`;
};

export const Container = styled.div`
  box-sizing: border-box;
  position: fixed;
  width: 100%;
  padding-top: 50px;

  .simplebar-scrollbar::before {
    background-color: white;
  }
`;


export const CustomScrollableContent = styled.div`
/* Set a fixed height and overflow properties to enable scrolling */
  height: 100vh; /* Adjust the height as needed */
  overflow: auto;

  /* For WebKit-based browsers (e.g., Chrome, Safari) */
  &::-webkit-scrollbar {
    width: 10px; /* Adjust the width as needed */
  }

  &::-webkit-scrollbar-track {
    background-color: #f1f1f1; /* Track color */
  }

  &::-webkit-scrollbar-thumb {
    background-color: #888; /* Thumb color */
    border-radius: 5px; /* Rounded corners for the thumb */
  }

  /* For other browsers (Firefox, Edge, etc.), no custom styling will be applied */
`;


export const LogoCloseContainer = styled.div`
  width: 100%;
  height: auto;
  display: flex;
  justify-content: space-between;
  margin: 54px 0 50px;
  padding: 0 16px;
`;

export const ColumnOne = styled.div`
  width: 30px;
`;

export const ColumnTwo = styled.div`
  width: auto;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: visible;
`;

export const ColumnThree = styled.div`
  width: auto;
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  padding-right: 15px;
`;

export const Logo = styled.div.withConfig({
  shouldForwardProp: (prop) => prop,
})`
  background-image: url("${(props) => props.image_desktop.src}");
  background-size: cover;
  background-repeat: no-repeat;
  background-position: top;
  width: 136px;
  height: 66px;
  z-index: 10;

  @media (max-width: ${breakpoints.tablet}), (max-width: ${breakpoints.horizontal_mobile_width}) and (max-height: ${breakpoints.horizontal_mobile_height}) {
    background-image: url("${(props) => props.image_mobile.src}");
  }
`;

export const Close = styled.div.withConfig({
  shouldForwardProp: (prop) => prop,
})`
  background-image: url("${(props) => props.image_desktop.src}");
  background-size: cover;
  background-repeat: no-repeat;
  background-position: top;
  width: 57px;
  height: 57px;
  overflow: visible;
  cursor: pointer;

  @media (max-width: ${breakpoints.tablet}), (max-width: ${breakpoints.horizontal_mobile_width}) and (max-height: ${breakpoints.horizontal_mobile_height}) {
    background-image: url("${(props) => props.image_mobile.src}");
    width: 57px;
    height: 57px;
  }
`;

export const MenuItemsContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  //background-color: gold;
  width: 90%;

  @media (max-width: ${breakpoints.tablet}), (max-width: ${breakpoints.horizontal_mobile_width}) and (max-height: ${breakpoints.horizontal_mobile_height}) {
    margin: 40px 0;
  }
  
`;

export const MenuItemsInnerContainer = styled.div`
border-bottom: 1px dashed lightgrey;
width: 100%;
//padding: 10px 20px;
  
`;





export const MenuItem = styled.div`
display: flex;
align-items: center;
color: ${color.bright_red};
text-align: center;
font-family: ${font.primary};
font-size: 20px;
font-style: normal;
font-weight: 600;
line-height: 24px;
margin: 0;
cursor: pointer;

img{
margin-right: 10px;
}

&:hover {
  transition-duration: 0.2s;
}

a {
  color: ${color.white};
  text-decoration: none;
}


.location{
color: ${color.dark_gray};
}


`;

export const MenuCountry = styled.div`
display: flex;
align-items: center;
text-align: center;
font-family: ${font.primary};
font-size: 16px;
font-style: normal;
font-weight: 600;
line-height: 24px;
margin: 0;
cursor: pointer;
text-transform: uppercase;
`;
