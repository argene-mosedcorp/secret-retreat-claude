import styled from "styled-components";
import { color, font, breakpoints, content_width } from "@/app/variables";

export const ComponentContainer = styled.div`
  background-color: ${color.white};
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 0 20px;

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

  @media (max-width: ${breakpoints.tablet}) {

  }

  @media (max-width: ${breakpoints.mobile_large}) {

  }
`;
