"use client";

import React, { useState, useEffect } from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import { color } from "@/app/variables";

import { getPropertyListing } from "@/shared-components/helpers";
// import featuredArtworkApi from "@/api/featured-artworks";

import {
  ComponentContainer,
  FilterFunctionsContainer,
  FilterItem,
  Heading,
  FilterDropdownContainer,
} from "./styles";

const textFieldStyle = {
  // "& input::placeholder": {
  //   fontStyle: "italic",
  //   color: "#B5BEC6", // Change placeholder text color to red
  //   opacity: 0.6, // Ensure the color is fully applied
  // },
  // "& .MuiInput-underline": {
  //   borderBottomColor: "red", // Default border color
  // },
  // "& .MuiInput-underline:before": {
  //   borderBottomColor: "#B5BEC6", // Default border color
  //   opacity: 0.6,
  // },
  // "& .MuiInput-underline:hover:before": {
  //   borderBottomColor: "#5F5F5F", // Border color when hovered
  // },
  // "& .MuiInput-underline:after": {
  //   borderBottomColor: "#5F5F5F", // Border color when focused
  // },
  "& .MuiInputBase-root": {
    height: 50, // Set the height you want
    padding: "10px",
  },
  "& input": {
    fontSize: "16px", // change this to your desired size
    padding: "10px 14px", // Adjust text padding if needed
  },
  "& .MuiAutocomplete-endAdornment svg": {
    color: color.bright_red,
  },
  "& input::placeholder": {
    color: color.dark_gray,
    opacity: 1, // required to make custom color work in some browsers
  },
};

const films = [
  { label: "The Shawshank Redemption", year: 1994 },
  { label: "The Godfather", year: 1972 },
  { label: "The Godfather: Part II", year: 1974 },
  { label: "The Dark Knight", year: 2008 },
  { label: "12 Angry Men", year: 1957 },
  { label: "Schindler's List", year: 1993 },
];

const capacityOptions = [
  { label: "Low to High", value: "asc" },
  { label: "High to Low", value: "desc" },
];

const priceOptions = [
  { label: "Low to High", value: "asc" },
  { label: "High to Low", value: "desc" },
];

// const countryOptions = [
//   {
//     label: "United Kingdom",
//   },
//   {
//     label: "Spain",
//   },
//   {
//     label: "Italy",
//   },
//   {
//     label: "Thailand",
//   },
//   {
//     label: "cambodia",
//   },
//   {
//     label: "Indonesia",
//   },
//   {
//     label: "Japan",
//   },
//   {
//     label: "Hong Kong",
//   },
// ];

const FilterFunction = ({ properties, filterAndSortProperties }) => {
  const [mounted, setMounted] = useState(false);

  const [capacityOrder, setCapacityOrder] = useState(null);
  const [priceOrder, setPriceOrder] = useState(null);
  const [countryFilter, setCountryFilter] = useState(null);

  const countryOptions = [...new Set(getPropertyListing().map((p) => p.country))].sort();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // console.log("countryFilter -- ", countryFilter);
    // console.log("capacityOrder -- ", capacityOrder);
    // console.log("priceOrder -- ", priceOrder);

    filterAndSortProperties(
      properties,
      countryFilter && countryFilter,
      capacityOrder && capacityOrder.value,
      priceOrder && priceOrder.value
    );

  }, [capacityOrder, priceOrder, countryFilter]);

  const displayFilterItems = (
    label,
    options,
    setFilter,
    placeholder,
    gridArea
  ) => {
    return (
      <FilterItem style={{ gridArea: gridArea }}>
        {/* <FilterLabel>{label}</FilterLabel> */}
        {/* <Autocomplete
          disablePortal
          id="combo-box-demo"
          options={options}
          getOptionLabel={(optionLabel) => optionLabel.name}
          onChange={(e, value) => setFilter(value)}
          sx={{ width: "100%" }}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder={placeholder}
              variant="standard"
              sx={textFieldStyle}
            />
          )}
        /> */}
        <Autocomplete
          disablePortal
          options={options}
          onChange={(e, value) => setFilter(value)}
          sx={{
            width: "100%",
            "& .MuiAutocomplete-endAdornment": {
              color: "red", // changes the chevron arrow color
            },
            "& .MuiAutocomplete-listbox": {
              fontSize: "14px", // this controls dropdown font size
            },
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder={placeholder}
              //label="Movie"
              sx={textFieldStyle}
            />
          )}
        />
      </FilterItem>
    );
  };

  return (
    mounted && (
      <>
        <FilterFunctionsContainer>
          <Heading>Find Your Destination</Heading>

          <FilterDropdownContainer>
            {displayFilterItems(
              "Capacity",
              capacityOptions,
              setCapacityOrder,
              "Capacity",
              "capacity"
            )}
            {displayFilterItems(
              "Price",
              priceOptions,
              setPriceOrder,
              "Price",
              "price"
            )}
            {displayFilterItems(
              "Country",
              countryOptions,
              setCountryFilter,
              "Country",
              "country"
            )}
          </FilterDropdownContainer>
        </FilterFunctionsContainer>
      </>
    )
  );
};

export default FilterFunction;
