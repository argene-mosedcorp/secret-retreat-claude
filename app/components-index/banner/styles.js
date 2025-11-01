import styled from "styled-components";
import { color, font, breakpoints, content_width } from "@/app/variables";

export const ComponentContainer = styled.div`
  background-color: ${color.dark_gray};
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;


  @media (max-width: ${breakpoints.tablet}) {
  }
`;

export const ContentContainer = styled.div`


  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%; 
  overflow: hidden;
  

    img{
    width: 100%;
    height: auto;
    }

  @media (max-width: ${breakpoints.tablet}) {
  
    img{
      object-fit: cover;
      width: auto;
      height: 900px;
    }

  }

  @media (max-width: ${breakpoints.mobile_large}) {

  }
`;

export const DarkTransparentLayer = styled.div`
  position: absolute;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);

  @media (max-width: ${breakpoints.tablet}) {
  }
`;

export const TextLayer = styled.div`
  position: absolute;
  top: 0;
  width: 100%;
  max-width: 1200px;
  height: 100%;
  

  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 1210px) {
    padding: 0 20px;
  }
`;

export const Title = styled.div`

  font-family: ${font.secondary};
  color: ${color.white};
  font-size: 64px;
  font-weight: 600;
  line-height: 70.72px;

  max-width: 780px;

  margin-bottom: 10px;

  @media (max-width: ${breakpoints.tablet}) {

  font-size: 36px;
  line-height: 40px;

  }
`;


export const Description = styled.div`

  font-family: ${font.primary_light};
  color: ${color.white};
  font-size: 20px;
  font-weight: 300;
  line-height: 28px;

  max-width: 780px;

  margin-bottom: 30px;


  @media (max-width: ${breakpoints.tablet}) {

  font-size: 16px;
  font-weight: 300;
  line-height: 22px;

  }
`;


export const Button = styled.div`

display: flex;
justify-content: center;
align-items: center;

  font-family: ${font.primary};
  color: ${color.white};
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;

  max-width: 179px;
  height: 50px;

  border-bottom: 1px solid white;


  @media (max-width: ${breakpoints.tablet}) {

    font-size: 16px;
  font-weight: 600;
  line-height: 22px;

  }
`;







