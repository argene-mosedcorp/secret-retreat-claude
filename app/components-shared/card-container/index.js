import React, { useState, useEffect } from "react";

import {
    ComponentContainer,
    ContentContainer
} from "./styles";

const CardContainer = ({ children }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    mounted && (
      <ComponentContainer>
        <ContentContainer>
      { children }
      </ContentContainer>
      </ComponentContainer>
    )
  );
};

export default CardContainer;
