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
  name: "Cheung Chau House 1967",
  slug: "cheung-chau-house-1967",
  subtitle: `Your Quiet Colonial-Style Home in Hong Kong`,
  description: `The beautiful colonial style house is nestled in a secluded spot above the south facing cliffs and was designed with families in mind, sleeping 8 people comfortably. A brisk 20minute hike from the ferry pier, either via the beach or through the back streets of the main village, brings you up to the secluded spot overlooking the sea where the house is located.`,
  location: "Cheung Chau",
  country: "Hong Kong",
  price_per_night: 1010,
  price_per_week: 7010,
  capacity_min: 10,
  capacity_max: null,
  booking_guidelines: [
    {
      field_name: "Check In: ",
      value: "3:00PM Onward",
    },
    {
      field_name: "Check Out: ",
      value: "by 11:00 AM (flexible upon request)",
    },
    {
      field_name: "Refundable Security Deposit: ",
      value: "",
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
        name: "Ground Floor",
        description: `Inside the property is a large open plan kitchen/dining area, separated by a central reception hall from aspacious and comfortable living room. The kitchen/dining areas have all modern amenities with hob, oven, microwaveand a fridge freezer. There is a beautiful bar that sits four people whilst the large round dining table can accommodate eight people comfortably.

The living room has a large comfortable L-shaped sofa and additional armchairs. The wall-mounted smart TV sits about an open fireplace. The lounge opens onto a games room with another TV, games console and numerous board games for all the family.`,
        image: image_4,
      },
      {
        name: "First Floor",
        description: `The 17 seat iMAX theatre is tucked away at the end of the Bunker. It's plush interior has deep reclined seats with space to lie back in ultimate comfort while watching your favourite film or the latest release. It has state of the art projection system housed in a hidden room behind.`,
        image: image_map_detail,
      },
      {
        name: "Ourdoor Areas",
        description: `The 17 seat iMAX theatre is tucked away at the end of the Bunker. It's plush interior has deep reclined seats with space to lie back in ultimate comfort while watching your favourite film or the latest release. It has state of the art projection system housed in a hidden room behind.`,
        image: image_map_detail,
      },
    ],
  },
  about: {
    chips: [
      {
        label: "Capacity:",
        value: "8 pax",
        image: capacity_icon,
      },
      {
        label: "Pet Friendly:",
        value: "No",
        image: pet_friendly_icon,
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
          tab_name: "Kitchen/Dining Area",
          tab_content: "Kitchen/Dining Area",
        },
        {
          tab_name: "Living/Lounge Room Area",
          tab_content: "Living/Lounge Room Area",
        },
        {
          tab_name: "Game Room",
          tab_content: "Game Room",
        },
        {
          tab_name: "Rooftop/Deck Lounge Area",
          tab_content: "Rooftop/Deck Lounge Area",
        },
      ],
    },
    sub_section_list: null,
  },
  area: {
    image: null,
    subheading: "Cheng Chau",
    description: `Situated 10km from Hong Kong, Cheung Chau island is just a short but stunning ferry rideaway from the hustle and bustle of the city. The main port is a hive of activity with all kinds of vessels from trawlers to sampans floating back and forth across the picturesque  harbour. The promenade is lined with fantastic seafood restaurants, bars, cafes and stalls it is always busy with locals and tourists walking or cycling past.`,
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
    category: accomodationCategories[1].id,
    badges: [{ name: "By Personal Invitation Only", color: "bright_red" }],
  },
};
