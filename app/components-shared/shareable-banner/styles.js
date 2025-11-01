import styled from "styled-components";
import { color, font, breakpoints, content_width } from "@/app/variables";

export const ComponentContainer = styled.div`
  position: relative;
  width: 100%;
  border-radius: 6px;
  overflow: hidden;
  margin-bottom: 20px;

  img {
    width: 100%;
    height: auto;
  }

  @media (max-width: ${breakpoints.tablet}) {
  }
`;

export const ContentContainer = styled.div`
  @media (max-width: ${breakpoints.tablet}) {
  }

  @media (max-width: ${breakpoints.mobile_large}) {
  }
`;

export const BannerOverlay = styled.div`
  background: linear-gradient(to top, black -5%, transparent 40%);

  box-sizing: border-box;
  font-family: ${font.primary};
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  color: ${color.white};

  position: absolute;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 10px;

  @media (max-width: ${breakpoints.tablet}) {
  }

  @media (max-width: ${breakpoints.mobile_large}) {
  }
`;

export const BannerTitle = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  font-family: ${font.primary};
  font-weight: 500;
  font-size: 48px;
  line-height: 68px;
  letter-spacing: 8px;
  text-align: center;

  width: 100%;
  //max-width: 635px;

  @media (max-width: ${breakpoints.tablet}) {
    font-weight: 600;
    font-size: 32px;
    max-width: 310px;
    line-height: 40px;
    letter-spacing: 0;
  }
`;

export const PropertyName = styled.div`
  position: relative;
  font-family: ${font.primary};
  font-size: 16px;
  font-weight: 600;
  width: 100%;
  @media (max-width: ${breakpoints.tablet}) {
    display: none;
  }
`;

export const PropertyLocation = styled.div`
  position: relative;
  font-family: ${font.primary};
  font-size: 14px;
  font-weight: 400;
  width: 100%;
  @media (max-width: ${breakpoints.tablet}) {
    display: none;
  }
`;
