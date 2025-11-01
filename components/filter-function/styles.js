import styled from "styled-components";
import { color, font, breakpoints, content_width } from "@/app/variables";

export const ComponentContainer = styled.div`
  background-color: ${color.white};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 1122px;
  margin: 80px auto;
  padding: 0 15px;

  @media (max-width: ${breakpoints.tablet}) {
  }

  @media (max-width: ${breakpoints.mobile_large}) {
  }
`;

export const FilterFunctionsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  min-height: 82px;
  margin-bottom: 30px;

  border-bottom: 0.5px dashed lightgrey;

  @media (max-width: ${breakpoints.tablet}) {
    min-height: 182px;
    margin-top: 26px;
    justify-content: center;
    flex-wrap: wrap;
    //display: none;
  }

  @media (max-width: ${breakpoints.mobile_large}) {
  }
`;

export const FilterItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  //max-width: 200px;
  height: 50px;

  .demo-simple-select-standard {
    background-color: ${color.white};
    color: ${color.slate_gray};
  }

  @media (max-width: ${breakpoints.tablet}) {
    max-width: unset;
  }

  @media (max-width: ${breakpoints.mobile_large}) {
  }
`;

export const FilterLabel = styled.div`
  font-family: ${font.secondary};
  font-size: 18px;
  font-weight: 400;
  line-height: 25px;
  color: ${color.charcoal_gray};

  @media (max-width: ${breakpoints.tablet}) {
  }

  @media (max-width: ${breakpoints.mobile_large}) {
  }
`;

export const Heading = styled.div`
  font-family: ${font.primary};
  font-size: 24px;
  font-weight: 600;
  line-height: 32px;
  color: ${color.dark_gray};

  @media (max-width: ${breakpoints.tablet}) {
    width: 100%;
    max-width: 620px;
    margin-bottom: 20px;
  }

  @media (max-width: ${breakpoints.mobile_large}) {
  }
`;

export const FilterDropdownContainer = styled.div`
  width: 100%;
  max-width: 620px;
  display: grid;
  gap: 10px;

  grid-template-areas: "capacity price country";
  grid-template-columns: 1fr 1fr 1fr;

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-areas:
      "capacity price"
      "country country";
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 16px;
  }

  @media (max-width: ${breakpoints.mobile_large}) {
  }
`;
