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

export const SectionHeading = styled.div`

  font-family: ${font.primary};
  font-size: 32px;
  font-weight: 600;
  line-height: 40px;
  color: ${color.dark_gray};
  text-align: left;
  width: 100%;
  margin-bottom: 60px;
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

export const FormEnquiriesAndMapContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  height: auto;
  padding: 60px 0;

  @media (max-width: ${breakpoints.tablet}) {
    flex-direction: column;
    align-items: center;
  }
`;

export const FormEnquiriesContainer = styled.div`
  width: 100%;
  max-width: 500px;
  //min-height: 892px;
  margin-right: 5px;

  img{
    width: 100%;
    height: auto;
  }

  @media (max-width: ${breakpoints.tablet}) {
    max-width: unset;
    margin-bottom: 30px;
  }
    
`;


export const FormContainer = styled.div`
  width: 100%;
  max-width: 500px;
  min-height: 454px;
  margin-right: 5px;
  margin-bottom: 60px;

    @media (max-width: ${breakpoints.tablet}) {
    max-width: unset;
  }
    
`;

export const FormContainerHeading = styled.div`

font-family: ${font.primary};
font-size: 24px;
font-weight: 600;
line-height: 32px;
color: ${color.dark_gray};
text-align: left;
width: 100%;
margin-bottom: 20px;


`;

export const FormContainerSubHeading = styled.div`

font-family: ${font.primary};
font-size: 16px;
font-weight: 400;
line-height: 24px;
color: ${color.dark_gray};
text-align: left;
width: 100%;
margin-bottom: 20px;


`;

export const FieldSectionName = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
width: 100%;
  

  margin-bottom: 8px;
`;



export const FieldSectionEmail = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
  width: 100%;
  
  margin-bottom: 8px;
`;

export const FieldSectionPhone = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
  width: 100%;
  
  margin-bottom: 8px;
`;


export const FieldSectionMessage = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
width: 100%;
  
  margin-bottom: 20px;
`;


export const CustomerInfoField = styled.input`
  font-family: ${font.primary};
  color: ${color.dark_gray};
  background-color: ${color.white};
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: 0em;
  text-align: left;
  outline: none;
  width: 100%;
  max-width: 600px;
  height: 50px;
  padding: 0 10px;
  border: 1px solid ${color.lightest_gray};


  @media (max-width: ${breakpoints.tablet}) {
    max-width: unset;
  }
`;

export const MessageField = styled.textarea`
  font-family: ${font.primary};
  color: ${color.dark_gray};
  background-color: ${color.white};
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: 0em;
  text-align: left;
  outline: none;
  width: 100%;
  max-width: 600px;
  height: 120px;
  padding: 0 10px;
  border: 1px solid ${color.lightest_gray};

  @media (max-width: ${breakpoints.tablet}) {
    max-width: unset;
  }
`;

export const Helpertext = styled.div`
  font-family: ${font.primary_italic};
  color: ${color.dark_gray};
  text-align: left;
  text-transform: uppercase;
  font-size: 10px;
  width: 100%;
  max-width: 624px;
  //align-self: flex-start;

  @media (max-width: ${breakpoints.tablet}) {
    margin-bottom: 0;
  }
`;


export const MapContainer = styled.div`
  display: flex;
  align-items: flex-start;
  width: 100%;
  max-width: 640px;
  min-width: 480px;
  margin-left: 5px;

  img{
    width: 100%;
    height: auto;
  }

  @media (max-width: ${breakpoints.tablet}) {
    min-width: unset;
  }
`;



export const Enquiries = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  min-height: 158px;
  background-color: ${color.lighter_gray};
  padding: 20px

`;


export const EnquiriesHeading = styled.div`

font-family: ${font.primary};
font-size: 20px;
font-weight: 600;
line-height: 28px;
color: ${color.dark_gray};
text-align: left;
width: 100%;
margin-bottom: 20px;


`;

export const EnquiriesAddress = styled.div`

display: flex;
align-items: center;

  font-family: ${font.primary};
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  color: ${color.dark_gray};
  text-align: left;
  width: 100%;
  margin-bottom: 10px;

  img{
    width: 30px;
    height: 30px;
    margin-right: 5px;
  }

`;

export const EnquiriesEmail = styled.div`

display: flex;
align-items: center;

  font-family: ${font.primary};
  font-size: 16px;
  font-weight: 400;
  line-height: 19.2px;
  color: ${color.bright_red};
  text-align: left;
  width: 100%;

  img{
    width: 30px;
    height: 30px;
    margin-right: 5px;
  }


`;


export const FieldSectionButton = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 150px;
  min-height: 44px;
  background-color: ${color.bright_red};
  margin: 21.85px 0;

  font-family: ${font.primary_semi_bold};
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  letter-spacing: 0em;
  text-align: left;
  user-select: none;


  color: ${color.white};

  cursor: pointer;

  @media (max-width: ${breakpoints.tablet}) {
    max-width: none;
  }
`;



