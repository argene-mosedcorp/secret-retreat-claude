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
  name: "Suiboku",
  slug: "suiboku",
  subtitle: `Suiboku`,
  description: `Looking directly at Mount Yotei through a room-wide floor-to-ceiling window, each sitting area is a symmetrical pairing of a luxurious gas fireplace and a collection of generously proportioned day-beds.

Ceiling heights in all Lofts have been intentionally maximised. False ceilings have been banished and `,
  location: "Hokkaido",
  country: "Japan",
  price_per_night: 1030,
  price_per_week: null,
  capacity_min: 10,
  capacity_max: 12,
  booking_guidelines: [
    {
      field_name: "Check In:: ",
      value: "3:00 PM Onward",
    },
    {
      field_name: "Check Out:: ",
      value: "by 11:00 AM (flexible upon request)",
    },
    {
      field_name: "Security Deposit: ",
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
    label: "Accommodations",
    tabs: [
      {
        name: "Suiboku Loft 1",
        description: `This 3 bedroom 2 bath loft feature a master bedroom with en suite bathroom, a second western-style bedroom, and a tatami room with a shared bathroom.

The apartment offers exceptional views of Mt. Yotei through the floor to ceiling windows, a gas fireplace, and contemporary concrete and steel interior designs. Nara oak floors and a custom Miele kitchen complete the perfect mix of luxury and comfort.

There is a further WC and a laundry/drying room, ideal for your ski gear after a day on the slopes.`,
        image: area_image,
      },
      {
        name: "Suiboku Loft 3",
        description: `This 3 bedroom 2 bath loft feature a master bedroom with en suite bathroom, a second western-style bedroom, and a tatami room with a shared bathroom.

The apartment offers exceptional views of Mt. Yotei through the floor to ceiling windows, a gas fireplace, and contemporary concrete and steel interior designs. Nara oak floors and a custom Miele kitchen complete the perfect mix of luxury and comfort.

There is a further WC and a laundry/drying room, ideal for your ski gear after a day on the slopes.`,
        image: area_image,
      },
    ],
  },
  about: {
    chips: [
      {
        label: "Capacity:",
        value: "6 pax",
        image: capacity_icon,
      },
      {
        label: "Pet Friendly:",
        value: "No",
        image: pet_friendly_icon,
      },
    ],
    tabs: {
      label: "Other Features",
      tab_items: [
        {
          tab_name: "Kitchen",
          tab_content: "Kitchen",
        },
        {
          tab_name: "Living Area",
          tab_content: "Living Area",
        },
      ],
    },
    sub_section_list: [
      {
        label: "Other Inclusions",
        list_items: [
          "Wifi",
          "Crisp Frette Linens And Towels",
          "Apple TV,  Complimentary Netflix and Hulu Subscriptions",
        ],
        dark_background: false,
      },
      {
        label: "Optional Services",
        list_items: [
          "8:00AM to 8:00PM front desk and concierge service",
          "Complimentary driver’s service during front desk hours",
          "Pre-provisioning with groceries and sundries on request",
          "Dedicated 24-hour English and Japanese speaking emergency service",
          "Restaurant recommendation and reservation service",
          "Sumptuous, onsite ski locker and ski valet service",
          "Lift pass and rental equipment assistance",
          "Ski and snowboarding lessons with exclusive Suiboku rates",
        ],
        dark_background: false,
      },
    ],
  },
  area: {
    image: null,
    subheading: "Niseko Village",
    description: `Niseko in Hokkaido was long known as the powder mecca of Japan domestically, and it was only in the 1990s when murmurs began circulating of it being an untapped skiing Shangri-La. Today, it has evolved into a laidback and internationally recognised haven for outdoor enthusiasts, nature lovers, adrenaline junkies, culture vultures and gourmet travellers.`,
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
