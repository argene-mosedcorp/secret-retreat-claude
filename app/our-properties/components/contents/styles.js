import styled from "styled-components";
import { color, font, breakpoints, content_width } from "@/app/variables";

export const ComponentContainer = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
  padding: 0 20px;
  margin-bottom: 60px;

  @media (max-width: ${breakpoints.tablet}) {
  }
`;

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 1200px;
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

export const PropertyContainer = styled.div`
  display: flex;
  border: 1px solid #e0e0e0;
  margin-bottom: 10px;
  border-radius: 6px;
  height: 200px;
  overflow: hidden;
  min-width: 180px;
   width: 100%;

  .property_image {
    width: 100%;
    object-fit: cover;
    object-position: center;
  }

  @media (max-width: ${breakpoints.tablet}) {
    flex-direction: column;
    width: 100%;
    max-width: 350px;
    height: unset;
    min-height: 500px;
  }
`;

export const ImageContainer = styled.div`
  width: 100%;
  max-width: 350px;
  height: 200px;

  // border: 1px solid red;

  @media (max-width: ${breakpoints.tablet}) {
  }
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 20px 20px 0;

  @media (max-width: ${breakpoints.tablet}) {
    height: 100%;
  }
`;

export const PropertyName = styled.div`
  font-family: ${font.primary};
  font-size: 20px;
  font-weight: 600;
  line-height: 24px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
  color: ${color.bright_red};

  margin-bottom: 5px;

  @media (max-width: ${breakpoints.tablet}) {
  }
`;

export const PropertyLocation = styled.div`
  font-family: ${font.primary};
  font-size: 16px;
  font-weight: 600;
  line-height: 19.2px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
  color: ${color.dark_gray};

  margin-bottom: 5px;

  @media (max-width: ${breakpoints.tablet}) {
  }
`;

export const PropertyDescription = styled.div`
  font-family: ${font.primary};
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
  color: ${color.dark_gray};

  display: -webkit-box; /* Use a flexbox-like layout for WebKit browsers */
  -webkit-box-orient: vertical; /* Set the box orientation to vertical */
  -webkit-line-clamp: 2; /* Show only 3 lines of text */
  overflow: hidden; /* Hide the overflowing content */
  text-overflow: ellipsis;

  margin-bottom: 17px;

  @media (max-width: ${breakpoints.tablet}) {
    -webkit-line-clamp: 6;
  }
`;

export const PricesCapacityContainer = styled.div`
  display: flex;
  align-items: center;
  height: 50px;

  font-family: ${font.primary};
  font-size: 16px;
  font-weight: 600;
  line-height: 19.2px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;

  @media (max-width: ${breakpoints.tablet}) {
    display: none;
  }
`;

export const PricesCapacityContainerMobile = styled.div`
  display: none;

  @media (max-width: ${breakpoints.tablet}) {
    display: flex;
    flex-direction: column;
    width: 100%;
    min-height: 103px;
    background-color: ${color.lighter_gray};
    border-radius: 6px;
    margin-bottom: 20px;
    padding: 20px 10px;
    overflow: hidden;

    .top_portion {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      min-height: 24px;
    }

    .diamond_separator {
      margin: 0 10px;
    }

    .divider {
      width: 100%;
      height: 1px;
      border-bottom: 1px dashed ${color.lightest_gray};
      margin: 10px 0;
    }

    .bottom_portion {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      min-height: 24px;
    }

    font-family: ${font.primary};
    font-size: 16px;
    font-weight: 600;
    line-height: 19.2px;
    text-align: left;
    text-underline-position: from-font;
    text-decoration-skip-ink: none;
  }

  @media (max-width: ${breakpoints.mobile_xxsmall}) {
    .top_portion {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: 100%;
      min-height: 24px;
    }
    .diamond_separator {
      margin: 10px 0;
    }
  }
`;

export const PricePerNight = styled.div`
  font-family: ${font.primary};
  font-size: 20px;
  font-weight: 600;
  line-height: 24px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;

  color: ${color.dark_gray};

  span {
    font-size: 14px;
    font-weight: 400;
    line-height: 16.8px;
    text-align: left;
    text-underline-position: from-font;
    text-decoration-skip-ink: none;
  }
  margin-left: 10px;

  @media (max-width: ${breakpoints.tablet}) {
    text-align: center;
    margin-left: 0;
  }
`;

export const PricePerWeek = styled.div`
  font-family: ${font.primary};
  font-size: 20px;
  font-weight: 600;
  line-height: 24px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;

  color: ${color.dark_gray};

  span {
    font-size: 14px;
    font-weight: 400;
    line-height: 16.8px;
    text-align: left;
    text-underline-position: from-font;
    text-decoration-skip-ink: none;
  }

  @media (max-width: ${breakpoints.tablet}) {
    text-align: center;
  }
`;

export const Capacity = styled.div`
  font-family: ${font.primary};
  font-size: 16px;
  font-weight: 400;
  line-height: 19.2px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;

  color: ${color.dark_gray};

  span {
    font-weight: 900;
  }

  @media (max-width: ${breakpoints.tablet}) {
   text-align: center;
  }
`;

export const ForInviteOnly = styled.div`
  font-family: ${font.primary_italic};
  font-size: 16px;
  font-style: italic;
  font-weight: 600;
  line-height: 19.2px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
  color: ${color.bright_red};

  @media (max-width: ${breakpoints.tablet}) {
  }
`;
