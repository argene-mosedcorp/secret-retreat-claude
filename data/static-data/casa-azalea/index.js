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
  name: "Casa Azalea",
  slug: "casa-azalea",
  subtitle: `Your Classic Italian Country-Side Getaway`,
  description: `Set in 7 hectares of exquisite Umbrian countryside, Villa Carmina is offered with an extensive list of facilities including commercial grade fitness center, sauna, steam room, small dance studio, 25m outdoor swimming pool, two jacuzzis, indoor and outdoor kitchens, extensive wine cellar, games room, outdoor movie theatre and amphitheatre, tennis court, formal gardens, children’s playground, trampoline, adult adventure assault course, ornamental lakes, olive groves and manicured lawns.   Villa Carmina is ideally located less than two hours from Rome and Florence and a mere 45-minute drive from Perugia airport.`,
  location: "Todi",
  country: "Italy",
  price_per_night: 1000,
  price_per_week: 7000,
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
  // layout: [
  //   {
  //     name: "Main Bunker Floor",
  //     description: "Main Bunker Floor",
  //   },
  // ],
  // about: [
  //   {
  //     name: "Main Bunker Floor",
  //     description: "Main Bunker Floor",
  //   },
  // ],
  // area: [
  //   {
  //     description: "Main Bunker Floor",
  //   },
  // ],
  layout_accomodations: {
    label: "Layout",
    tabs: [
      {
        name: "The Villa",
        description: `The main villa has a large designer kitchen and walk-in pantry, which is fully equipped with all the necessary crockery and kitchenware one would need during a stay. The dining-room has an abundance of natural light, with charming views into the garden and connects directly with the outdoor dining terrace. The spacious living-room, complete with fireplace and large TV, has been designed for absolute comfort and style. The property offers five comfortable, spacious double-bedrooms, each with an en-suite bathroom and one single bed maids room. In addition, there is the fabulous ‘Bunk Room’, a one-of-a-kind experience which features 6 queen sized bunk-beds. The Bunk Room is a `,
        image: image_4,
      },
      {
        name: "Outside Areas",
        description: `Outside Areas`,
        image: image_4,
      },
    ],
  },
  about: {
    chips: [
      {
        label: "Capacity:",
        value: "16 to 20 pax",
        image: capacity_icon,
      },
      {
        label: "Pet Friendly:",
        value: "Yes",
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
          tab_name: "Kitchen/ Dining Area",
          tab_content: "Kitchen/ Dining Area",
        },
        {
          tab_name: "Entertainment Room",
          tab_content: "Entertainment Room",
        },
        {
          tab_name: "Cinema Room",
          tab_content: "Cinema Room",
        },
        {
          tab_name: "Outdoor Area",
          tab_content: "Outdoor Area",
        },
      ],
    },
    sub_section_list: [
      {
        label: "Inclusions",
        list_items: [
          "Beddings",
          "Wifi",
          "Concierge service",
          "Bath Essentials",
          "Security Camera on property",
          "Washer/ Dryer",
          "Clothes racks",
          "24/7 Security Cameras on Property",
          "Airconditioning",
          "Beach Essentials",
          "Games Room",
        ],
        dark_background: false,
      },
      {
        label: "Optional Services",
        list_items: [
          "Daily Housekeeping (except Sundays)",
          "Daily linen/towel change",
          "Private Chef",
          "Catered Options",
          "Babysitting Services",
          "Airport/ Train station Transfers",
        ],
        dark_background: false,
      },
    ],
  },
  area: {
    image: area_image,
    subheading: "Sotogrande",
    description: `Sotogrande is located in San Roque, Cadiz, and is considered the most exclusive private resort of Europe. It is famous for its residential area (the most exclusive in Spain), its golf courses, polo, and marina. It is one of the most upscale tourist destinations in Spain.

It all started in 1962 when Filipino Fredy Melian received a free ticket to Spain from Swissair for being a frequent flier on the airline. Melian was employed by the `,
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
      { name: "From £1,100 per night", color: "dark_gray" },
      { name: "16-20 pax", color: "dark_gray" },
    ],
  },
};
