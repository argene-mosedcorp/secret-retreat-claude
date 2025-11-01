import styled from "styled-components";
import { color, font, breakpoints, content_width } from "@/app/variables";

export const ComponentContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  font-family: ${font.primary};
  font-weight: 600;
  font-size: 14px;
  line-height: 16.8px;
  letter-spacing: 0%;
  color: ${color.dark_gray};
  background-color: ${color.white_80};
  width: 97px;
  height: 33px;
  border-radius: 3px;

  @media (max-width: ${breakpoints.tablet}) {
  }
`;

export const ContentContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  .arrow_img{
    width: 16px;
    height: 16px;
    margin-right: 6px;
  }

  @media (max-width: ${breakpoints.tablet}) {
  }

  @media (max-width: ${breakpoints.mobile_large}) {
  }
`;
