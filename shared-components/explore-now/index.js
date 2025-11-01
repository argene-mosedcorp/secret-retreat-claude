"use client";

import React, { useState, useEffect } from "react";

import {
    ComponentContainer,
    ContentContainer,
    Title,
    SubTitle,
    CTAbutton
} from "./styles";

const ExploreNow = () => {

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        mounted && (
            <ComponentContainer id="explore-now">

                <ContentContainer>

                    <Title>
                        Your Secret Retreat Awaits
                    </Title>
                    <SubTitle>
                        Browse through our properties page and let us know how we can best accommodate your dream getaway.
                    </SubTitle>
                    <CTAbutton>
                        Explore Now
                    </CTAbutton>

                </ContentContainer>

            </ComponentContainer>
        )
    );
};

export default ExploreNow;