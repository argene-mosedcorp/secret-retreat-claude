import styled from "styled-components";
import { color, font, breakpoints, content_width } from "@/app/variables";

export const ComponentContainer = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
  padding: 0 20px;

  @media (max-width: ${breakpoints.tablet}) {
  }
`;

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 1210px;
  padding: 60px 0;

  .breadcrumb_text {
    font-family: ${font.primary};
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;
    color: ${color.dark_gray};
  }

  @media (max-width: ${breakpoints.tablet}) {
  }

  @media (max-width: ${breakpoints.mobile_large}) {
  }
`;

export const Description = styled.div`
  font-family: ${font.primary_italic};
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  margin-bottom: 30px;
  width: 100%;
  max-width: 1210px;
  padding-bottom: 30px;
  border-bottom: 0.5px dashed lightgrey;
`;


export const PropertyLocation = styled.div`
  position: relative;
  font-family: ${font.primary};
  font-size: 14px;
  font-weight: 400;
  width: 100%;
`;
