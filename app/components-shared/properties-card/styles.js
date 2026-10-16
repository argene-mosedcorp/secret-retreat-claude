import styled from "styled-components";
import { color, font, breakpoints, content_width } from "@/app/variables";

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 387px;
  height: 512px;
  background-color: ${(props) => props.color_card};

  @media (max-width: ${breakpoints.mobile_large}) {
    width: 100%;
    max-width: 350px;
  }
`;

export const CardImage = styled.div`
  width: 100%;
  height: 250px;
  background-color: lightgrey;
  // margin-bottom: 30px;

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
  padding: 30px 40px 0;
  width: 100%;
  height: 100%;
  // max-width: 347px;

  cursor: pointer;

  @media (max-width: ${breakpoints.mobile_large}) {
    width: 100%;
    // max-width: 310px;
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
  background-color: ${(props) => props.color_badge};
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
