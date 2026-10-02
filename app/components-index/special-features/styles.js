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

/* =========================================================
   FEATURE CARD
   ========================================================= */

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

  transition: height 0.4s ease;

  img {
    position: absolute;

    width: 300px;
    height: 360px;

    object-fit: cover;

    transition: height 0.4s ease;
  }

  &:hover {
    .hover-bg {
      opacity: 1;
    }

    .service-description {
      display: block;
    }
  }
`;

/* =========================================================
   OVERLAY TEXT
   ========================================================= */

export const OverlayText = styled.div`
  position: absolute;

  bottom: 0;
  left: 0;

  display: flex;
  flex-direction: column;
  align-items: center;

  width: 100%;

  padding: 0 10px;
`;

/* =========================================================
   SWIPER
   ========================================================= */

export const SpecialFeaturesListContainer = styled.div`
  .swiper {
    position: relative;

    display: flex;
    justify-content: center;

    width: 100%;
    max-width: 1200px;

    /*
     * 396px for the cards
     * + 34px for navigation/pagination
     */
    min-height: 430px;

    .swiper-slide {
      display: flex;
      justify-content: center;
      align-items: center;

      width: 100%;
      max-width: 300px !important;

      height: 396px;
    }

    /*
     * Active / center card
     */
    .swiper-slide-active ${FeaturesContainer} {
      height: 396px;

      z-index: 2;

      img {
        height: 396px;
      }

      // ${OverlayText} {
      //   top:160px;
      // }
    }
  }
`;

/* =========================================================
   NAVIGATION CONTAINER
   ========================================================= */

export const NavContainer = styled.div`
  position: absolute;

  left: 50%;
  bottom: 0;

  transform: translateX(-50%);

  width: 100%;
  max-width: 200px;
  height: 30px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  z-index: 20;
`;



/* =========================================================
   FEATURE NAME
   ========================================================= */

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

/* =========================================================
   FEATURE CTA
   ========================================================= */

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

/* =========================================================
   SWIPER NAV CONTAINER
   ========================================================= */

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

/* =========================================================
   CUSTOM PAGINATION
   ========================================================= */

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

    background: ${color.bright_red};
  }
`;