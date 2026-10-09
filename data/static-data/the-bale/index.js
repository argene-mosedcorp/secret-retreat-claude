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
  name: "The Balé",
  slug: "the-bale",
  subtitle: `The Balé Phnom Penh`,
  description: `The resort stands on the banks of the majestic Mekong River, with breathtaking views across the dazzling waters. You arrive in great style, sweeping down a dramatic corridor, past a serene Buddha and along a pink palimanan sandstone walkway across a black-bottomed infinity pond. `,
  location: "Phnom Penh",
  country: "Cambodia",
  price_per_night: null,
  price_per_week: 7030,
    capacity_min: 10,
  capacity_max: 12,
  booking_guidelines: [
    {
      field_name: "Check In: ",
      value: "3:00 PM Onward",
    },
    {
      field_name: "Check Out: ",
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
        name: "Courtyard Suite",
        description: `Our 1-bedroom Courtyard Suites offer 100sqm of serenity. Each has a large living/sleeping area with a generous sofa/daybed and coffeetable, plus a kingsize bed ‘floating’ on a wooden plinth. Minimalist dark-wood furnishings merge with local Cambodian artefacts and fabrics to give both a sense of elegance and place, while poetic photographs by renowned photographer Minoru Masujima adorn the walls, reflecting eloquent Cambodian scenes. The spacious bathroom has dual sinks, walk-in rainforest shower and romantic bathtub, while the private outside courtyard has a daybed and fragrant frangipani – an ideal spot for alfresco dining or quiet meditation.`,
        image: area_image,
      },
      {
        name: "Outside Areas",
        description: `The 17 seat iMAX theatre is tucked away at the end of the Bunker. It's plush interior has deep reclined seats with space to lie back in ultimate comfort while watching your favourite film or the latest release. It has state of the art projection system housed in a hidden room behind.`,
        image: area_image,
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
    ],
    tabs: {
      label: "Main Features",
      tab_items: [
        {
          tab_name: "Courtyard Suite (100sqm)",
          tab_content: "Courtyard Suite (100sqm)",
        },
        {
          tab_name: "Riverfront Suite (110sqm)",
          tab_content: "Riverfront Suite (110sqm)",
        },
      ],
    },
    sub_section_list: [
      {
        label: "Amenities",
        list_items: [
          "Wifi",
          "Flatscreen TV",
          "Hairdryer",
          "Linen, Towels, Bathrobes",
          "Air-conditioning",
          "Safety Deposit Box",
          "Telephone",
          "Gym",
          "30-meter Swimming Pool (Overlooking Mekong River",
          "Theato Restaurant",
        ],
        dark_background: false,
      },
      {
        label: "Optional Services",
        list_items: [
          "Khmer Cooking Class (The resort’s unique and popular Cooking Class is your chance to be chef for the day.)",
          "Private Dining",
          "Weddings",
        ],
        dark_background: false,
      },
    ],
  },
  area: {
    image: null,
    subheading: "Phnom Penh",
    description: `The Balé Phnom Penh is a perfect example of the union between the stunning local Mekong Delta landscape and the PassionForLife philosophy of the resort’s parent company, Lifestyle Retreats. PassionForLife is a unique concept developed and perfected over the years, and practiced at all Lifestyle Retreats properties. The result is a hotel harmony created by designing an exquisite resort that is run with skill and dedication by its own staff ‘Family’, and that blends with and supports the local environment and people.`,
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
