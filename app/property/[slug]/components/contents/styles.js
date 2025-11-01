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

export const TitleAndButtonsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin: 20px 0;

  @media (max-width: ${breakpoints.mobile_large}) {
    flex-direction: column;
  }
`;

export const PropertyName = styled.div`
  font-family: ${font.primary};
  font-weight: 600;
  font-size: 32px;
  line-height: 40px;
  letter-spacing: 0%;

  @media (max-width: ${breakpoints.mobile_large}) {
    margin-bottom: 20px;
  }
`;

export const EnquireButton = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  font-family: ${font.primary};
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0%;
  text-align: center;

  color: ${color.white};
  background-color: ${color.bright_red};

  width: 115px;
  height: 50px;
  border-radius: 3px;
  margin-right: 10px;

  @media (max-width: ${breakpoints.mobile_large}) {
    width: 100%;
  }
`;

export const BookButton = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  font-family: ${font.primary};
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0%;
  text-align: center;

  color: ${color.white};
  background-color: ${color.bright_red};

  width: 135px;
  height: 50px;
  border-radius: 3px;
  margin-left: 10px;

  @media (max-width: ${breakpoints.mobile_large}) {
    width: 100%;
  }
`;

export const ImageContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 10px;
`;

export const MainImageContainer = styled.div`
  width: 67%;
  //max-width: 800px;
  margin-right: 5px;
  img {
    width: 100%;
    height: auto;
  }
  @media (max-width: ${breakpoints.mobile_large}) {
    width: 100%;
    margin-right: 0;
  }
`;

export const OtherImageContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 33%;
  max-width: 390px;
  img {
    width: 100%;
    height: auto;
  }
  @media (max-width: ${breakpoints.mobile_large}) {
    display: none;
  }
`;

export const LocationPriceContainer = styled.div`
  display: flex;
  width: 100%;
  min-height: 70px;
  justify-content: space-between;
  border-radius: 6px;
  border-width: 1px;
  padding: 10px;
  border: 1px solid ${color.lightest_gray};
  margin-bottom: 30px;
  overflow: hidden;

  @media (max-width: ${breakpoints.tablet}) {
    flex-direction: column;
    align-items: center;
  }
`;

export const Location = styled.div`
  display: flex;
  align-items: center;
  font-family: ${font.primary_italic};
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0%;
`;

export const InfoAndGuideLines = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;

  @media (max-width: ${breakpoints.tablet}) {
    flex-direction: column;
    align-items: center;
  }
`;

export const SubtitleDescContainer = styled.div`
  width: 100%;
  max-width: 710px;
  margin-right: 10px;

  @media (max-width: ${breakpoints.tablet}) {
    margin-right: 0;
    margin-bottom: 20px;
  }
`;

export const Subtitle = styled.div`
  font-family: Lato;
  font-weight: 600;
  font-size: 24px;
  line-height: 32px;
  letter-spacing: 0%;
  margin-bottom: 20px;
`;

export const Description = styled.div`
  font-family: ${font.primary_italic};
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0%;
  text-align: justify;
`;

export const PriceContainer = styled.div`
  display: flex;
`;

export const Price = styled.div`
  font-family: ${font.primary};
  font-weight: 600;
  font-size: 32px;
  line-height: 40px;
  letter-spacing: 0%;
  text-align: right;

  span {
    font-family: ${font.primary};
    font-weight: 400;
    font-size: 14px;
    line-height: 20px;
    letter-spacing: 0%;
    text-align: right;
  }
`;

export const LocationPriceDivider = styled.div`
  display: none;
  width: 100%;
  max-width: 310px;
  height: 1;
  border-bottom: 1px dotted ${color.lightest_gray};
  margin: 10px 0;

  @media (max-width: ${breakpoints.tablet}) {
    display: block;
  }
`;

export const PriceDivider = styled.div`
  width: 1;
  height: 50;
  border-right: 1px dotted ${color.lightest_gray};
  margin: 0 20px;
`;

export const BookingGuideLinesContainer = styled.div`
  width: 100%;
  height: auto;
  max-width: 460px;
  background-color: ${color.lighter_gray};
  padding: 20px;
  border-radius: 6px;

  @media (max-width: ${breakpoints.tablet}) {
    max-width: unset;
  }
`;

export const BookingGuideLinesTitle = styled.div`
  font-family: ${font.primary};
  font-weight: 600;
  font-size: 20px;
  line-height: 28px;
  letter-spacing: 0%;
  margin-bottom: 20px;
`;

export const BookingGuideLinesItems = styled.div`
  font-family: ${font.primary_italic};
  font-family: Lato;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0%;

  span {
    font-weight: 600;
  }
`;

export const LayoutAccomodationsSection = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  overflow: hidden;
  margin-bottom: 30px;
`;

export const LayoutAccomodationsLabel = styled.div`
  font-family: ${font.primary};
  font-weight: 600;
  font-size: 24px;
  line-height: 32px;
  letter-spacing: 0%;
  margin-bottom: 20px;
`;

export const LayoutAccomodationsTabsSection = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-around;

  height: 50px;
  justify-content: space-between;
  padding-right: 20px;
  padding-left: 20px;
  border-top-left-radius: 6px;
  border-top-right-radius: 6px;

  border: 1px solid ${color.lightest_gray};
  background: ${color.lighter_gray};
`;

export const LayoutAccomodationsTab = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  cursor: pointer;
`;

export const TabTextContainer = styled.div`
  font-family: ${font.primary};
  font-weight: 600;
  font-size: 16px;
  line-height: 19.2px;
  letter-spacing: 0%;
  text-align: center;

  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

export const LayoutAccomodationsDetails = styled.div.withConfig({
  shouldForwardProp: (prop) => prop,
})`
  display: flex;
  justify-content: space-between;
  border: 1px solid ${color.lightest_gray};
  border-top: 0px;
  width: 100%;
  padding: 20px;
  border-bottom-left-radius: 6px;
  border-bottom-right-radius: 6px;

  .name {
    font-family: ${font.primary};
    font-weight: 600;
    font-size: 20px;
    line-height: 28px;
    letter-spacing: 0%;
  }

  .description {
    font-family: ${font.primary};
    font-weight: 400;
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0%;
    text-align: justify;
    //height: 212px;
    //height: unset;
    height: ${(props) => (props.expanddetails == true ? `212px` : `unset`)};
    overflow: hidden;
  }
`;

export const LayoutAccomodationsDetailsText = styled.div`
  border-top: 0px;
  width: 100%;
  max-width: 660px;
  margin-right: 20px;
  //overflow: hidden;
`;

export const MoreDetails = styled.div`
  font-family: ${font.primary};
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0%;
  text-align: center;
  color: #d91b5b;

  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 175px;
  min-height: 50px;
  border-radius: 3px;
  background: #fbe8ef;

  cursor: pointer;
  user-select: none;
`;

export const LayoutAccomodationsDetailsImageContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-top: 0px;
  width: 100%;
  max-width: 480px;

  img {
    width: 100%;
    height: auto;
    margin-bottom: 10px;
  }

  .image_note {
    display: flex;
    justify-content: center;
    width: 100%;
    max-width: 480px;
    min-height: 40px;
    padding: 8px;
    gap: 10px;
    border-radius: 6px;
    background-color: ${color.lighter_gray};

    font-family: ${font.primary};
    font-weight: 400;
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0%;
    text-align: center;
  }
`;

export const TabMarker = styled.div`
  position: absolute;
  bottom: 0px;
  width: 100%;
  height: 4px;
  background-color: ${color.bright_red};
  border-top-left-radius: 3px;
  border-top-right-radius: 3px;
`;

export const SectionDivider = styled.div`
  width: 100%;
  height: 1px;
  border-bottom: 1px dashed ${color.lightest_gray};
  margin: 30px 0;

  @media (max-width: ${breakpoints.tablet}) {
    display: block;
  }
`;

export const AboutSectionHeading = styled.div`
  width: 100%;
  margin-bottom: 30px;
  @media (max-width: ${breakpoints.tablet}) {
  }
`;

export const AboutSection = styled.div`
  width: 100%;
  border: 1px solid ${color.lightest_gray};
  border-radius: 6px;
  padding: 20px;
  margin-bottom: 30px;

  @media (max-width: ${breakpoints.tablet}) {
    display: block;
  }
`;

export const ChipSection = styled.div`
  display: flex;
  flex-wrap: wrap;
  @media (max-width: ${breakpoints.tablet}) {
    
`;

export const Chip = styled.span`
  display: flex;
  align-items: center;

  border-radius: 6px;
  padding: 10px;
  margin-right: 10px;
  margin-bottom: 10px;
  width: auto;
  background-color: ${color.lighter_gray};

  img {
    margin-right: 5px;
  }

  .label {
    font-family: ${font.primary};
    font-weight: 600;
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0%;
    margin-right: 5px;
  }

  .value {
    font-family: ${font.primary};
    font-weight: 400;
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0%;
  }

  @media (max-width: ${breakpoints.tablet}) {
  }
`;

export const AboutSubSection = styled.div`
  display: flex;
  flex-direction: column;
  display: flex;

  ul {
    padding-left: 20px;
    column-count: 2;
    column-gap: 20px;
  }

  li {
    font-family: ${font.primary};
    font-weight: 400;
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0%;
    margin-bottom: 10px;
  }
`;

export const AboutSubSectionLabel = styled.div`
  font-family: ${font.primary};
  font-weight: 600;
  font-size: 20px;
  line-height: 28px;
  letter-spacing: 0%;
  margin-bottom: 20px;
`;

export const AboutSubSectionListContainer = styled.div.withConfig({
  shouldForwardProp: (prop) => prop,
})`
  margin-bottom: 20px;

  ${(props) =>
    props.dark_background == "true"
      ? `border-radius: 6px;
  border: 1px solid ${color.lightest_gray};
  background-color: ${color.lighter_gray};
  padding: 20px;`
      : `unset`};
`;

export const AreaSectionHeading = styled.div`
  width: 100%;
  margin-bottom: 30px;
  @media (max-width: ${breakpoints.tablet}) {
  }
`;

export const AreaSection = styled.div`
  width: 100%;
  border: 1px solid ${color.lightest_gray};
  border-radius: 6px;
  padding: 20px;
  margin-bottom: 30px;

  img {
    width: 100%;
    height: auto;
    margin-bottom: 20px;
  }

  @media (max-width: ${breakpoints.tablet}) {
    display: block;
  }
`;

export const AreaSectionSubHeading = styled.div`
  font-family: ${font.primary};
  font-weight: 600;
  font-size: 20px;
  letter-spacing: 0%;

  width: 100%;
  margin-bottom: 20px;
  @media (max-width: ${breakpoints.tablet}) {
  }
`;

export const AreaSectionDescription = styled.div`
  font-family: ${font.primary};
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0%;
  text-align: justify;

  height: ${(props) => (props.expanddetails == true ? `212px` : `unset`)};
  overflow: hidden;
`;

export const MapContainer = styled.div`
  width: 100%;
  height: 600px;
  border-radius: 6px;
  overflow: hidden;

  @media (max-width: ${breakpoints.tablet}) {
    height: 350px;
  }
`;

export const TabsContainer = styled.div`
  display: flex;
  border: 1px solid ${color.lightest_gray};
  margin-bottom: 20px;
  border-radius: 6px;
  overflow: hidden;

  // @media (max-width: ${breakpoints.tablet}) {
  //   height: 350px;
  // }
`;

export const TabItemsContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 298px;

  user-select: none;
  cursor: pointer;

  // @media (max-width: ${breakpoints.tablet}) {
  //   height: 350px;
  // }
`;

export const TabItem = styled.div.withConfig({
  shouldForwardProp: (prop) => prop,
})`
  width: 100%;
  border: 1px solid ${color.lightest_gray};

  padding: 13px;

  font-family: ${font.primary};
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0%;
  margin-right: 5px;

  //@media (max-width: ${breakpoints.tablet}) {
  //   height: 350px;
  //}
`;

export const TabsContentContainer = styled.div`
border: 1px solid ${color.lightest_gray};
width: 100%;
max-width: 867px;
padding: 20px;
background-color: ${color.lighter_gray};

`;
