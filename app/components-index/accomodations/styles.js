import styled from "styled-components";
import { color, font, breakpoints, content_width } from "@/app/variables";

export const ComponentContainer = styled.div`
  background-color: ${color.beige};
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
  max-width: 1210px;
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

export const OptionsContainer = styled.div`
  display: flex;
  justify-content: space-between;

  width: 100%;
  max-width: 340px;
  min-height: 28px;

  margin-bottom: 40px;
`;

export const Option = styled.div`
  font-family: ${font.primary};
  background-color: ${color.white};
  color: ${color.dark_gray};
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  text-align: center;

  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4px 20px;

  width: auto;
  border-radius: 100px;

  text-transform: uppercase;

  cursor: pointer;

  &:hover {
    background-color: ${color.bright_red};
    color: ${color.white};
  }
`;

export const CardContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 40px 18px;

  @media (max-width: ${breakpoints.tablet}) {
  }

  @media (max-width: ${breakpoints.mobile_large}) {
  }
`;

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 387px;
  height: 512px;
  background-color: ${color.white};

  @media (max-width: ${breakpoints.mobile_large}) {
    width: 100%;
    max-width: 350px;
  }
`;

export const CardImage = styled.div`
  width: 100%;
  height: 250px;
  background-color: lightgrey;
  margin-bottom: 30px;

  .swiper {
    cursor: pointer;

    .swiper-slide {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .arrow {
      position: absolute;
      top: 45%;
      cursor: pointer;
      @media (max-width: ${breakpoints.tablet}) {
        img {
          width: 40px;
          height: 40px;
        }
      }
    }

    .arrow-left {
      left: 10px;
      z-index: 10;
      @media (max-width: ${breakpoints.tablet}) {
        left: 13px;
      }
    }
    .arrow-right {
      right: 10px;
      z-index: 12;
      @media (max-width: ${breakpoints.tablet}) {
        right: 13px;
      }
    }

    .swiper-pagination-bullet {
      width: 6px; /* Bullet width */
      height: 6px; /* Bullet height */
      background-color: ${color.white};
      opacity: 0.5; /* Bullet opacity */
      margin: 0 4px; /* Adjust spacing between bullets */

      @media (max-width: ${breakpoints.tablet}) {
        width: 6px; /* Bullet width */
        height: 6px; /* Bullet height */
      }
    }

    .swiper-pagination-bullet-active {
      background-color: ${color.white};
      opacity: 1; /* Active bullet opacity */
      top: 5px;
    }
  }
`;

export const CardPropertyInfo = styled.div`
  width: 100%;
  max-width: 347px;

  @media (max-width: ${breakpoints.mobile_large}) {
    width: 100%;
    max-width: 310px;
  }
`;

export const CardPropertyLocation = styled.div`
  display: flex;
  align-items: center;

  color: ${color.dark_gray};
  font-family: ${font.primary};
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  margin-bottom: 10px;

  img {
    margin-right: 4px;
  }
`;

export const CardPropertyName = styled.div`
  color: ${color.bright_red};
  font-family: ${font.primary};
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
  margin-bottom: 10px;
`;

export const CardPropertyDesc = styled.div`
  color: ${color.dark_gray};
  font-family: ${font.primary};
  font-size: 16px;
  font-weight: 400;
  line-height: 20px;
  margin-bottom: 20px;
  width: 100%;
  max-width: 347px;
  height: 60px;

  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3; /* start showing ellipsis when 3rd line is reached */
  white-space: pre-wrap; /* let the text wrap preserving spaces */
`;

export const CardBadgeContainer = styled.div`
  color: ${color.dark_gray};
  font-family: ${font.primary};
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  width: 100%;
  max-width: 347px;

  display: flex;
`;

export const CardBadge = styled.div.withConfig({
  shouldForwardProp: (prop) => prop,
})`
  background-color: ${color.beige};
  // color: ${color.dark_gray};
  color: ${(props) =>
    props.color == "dark_gray" ? `${color.dark_gray}` : `${color.bright_red}`};

  font-family: ${font.primary};
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
  max-width: 347px;
  padding: 6px 12px;
  border-radius: 100px;
  margin-right: 10px;
`;

export const ViewAccomodationsBtn = styled.div`
  display: none;
  justify-content: center;
  align-items: center;

  color: ${color.white};
  background: linear-gradient(250deg, #9a0438, #da1c5c);
  font-family: ${font.primary};
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  text-align: center;
  width: 100%;
  padding: 5px;
  max-width: 293px;
  min-height: 50px;

  margin: 40px 0 0;

  @media (max-width: ${breakpoints.tablet}) {
    display: flex;
  }
`;
