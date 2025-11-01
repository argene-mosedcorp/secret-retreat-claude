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
  max-width: 1200px;

  .breadcrumb_text{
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



export const AboutUsSection = styled.div`
  position: relative;
  width: 100%;
  max-width: 1210px;
  min-height: 355px;
  padding: 60px 0 40px;

  @media (max-width: ${breakpoints.tablet}) {
    padding: 30px 0;
  }
`;

export const SectionHeading = styled.div`

  font-family: ${font.primary};
  font-size: 32px;
  font-weight: 600;
  line-height: 40px;
  color: ${color.dark_gray};
  text-align: center;
  width: 100%;
  margin-bottom: 30px;
`;




