import styled from "styled-components";
import { color, font, breakpoints, content_width } from "@/app/variables";

export const ComponentContainer = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;

  @media (max-width: ${breakpoints.tablet}) {
  }
`;


export const ContentContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 40px 20px;

  @media (max-width: ${breakpoints.tablet}) {
  }

  @media (max-width: ${breakpoints.mobile_large}) {
  }

`;