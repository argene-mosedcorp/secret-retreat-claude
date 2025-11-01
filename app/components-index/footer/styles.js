import styled from "styled-components";
import { color, font, breakpoints, content_width } from "@/app/variables";

export const ComponentContainer = styled.div`
  background-color: ${color.dark_gray};
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  border-top: 4px solid ${color.bright_red};
  padding: 100px 20px;

  @media (max-width: ${breakpoints.tablet}) {
    padding: 60px 20px;
  }
`;

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 1200px;

  @media (max-width: ${breakpoints.tablet}) {

  }

  @media (max-width: ${breakpoints.mobile_large}) {

  }
`;


export const Logo = styled.div`
  display: flex;
  justify-content: flex-start;
  width: 100%;
  margin-bottom: 60px;
  
  img{
  width: 100%;
  max-width:300px;
  object-fit: contain;
  }

  @media (max-width: ${breakpoints.tablet}) {
   justify-content: center;
   margin-bottom: 30px;
  }
`;

export const Description = styled.div`
  display: flex;
  justify-content: flex-start;
  width: 100%;

  color: ${color.white};
  font-family: ${font.primary};
  font-size: 32px;
  font-style: normal;
  font-weight: 600;  
  line-height: 40px;

  margin-bottom: 30px;

  @media (max-width: ${breakpoints.tablet}) {
  font-size: 24px;
   line-height: 32px;
   text-align: center;
  }

`;

export const CTA = styled.div`
  display: flex;
  justify-content: flex-start;
  width: 100%;

  color: ${color.white};
  font-family: ${font.primary};

  .cta_text_container{
  width: 100%;
  }


  .highlight{
    color: ${color.light_gray};
    font-family: ${font.primary};
  }

  font-size: 20px;
  font-style: normal;
  font-weight: 600;  
  line-height: 28px;
  margin-bottom: 60px;

  @media (max-width: ${breakpoints.tablet}) {

   font-size: 20px;
   line-height: 28px;
   text-align: center;
  }
 
`;

export const CountrySection = styled.div`
  width: 100%;
  border-top: 1px dotted ${color.light_gray};
  padding: 60px 0;

  @media (max-width: ${breakpoints.tablet}) {
   display: none;
  }
`;

export const CountrySectionLabel = styled.div`
    color: ${color.white};
    font-family: ${font.primary};
    font-size: 20px;
    font-style: normal;
    font-weight: 600;  
    line-height: 28px;
  
    margin-bottom: 30px;

`;

export const CountryList = styled.div`

    display: flex;
    justify-content: space-between;


`;

export const CountryContainer = styled.div`
display: inline-block;
 
`;

export const CountryName = styled.div`
     color: ${color.white};
     font-family: ${font.primary};
     font-size: 16px;
     font-style: normal;
     font-weight: 600;  
     line-height: 19.2px;
     text-transform: uppercase;
     margin-bottom: 10px;
`

export const PropertyName = styled.div`
     color: ${color.light_gray};
     font-family: ${font.primary};
     font-size: 14px;
     font-style: normal;
     font-weight: 600;  
     line-height: 20px;
     margin-bottom: 10px;
`

export const MapEmailSection = styled.div`
  display: flex;
  width: 100%;
  border-top: 1px dotted ${color.light_gray};
  padding: 30px 0;

  @media (max-width: ${breakpoints.tablet}) {
   flex-direction: column;
  }
`;

export const Map = styled.div`
    display: flex;
    align-items: center;
     color: ${color.white};
     font-family: ${font.primary};
     font-size: 16px;
     font-style: normal;
     font-weight: 600;  
     line-height: 19.2px;
     margin-right: 30px;

     img{
     margin-right: 10px;
     }

    @media (max-width: ${breakpoints.tablet}) {
    line-height: 24px;
     margin-bottom: 10px;
     max-width: 350px;
    }
`;

export const Email = styled.div`
    display: flex;
    align-items: center;
     color: ${color.light_gray};
     font-family: ${font.primary};
     font-size: 16px;
     font-style: normal;
     font-weight: 600;  
     line-height: 19.2px;

     img{
     margin-right: 8px;
     }

     @media (max-width: ${breakpoints.tablet}) {
    line-height: 24px;
    max-width: 350px;
    }
`;


export const CopyrightPrivacySection = styled.div`
  display: flex;
  width: 100%;
  border-top: 1px dotted ${color.light_gray};
  padding: 30px 0 0;

  @media (max-width: ${breakpoints.tablet}) {
   justify-content: space-between;
  }
`;

export const Copyright = styled.div`
    display: flex;
    align-items: center;
     color: ${color.light_gray};
     font-family: ${font.primary};
     font-size: 16px;
     font-style: normal;
     font-weight: 600;  
     line-height: 19.2px;
     margin-right: 30px;

     .highlight{
     color: ${color.white};
     }

     @media (max-width: ${breakpoints.tablet}) {
    line-height: 24px;
    }
`;

export const CopyrightYear = styled.div`
    display: flex;
    align-items: center;
     color: ${color.white};
     font-family: ${font.primary};
     font-size: 16px;
     font-style: normal;
     font-weight: 600;  
     line-height: 19.2px;

     @media (max-width: ${breakpoints.tablet}) {
    line-height: 24px;
    }
`;

export const Privacy = styled.div`
    display: flex;
    align-items: center;
     color: ${color.light_gray};
     font-family: ${font.primary};
     font-size: 16px;
     font-style: normal;
     font-weight: 600;  
     line-height: 19.2px;

     @media (max-width: ${breakpoints.tablet}) {
    line-height: 24px;
    }

`;



