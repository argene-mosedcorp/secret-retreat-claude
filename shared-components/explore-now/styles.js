import styled from "styled-components";
import { color, font, breakpoints, content_width } from "@/app/variables";

export const ComponentContainer = styled.div`
  background-color: ${color.lighter_gray};
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 5px 20px;
  margin-bottom: 60px;

  @media (max-width: ${breakpoints.tablet}) {
  }
`;

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  min-height: 286px;

  @media (max-width: ${breakpoints.tablet}) {

  }

  @media (max-width: ${breakpoints.mobile_large}) {

  }
`;


export const Title = styled.div`
    font-family: ${font.primary};
    font-size: 20px;
    font-weight: 600;
    line-height: 28px;
    color: ${color.dark_gray};
    text-align: center;
    margin-bottom: 10px;
`;


export const SubTitle = styled.div`
    font-family: ${font.primary};
    font-size: 24px;
    font-weight: 600;
    line-height: 32px;
    color: ${color.dark_gray};
    max-width: 900px;
    text-align: center;
    margin-bottom: 20px;

`;



export const CTAbutton = styled.div`

    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(250deg, #9A0438, #DA1C5C);
    font-family: ${font.primary};
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
    color: ${color.white};
    width: 100%;
    max-width: 150px;
    min-height: 44px;
    text-align: center;
    border-radius: 3px;
`;

