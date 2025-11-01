import styled from "styled-components";
import {
  color,
  font,
  breakpoints,
  content_width,
  component_width,
} from "@/app/variables";

export const AccordionContainer = styled.div`
  width: 100%;
`;

export const SummaryText = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  color: ${color.bluish_white};
  text-align: left;
  font-family: ${font.primary};
  font-size: 16px;
  font-weight: 600;
  line-height: 20.8px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
`;

export const DetailsText = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  color: ${color.slate_gray};
  text-align: left;
  font-family: ${font.secondary_light};
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: 34.18px;
  padding-left: 10px;

  @media (max-width: ${breakpoints.tablet}) {
    font-size: 15px;
  }
`;

export const ListContainer = styled.ul`
 
  list-style: none;
  padding: 30px;

  .item_text {
    width: 100%;
    font-size: 16px;
    font-weight: 600;
  }

  @media (max-width: ${breakpoints.tablet}) {
  }
`;

export const Item = styled.div`
  font-family: ${font.primary};
  font-weight: 400;
  font-size: 16px;
  line-height: 20.8px;
  color: ${color.brownish_grey};

  display: flex;
  justify-content: flex-start;
  align-items: center;
  width: 100%;
  //max-width: 236px;
  //height: 30px;
  margin-bottom: 15px;

  img {
    margin-right: 10px;
  }

  @media (max-width: ${breakpoints.tablet}) {
    margin-bottom: 19px;
  }
`;

export const SelectedRoleSection = styled.div`
  font-family: ${font.primary_bold};
  font-size: 18px;
  line-height: 25px;
  margin: 30px 0 10px;
  color: ${color.white};
`;

export const SelectedRoleContent = styled.div`
  width: 100%;
  //max-width: 566px;

  font-family: ${font.primary};
  font-weight: 400;
  font-size: 16px;
  line-height: 20px;
  color: ${color.white};

  padding: 30px;

  ul {
    margin-left: 20px;
  }

  span {
    font-family: ${font.primary_bold};
    font-size: 18px;
    line-height: 25px;
  }

  a {
    font-family: ${font.primary_bold};
    text-decoration: none;
    color: ${color.blue};
  }

  .apply_button_container {
    display: flex;
    justify-content: flex-start;
  }

  .apply_button {
    display: flex;
    justify-content: center;
    align-items: center;
    color: ${color.white};
    //background-color: ${color.blue};
    background: linear-gradient(180deg, #6366f1 0%, #4338ca 100%);
    font-family: ${font.primary};
    font-weight: 500;
    font-size: 16px;
    line-height: 20.8;
    width: 100%;
    max-width: 166px;
    height: 51px;
    cursor: pointer;
    border-radius: 5px;
    margin-top: 30px;

    transition: background-color 0.3s ease;

    .chevron_white {
      transform: rotate(-90deg);
    }

    .chevron_black {
      display: none;
    }

    &:hover {
      color: ${color.black};
      background: ${color.white};

      .chevron_white {
        display: none;
      }
      .chevron_black {
        display: block;
      }
    }

    @media (max-width: ${breakpoints.mobile_large}) {
      max-width: unset;
    }
  }
`;

export const CustomUl = styled.ul`
  @media (max-width: ${breakpoints.tablet}) {
    font-size: 15px;
  }
`;

export const CustomLi = styled.li`
  color: ${color.brownish_grey};
  @media (max-width: ${breakpoints.tablet}) {
    font-size: 15px;
  }
`;

export const JobDescription = styled.div`
  font-family: ${font.primary};
  font-weight: 400;
  font-size: 16px;
  line-height: 20.8px;
  color: ${color.brownish_grey};

  @media (max-width: ${breakpoints.tablet}) {
    margin-bottom: 19px;
  }
`;

export const JobFooter = styled.div`
  margin-top: 30px;
  font-family: ${font.primary};
  font-weight: 400;
  font-size: 16px;
  line-height: 20.8px;
  color: ${color.brownish_grey};

  @media (max-width: ${breakpoints.tablet}) {
    margin-bottom: 19px;
  }
`;
