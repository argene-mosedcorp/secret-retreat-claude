import styled from "styled-components";
import { color, font, breakpoints, content_width } from "@/app/variables";

export const ComponentContainer = styled.div`
  background-color: ${color.white};
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 0 20px;

  @media (max-width: ${breakpoints.tablet}) {

  }
`;

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 1200px;

  padding: 60px 0;

  @media (max-width: ${breakpoints.tablet}) {
  }

  @media (max-width: ${breakpoints.mobile_large}) {

  }
`;

export const SectionHeading = styled.div`
  
  font-family: ${font.primary};
  color: ${color.dark_gray};
  font-size: 20px;
  font-weight: 600;
  line-height: 40px;
  text-align: center;

  margin-bottom: 10px;

  @media (max-width: ${breakpoints.tablet}) {

  }

  @media (max-width: ${breakpoints.mobile_large}) {

  }
`;


export const SectionDescription = styled.div`
  
  font-family: ${font.primary};
  color: ${color.dark_gray};
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  text-align: center;

  max-width: 700px;


  margin-bottom: 40px; 

  @media (max-width: ${breakpoints.tablet}) {

  }

  @media (max-width: ${breakpoints.mobile_large}) {

  }
`;




export const SpecialFeaturesListContainer = styled.div`
  
  // display: flex;
  // flex-direction: column;
  //  align-items: center;
  //  width: 100%;
  //  //height: 460px;
  //  overflow: hidden;

  .swiper{
    display: flex;
    justify-content: center;
    width: 100%;
    max-width: 1200px;
    min-height: 400px;
    

    .swiper-slide{
      display: flex;
      justify-content: center;
      width: 100%;
      max-width: 300px !important;
      height: 360px;
      
    }


    .swiper-pagination-bullets, .swiper-pagination-bullets.swiper-pagination-horizontal {
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .swiper-pagination-bullet {

    
      // border: 1px solid ${color.dark_gray};
      width: 6px; /* Bullet width */
      height: 6px; /* Bullet height */
      background-color: ${color.dark_gray};
      opacity: 0.5; /* Bullet opacity */
      margin: 0 6px; /* Adjust spacing between bullets */

      @media (max-width: ${breakpoints.tablet}) {
        width: 6px; /* Bullet width */
        height: 6px; /* Bullet height */
      }
    }

    .swiper-pagination-bullet-active {
      background-color: ${color.bright_red};
      opacity: 1; /* Active bullet opacity */
      width: 10px; /* Bullet width */
      height: 10px; /* Bullet height */
      top: 5px;
    }


    .nav-container{
    
    }


    .arrow {
      //position: absolute;
      top: 94.6%;
      
      cursor: pointer;

      @media (max-width: ${breakpoints.tablet}) {
        // img{
        //   width: 40px;
        //   height: 40px;
        // }
      }
    }

    .arrow-left {
   
      left: 44%;
      z-index: 10;
      @media (max-width: ${breakpoints.tablet}) {
        left: 13px;
      }
    }
    .arrow-right {
      right: 44%;
      z-index: 12;
      @media (max-width: ${breakpoints.tablet}) {
        right: 13px;
      }
    }



  }
`;


export const NavContainer = styled.div`
  position: absolute;
  top: 93.5%;
  width: 100%;
  max-width: 200px;
  height: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;



export const FeaturesContainer = styled.div`
position: relative;
display: flex;
justify-content: center;
align-items: flex-end;

width: 300px;
max-width: 300px;
height: 360px;
cursor: pointer;
overflow: hidden;


img{
  position: absolute;
  width: 300px;
  height: 360px;
  object-fit: cover;
}

  &:hover{
   transition: transform 0.8s; 

    .hover-bg{
    opacity: 1; 
    }
    
    .service-description{
    display: block;
    }
  }
`;


export const OverlayText = styled.div`
position: absolute;
display: flex;
flex-direction: column;
align-items: center;
width: 100%;
padding: 0 10px;
`;


export const FeatureName = styled.div`

color: ${color.white};
font-family: ${font.primary};
font-size: 24px;
font-weight: 900;
line-height: 36px;
width: 100%;
min-height: 72px;

display: flex;
justify-content: center;
align-items: center; 

text-align: center;
text-transform: uppercase;

margin-bottom: 64px;

`;

export const FeatureCTA = styled.div`

color: ${color.white};
font-family: ${font.primary};
font-size: 14px;
font-weight: 600;
line-height: 20px;

display: flex;
justify-content: center;
align-items: center; 
width: 100%;
max-width: 137px;
height: 50px;
text-align: center;
text-transform: uppercase;

border-bottom: 1px solid white;

margin-bottom: 30px;
`;


export const SwiperNavContainer = styled.div`



display: flex;
justify-content: center;
align-items: center; 
width: 100%;
max-width: 137px;
height: 50px;
text-align: center;
text-transform: uppercase;

margin-bottom: 30px;
`;


export const CustomPagination = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
`;

export const PaginationDot = styled.button`
  width: 7px;
  height: 7px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: #999;
  cursor: pointer;

  &.active {
    width: 9px;
    height: 9px;
    background: #d4145a;
  }
`;