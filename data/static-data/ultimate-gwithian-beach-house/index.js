//
import image_1 from "./images/image_1.png";
import image_2 from "./images/image_2.png";
import image_3 from "./images/image_3.png";
import image_4 from "./images/image_4.png";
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
  name: "Ultimate Gwithian Beach House",
  slug: "ultimate-gwithian-beach-house",
  subtitle: `The Ultimate Beach House `,
  description: `There are many choices for a holiday at Gwithian, but The Beach House is an unrivalled holiday home in which to enjoy arguably Britain’s finest beach. No expense has been spared in creating an experience for you that will live a lifetime in the memory, or at least until you come back! The location is without peer and offers the ultimate beach and surfing experience. `,
  location: "Gwithian",
  country: "United Kingdom",
  price_per_night: 1070,
  price_per_week: 7070,
  capacity_min: 10,
  capacity_max: 12,
  booking_guidelines: [
    {
      field_name: "Check In: ",
      value: "3:00PM Onward",
    },
    {
      field_name: "Check In: ",
      value: "by 11:00 AM (flexible upon request)",
    },
    {
      field_name: "Refundable Security Deposit: ",
      value: "£1000",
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
        name: "Outside Space",
        description: `The Beach House is enviably located in the midst of the Gwithian Towans (Towans is an old Cornish word for dunes!) and has completely unbroken views of St Ives Bay. There is a generously sized terrace accessed through the sliding doors in the living room with plenty of room for outside dining, enjoying a cold one, soaking up the sun or perhaps just watching it set over St Ives.  

The house also has a very large secure storage area for Paddle Boards, Surf Boards and all other beach paraphernalia as well as a very well located outside shower to hose off those sandy feet or children returning from the beach!`,
        image: image_4,
      },
      {
        name: "Ground Floor",
        description: ``,
        image: "",
      },
      {
        name: "Lower Ground Floor",
        description: `The Beach House sits in a plot of over two acres including a meadow, surrounded by Cornish hedges on three sides and the Atlantic on the other. A gated private drive leads to the main house and parking for several cars, continuing on to the cottage. The drive is flanked by well-stocked herbaceous borders to create a natural boundary.

The grounds extend to mean high water giving the house very rare sea frontage. In the easternmost corner of the meadow a small terrace, fire pit and BBQ area trap the evening sun and take in the view.  Storage, washing and drying facilities for surfboards, wet suits and other outdoor gear is provided on site. There is also a gym and games room at the front of the`,
        image: image_map_detail,
      },
      {
        name: "Upstairs",
        description: ``,
        image: image_map_detail,
      },
    ],
  },
  about: {
    chips: [
      {
        label: "Capacity:",
        value: "10-16 pax",
        image: capacity_icon,
      },
      {
        label: "Pet Friendly:",
        value: "No",
        image: pet_friendly_icon,
      },
      {
        label: "Parking Space:",
        value: "4 (free)",
        image: parking_space_icon,
      },
    ],
    tabs: {
      label: "Main Features",
      tab_items: [
        {
          tab_name: "Bedrooms",
          tab_content: "Bedrooms",
        },
        {
          tab_name: "Kitchen/ Dining Area ",
          tab_content: "Kitchen/ Dining Area",
        },
        {
          tab_name: "Living Room Area",
          tab_content: "Living Room Area",
        },
        {
          tab_name: "Outdoor Area",
          tab_content: "Outdoor Area",
        },
        {
          tab_name: "Other Amenities ",
          tab_content: "Other Amenities",
        },
      ],
    },
    sub_section_list: [
      {
        label: "Inclusions",
        list_items: [
          "Wifi",
          "TV ( with Sky TV access)",
          "Sonos bluetooth sound system",
          "Books and reading materials",
          "Bath Essentials",
          "Beach Essentials (Paddle Boards, Surf Boards, etc.)",
          "Washers, dryer, drying rack, iron, laundry baskets",
          "Bed Sheets, Blankets, Pillows",
          "Airconditioning",
        ],
        dark_background: false,
      },
    ],
  },
  area: null,
  map: null,
  for_invite_only: false,
  accomodation_section: {
    category: accomodationCategories[0].id,
    badges: [
      { name: "From £1,000 per night", color: "dark_gray" },
      { name: "10-16 pax", color: "dark_gray" },
    ],
  },
};
