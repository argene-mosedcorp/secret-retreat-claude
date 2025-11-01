"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";


import {
    ComponentContainer,
    ContentContainer,
} from "./styles";



const Template = () => {

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        mounted && (
            <ComponentContainer id="template">

                <ContentContainer>
                  

                </ContentContainer>

            </ComponentContainer>
        )
    );
};

export default Template;