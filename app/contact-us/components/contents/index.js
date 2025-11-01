"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';

import ExploreNow from "@/shared-components/explore-now";

import the_samata from "./images/the_samata.png"
import map from "./images/map.png"
import mail from "./images/mail.png"
import map_pin from "./images/map_pin.png"

import {
    ComponentContainer,
    ContentContainer,
    BannerSection,
    TextLayer,
    SectionHeading,
    SectionSubHeading,
    SectionDescription,
    PropertyName,
    PropertyLocation,
    FormEnquiriesAndMapContainer,
    FormEnquiriesContainer,
    FormContainer,
    FormContainerHeading,
    FormContainerSubHeading,
    FieldSectionName,
    FieldSectionEmail,
    FieldSectionPhone,
    FieldSectionMessage,
    FieldSectionButton,
    Helpertext,
    CustomerInfoField,
    MessageField,
    MapContainer,
    Enquiries,
    EnquiriesHeading,
    EnquiriesAddress,
    EnquiriesEmail,

} from "./styles";



const Contents = () => {

    const [mounted, setMounted] = useState(false);

    const [buttonDisable, setButtonDisable] = useState(false);


    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
        file: null,
    });


    const [errors, setErrors] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
        file: "",
    });

    const resetForm = () => {

        setFormData({
            name: "",
            email: "",
            phone: selectedRole.name,
            message: "",
            file: null,
        })

        setErrors({
            name: "",
            email: "",
            phone: "",
            message: "",
            file: "",
        })
    }

    useEffect(() => {
        setMounted(true);
    }, []);


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!buttonDisable) {
            const statusArray = [
                errors.name,
                errors.email,
                errors.phone,
                errors.message,
            ];
            const status = statusArray.every((val) => val === "");

            if (
                status &&
                formData.name &&
                formData.email &&
                formData.phone &&
                formData.message
            ) {
                setSendStatus("sending");
                setButtonDisable(true);
                submitData(formData);
            } else {
                let newErrors = { ...errors };

                if (formData.name === "") {
                    newErrors.name = "*Name is required.";
                }
                if (formData.email === "") {
                    newErrors.email = "*Email is required.";
                }
                if (formData.phone === "") {
                    newErrors.phone = "*Phone is required.";
                }
                if (!formData.message) {
                    newErrors.message = "*Message is required.";
                }

                setErrors(newErrors);
            }
        }
    };



    const handleInputChange = (e) => {
        const { name, value } = e.target;
        let newErrors = { ...errors, [name]: "" };

        if (value.trim() === "") {
            newErrors[name] = `*${name.charAt(0).toUpperCase() + name.slice(1).replace('_', ' ')} is required.`;
        } else if (name === "email" && !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
            newErrors.email = "*Valid email only.";
        } else if (name === "name" && !/^[a-zA-Z ]*$/.test(value)) {
            newErrors.name = "*Letters only.";
        }else if (name === "phone" && !/^\d+$/.test(value)) { // Allow any number of digits
            newErrors.phone = "*Valid phone number only. Digits only.";
        }
        setFormData({ ...formData, [name]: value });
        setErrors(newErrors);
    };


    function handleClick(event) {
        //event.preventDefault();
        console.info('You clicked a breadcrumb.');
    }


    const breadcrumbs = [
        <Link
            className="breadcrumb_text"
            underline="hover"
            key="1"
            color="inherit"
            href="/"
        // onClick={handleClick}
        >
            Home
        </Link>,
        <Link
            className="breadcrumb_text"
            underline="hover"
            key="2"
            color="inherit"
            href="/contact-us"
        // onClick={handleClick}
        >
            Contact Us
        </Link>,
    ];

    return (
        mounted && (
            <ComponentContainer >

                <ContentContainer>

                    <Stack spacing={2} style={
                        {
                            width: "100%",
                            height: "30px",
                            margin: "10px 0",
                            borderBottom: ".5px dashed lightgrey"
                        }
                    }>
                        <Breadcrumbs separator="›" aria-label="breadcrumb">
                            {breadcrumbs}
                        </Breadcrumbs>
                    </Stack>


                    <BannerSection>
                        <TextLayer>
                            <PropertyName>The Samata</PropertyName>
                            <PropertyLocation>Bali, Indonesia</PropertyLocation>
                        </TextLayer>
                        <Image
                            src={the_samata}
                            width={1200}
                            height={675}
                            alt="contact_us_banner"
                        />
                    </BannerSection>


                    <FormEnquiriesAndMapContainer>

                        <FormEnquiriesContainer>

                            <SectionHeading>
                                Contact Us
                            </SectionHeading>


                            <FormContainer>

                                <FormContainerHeading>
                                    Talk with our sales agent
                                </FormContainerHeading>

                                <FormContainerSubHeading>
                                    Fill out your information and our representative will reach out to you.
                                </FormContainerSubHeading>

                                <FieldSectionName>
                                    <CustomerInfoField
                                        type="text"
                                        name="name"
                                        placeholder="Your Name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                    />
                                    {errors.name && <Helpertext>{errors.name}</Helpertext>}
                                </FieldSectionName>

                                <FieldSectionEmail>
                                    <CustomerInfoField
                                        type="text"
                                        name="email"
                                        placeholder="Your Email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                    />
                                    {errors.email && <Helpertext>{errors.email}</Helpertext>}
                                </FieldSectionEmail>

                                <FieldSectionPhone>
                                    <CustomerInfoField
                                        type="text"
                                        name="phone"
                                        placeholder="Your Telephone Number"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                    />
                                    {errors.phone && <Helpertext>{errors.phone}</Helpertext>}
                                </FieldSectionPhone>

                                <FieldSectionMessage>
                                    <MessageField
                                        type="text-area"
                                        name="message"
                                        placeholder="Your Message"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                    />
                                    {errors.message && <Helpertext>{errors.message}</Helpertext>}
                                </FieldSectionMessage>

                                <FieldSectionButton
                                    onClick={handleSubmit}
                                    style={{
                                        cursor: !buttonDisable ? "pointer" : "auto",
                                        opacity: !buttonDisable ? 1 : .6,
                                        //backgroundColor: !buttonDisable ? color.charcoal_gray : color.white,
                                    }}
                                >
                                    SEND
                                </FieldSectionButton>

                            </FormContainer>


                            <Enquiries>
                                <EnquiriesHeading>
                                    For reservations or enquiries:
                                </EnquiriesHeading>

                                <EnquiriesAddress>
                                    <Image
                                        src={map_pin}
                                        width={30}
                                        height={30}
                                        alt="map_pin"
                                    />
                                    1D, 38 Peel Street, Central, Hong Kong
                                </EnquiriesAddress>

                                <EnquiriesEmail>
                                    <Image
                                        src={mail}
                                        width={30}
                                        height={30}
                                        alt="mail"
                                    />
                                    stay@secretretreat.com
                                </EnquiriesEmail>

                            </Enquiries>
                        </FormEnquiriesContainer>

                        <MapContainer>
                            <Image
                                src={map}
                                width={640}
                                height={772}
                                alt="secret_retreat_map"
                            />
                        </MapContainer>


                    </FormEnquiriesAndMapContainer>





                    <ExploreNow />


                </ContentContainer>

            </ComponentContainer>
        )
    );
};

export default Contents;