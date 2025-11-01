import styled from "styled-components";
import { color, font, breakpoints, content_width } from "@/app/variables";


function Swiper() {
  return `

      .swiper {
        //display: none;
        width: 1px;
        height: 1px;
        //overflow: hidden;
        //border: 2px solid red;

        @media (max-width: 1440px) {
          //padding: 0 4px;
       }

       @media (max-width: 1200px) {
        //padding: 0 50px;
     }

     @media (max-width: ${breakpoints.mobile_large}) {
      display: block;
      width: 100%;
      height: auto;
      padding: 0;
   }

      }



      .arrow {
        position: absolute;
        top: 45%;
        cursor: pointer;
         @media (max-width: ${breakpoints.tablet}) {
          img{
            // width: 40px;
            // height: 40px;
          }
        }
      }

      .arrow-left {
        left: 25px;
        z-index: 10;
        @media (max-width: ${breakpoints.tablet}) {
          left: 13px;
        }
      }
       .arrow-right {
        right: 25px;
        z-index: 12;
        @media (max-width: ${breakpoints.tablet}) {
          right: 13px;
        }
      }



      .swiper-slide {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 100%;
        //margin: 20px;
        margin: 0 0 80px;

        overflow: hidden;

        @media (max-width: ${breakpoints.mobile_large}) {
         flex-direction: column;
        }

      }


      .swiper .swiper-pagination {
        //display: none;
        bottom: 30px; /* Adjust the position */
      }

      .swiper .swiper-pagination-bullet {
       
      }

      .swiper .swiper-pagination-bullet-active {
        background-color: ${color.aqua_marine};
        opacity: 1; /* Active bullet opacity */
      }


`;
}

export const ComponentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`;

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  max-width: ${content_width};
  padding: 75px 30px;

  @media (max-width: ${breakpoints.mobile_large}) {
    padding: 51px 0 0;
  }
`;

export const FirstRow = styled.div`
  display: flex;
  width: 100%;


  @media (max-width: ${breakpoints.tablet}) {
    flex-direction: column;
    align-items: center;
  }
`;

export const SecondRow = styled.div`
  display: flex;
  width: 100%;

  overflow: hidden;

  @media (max-width: ${breakpoints.mobile_large}) {
    flex-direction: column;
    align-items: center;
  }
`;

export const Heading = styled.div`
  color: ${color.slate_gray};
  text-align: left;
  font-family: ${font.primary_bold};
  font-size: 45px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  width: 100%;
  max-width: 265px;

  @media (max-width: ${breakpoints.tablet}) {
    text-align: center;
  }

  @media (max-width: ${breakpoints.mobile_large}) {
    font-size: 24px;
    margin-bottom: 25px;
  }
`;


export const ProfileCard = styled.div`
position: relative;
width: 296px;
height: 420px;

cursor: pointer;


@media (max-width: ${breakpoints.mobile_large}) {
  margin: 0 auto;
  width: 209.83px;
  height: 300px;
}
`;

export const ProfileCardTextContainer = styled.div`
width: 296px;
height: 115px;
background-color: ${color.dark_gray};
padding: 10px 16px;

@media (max-width: ${breakpoints.mobile_large}) {
  margin: 0 auto;
  width: 209.83px;
  height: 120px;
  padding: 5px 10px;
}
`;

export const ProfileCardName = styled.div`
font-family: ${font.secondary_semibold};
font-size: 18px;
font-weight: 900;
line-height: 25.63px;
color: ${color.white};

@media (max-width: ${breakpoints.mobile_large}) {
  font-size: 16px;
}
`;


export const ProfileCardPosition = styled.div`
font-family: ${font.secondary_light};
font-size: 14px;
font-weight: 300px;
line-height: 19.94px;
color: ${color.white};

@media (max-width: ${breakpoints.mobile_large}) {
  font-size: 12px;
  line-height: 16px;
}
`;


export const ProfileCardPhoto = styled.div`

display: flex;
justify-content: center;
align-items: flex-end;
width: 100%;
height: 305px;

img{
  width: 100%;
 height: auto;
}

@media (max-width: ${breakpoints.mobile_large}) {

  height: 210px;
}
`;

export const ProfileCardBackgroundContainer = styled.div`
position: absolute;
width: 100%;
height: 100%;
top: 0;
z-index: -1;
display: flex;
align-items: flex-end;
`;

export const ProfileCardBackgroundColor = styled.div`
background-color: ${color.aqua_marine};
width: 100%;
height: 85%;

`;

export const ProfilesContainerGrid = styled.div`
display: grid;
width: 100%;
grid-template-columns: repeat(3, 1fr);
justify-items: left;
//background-color: pink;

column-gap: 80px;

@media (max-width: 1064px) {
  grid-template-columns: repeat(2, 1fr);
  justify-items: center;
}

@media (max-width: 723px) {
  grid-template-columns: repeat(1, 1fr);
  justify-items: center;
}

@media (max-width: ${breakpoints.mobile_large}) {
  display: none;
}
`;


export const ProfilesContainerSwiper = styled.div`

${Swiper()}

@media (max-width: ${breakpoints.mobile_large}) {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  //width: 100%;
  width: 700px;
  height: 350px;
}
`;

