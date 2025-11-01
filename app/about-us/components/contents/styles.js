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

export const BannerSection = styled.div`

  position: relative;
  width: 100%;
  border-radius: 6px;
  overflow: hidden;

  img{
    width: 100%;
    height: auto;
  }
`;


export const TextLayer = styled.div`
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
  justify-content: flex-end;
  width: 100%;
  height: 100%;
  padding: 10px;


  @media (max-width: ${breakpoints.tablet}) {

  }

  @media (max-width: ${breakpoints.mobile_large}) {

  }
`;


export const PropertyName = styled.div`
  position: relative;
  font-family: ${font.primary};
  font-size: 16px;
  font-weight: 600;
  width: 100%;
`;

export const PropertyLocation = styled.div`
  position: relative;
  font-family: ${font.primary};
  font-size: 14px;
  font-weight: 400;
  width: 100%;
`;



export const AboutUsSection = styled.div`
  position: relative;
  width: 100%;
  max-width: 900px;
  min-height: 355px;
  padding: 60px 0;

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


export const SectionSubHeading = styled.div`
  font-family: ${font.primary};
  font-size: 24px;
  font-weight: 600;
  line-height: 32px;
  color: ${color.dark_gray};
  text-align: center;
  width: 100%;
  margin-bottom: 30px;
`;


export const SectionDescription = styled.div`
  font-family: ${font.primary};
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  color: ${color.dark_gray};
  text-align: center;
  width: 100%;
`;

export const OtherPropertiesSection = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 60px;

  @media (max-width: ${breakpoints.tablet}) {
    flex-direction: column;
    align-items: center;
    margin-bottom: 30px;
  }
`;

export const Property = styled.div`
  position: relative;
  width: 100%;
  max-width: 380px;
  margin: 4px;

  border-radius: 6px;
  overflow: hidden;

  img{
    width: 100%;
    height: auto;
  }
`;




export const OurStorySection = styled.div`
  display: flex;
  width: 100%;
  min-height: 355px;
  padding: 60px 0;

  border-top: .5px dashed lightgray;

  .our_story_heading{
    text-align: left;
    max-width: 204px;
  }

  .our_story_description{
    text-align: left;
  }

  @media (max-width: ${breakpoints.tablet}) {
    flex-direction: column;
    align-items: center;
    padding: 30px 0;

    .our_story_heading{
      text-align: center;
    }

    .our_story_description{
    text-align: center;
    }

  }

`;