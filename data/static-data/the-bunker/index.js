//
import image_1 from "./images/image_1.png";
import image_2 from "./images/image_2.png";
import image_3 from "./images/image_3.png";
import area_image from "./images/area_image.png";
//Shared Images ------------------------------
import capacity_icon from "../images/capacity_icon.png";
import pet_friendly_icon from "../images/pet_friendly_icon.png";
import parking_space_icon from "../images/parking_space_icon.png";
import accessibility_icon from "../images/accessibility_icon.png";
import lodging_icon from "../images/lodging_icon.png";
import image_map_detail from "../images/image_map_detail.png";

import { accomodationCategories } from "@/data/static-data/accomodation-categories";

export const data = {
  name: "The Bunker",
  slug: "the-bunker",
  subtitle: `Your Underground Entertainment Space`,
  description: `This unique subterranean entertainment complex spans over 5000 sq ft and is designed to make any event a memorable one. Descend from the private entrance to discover a fully stocked bar and wine cellar, sports viewing area, professional DJ booth, games are, gym and a two-lane bowling alley. If that’s not enough, you can settle down in the luxurious iMAX theatre and watch the latest releases. The Bunker is an open plan space but with several distinct areas designed to create the perfect atmosphere for your event no matter what it might be.`,
  location: "Wimbledon",
  country: "United Kingdom",
  price_per_night: 1050,
  price_per_week: 7050,
  capacity_min: 10,
  capacity_max: 12,
  booking_guidelines: [
    {
      field_name: "Available from: ",
      value: "12:00 PM to 3:00 AM",
    },
    {
      field_name: "Security Deposit: ",
      value: "None",
    },
  ],
  enquire_button: true,
  book_button: true,
  images: [{ image: image_1 }, { image: image_2 }, { image: image_3 }],
  layout: [
    {
      name: "Main Bunker Floor",
      description: "Main Bunker Floor",
    },
  ],
  about: [
    {
      name: "Main Bunker Floor",
      description: "Main Bunker Floor",
    },
  ],
  area: [
    {
      description: "Main Bunker Floor",
    },
  ],
  layout_accomodations: {
    label: "Layout",
    tabs: [
      {
        name: "Main Bunker Floor",
        description: `This unique subterranean entertainment complex spans over 5000 sq ft and is designed to make any event a memorable one. Descend from the private entrance to discover a fully stocked bar and wine cellar, sports viewing area, professional DJ booth, games area, gym and a two-lane bowling alley. If that’s not enough, you can settle down in the luxurious iMAX theatre and watch the latest releases. <br/><br/>

        As you come down internal staircase the first thing you will see is the temperature-controlled wine cellar. This glassed off area in full of fine vintage wine and a vast collection of different gins. This not only provides a spectacular visual but obviously an opportunity to try some rare vintages and eclectic gins. <br/><br/>

        Fronting this cellar is a well-stocked bar with sink, fridges dishwasher etc all of which mean it operates as a fully functional bar. <br/><br/>

        Just in front of this area is a large table that has dual usage; as a conferencing area with full VC setup and screens on the wall or as a large dining table which comfortably seats up to 10. <br/><br/>

        The multi-screen viewing area, pool table and foosball table is like being in your favourite sports bar and the two lane bowling alley is great for a bit of friendly competition and the large sofa area behind the lanes to sit and watch your friends go in the gutter or bowl a strike! <br/><br/>

        There is a professional DJ booth raised in the centre of the open plan area with state-of-the art equipment to pump out the best sound for your event. To the left of the DJ are sofas and a dance platform with a nightclub lighting setup for when the party is in full flow.<br/><br/>

        Tucked away behind a separating curtain is a multi-functional gym with extensive cardio and weight training equipment. There is also a boxing area with pro box master tower.`,
        image: image_map_detail,
      },
      {
        name: "IMAX Theatre",
        description: `The 17 seat iMAX theatre is tucked away at the end of the Bunker. It's plush interior has deep reclined seats with space to lie back in ultimate comfort while watching your favourite film or the latest release. It has state of the art projection system housed in a hidden room behind.`,
        image: image_map_detail,
      },
    ],
  },
  about: {
    chips: [
      {
        label: "Capacity:",
        value: "50 pax",
        image: capacity_icon,
      },
      {
        label: "Pet Friendly:",
        value: "No",
        image: pet_friendly_icon,
      },
      {
        label: "Parking Space:",
        value: "Available",
        image: parking_space_icon,
      },
      {
        label: "Accessibility:",
        value: "By bus (Wimbledon Station), private vehicles",
        image: accessibility_icon,
      },
      {
        label: "Lodging:",
        value: "Not Available",
        image: lodging_icon,
      },
    ],
    tabs: {
      label: "Main Features",
      tab_items: [
        {
          tab_name: "Main House Bedrooms",
          tab_content: "Main House Bedrooms",
        },
        {
          tab_name: "Main House Kitchen / Dining Area",
          tab_content: "Main House Kitchen / Dining Area",
        },
        {
          tab_name: "Main House Living Room Area",
          tab_content: "Main House Living Room Area",
        },
        {
          tab_name: "Cottage Bedrooms",
          tab_content: "Cottage Bedrooms",
        },
        {
          tab_name: "Cottage Kitchen/ Dining/Living Area",
          tab_content: "Cottage Kitchen/ Dining/Living Area",
        },
        {
          tab_name: "Outdoor Area",
          tab_content: "Outdoor Area",
        },
      ],
    },
    sub_section_list: [
      {
        label: "Amenities",
        list_items: [
          "Two-lane bowling alley",
          "Gym (with cardio, weight and boxing equipment)",
          "17-seater IMAX Theatre",
          "DJ Booth",
          "10-seater conference/dining area",
          "Fully functional Bar area (with fridge, dishwasher glasses, etc)",
          "Wine Cellar",
          "Pool Tables",
          "Lounge Area",
          "Toilet and Shower Areas",
        ],
        dark_background: true,
      },
      {
        label: "Inclusions",
        list_items: [
          "Wifi",
          "Sound System",
          "Video Conferences Setup and Screens",
          "Projectors",
          "Split-screen TV",
        ],
        dark_background: false,
      },
      {
        label: "Optional Services",
        list_items: ["Catering Options", "Drinks & Entertainment"],
        dark_background: false,
      },
    ],
  },
  area: {
    image: area_image,
    subheading: "Place Holder Sub Heading",
    description: `The Bunker is situated in a quiet area of Wimbledon just a stones throw from the All England Club. <br/><br/> With it's proximity to central London it is easily accessible by many means of transport. Just a short ride from the Wimbledon station, and with plenty of onsite parking getting to and from the venue couldn't be simpler.`,
  },
  map: (
    <iframe
      width="100%"
      height="100%"
      id="gmap_canvas"
      src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2487.1995539922195!2d-0.21851!3d51.436129!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761b9259e5f631%3A0xad32f8300cb0cad6!2sOakfield%20Rd%2C%20London%2C%20UK!5e0!3m2!1sen!2sph!4v1741065948271!5m2!1sen!2sph"
      frameBorder="0"
      marginHeight="0"
      marginWidth="0"
    />
  ),
  for_invite_only: false,
  accomodation_section: {
    category: accomodationCategories[0].id,
    badges: [
      { name: "From £10,000 per night", color: "dark_gray" },
      { name: "50 pax", color: "dark_gray" },
    ],
  },
};
