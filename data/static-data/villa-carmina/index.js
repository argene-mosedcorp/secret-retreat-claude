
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
  name: "Villa Carmina",
  slug: "villa-carmina",
  subtitle: `Your Underground Entertainment Space`,
  description: `This unique subterranean entertainment complex spans over 5000 sq ft and is designed to make any event a memorable one. Descend from the private entrance to discover a fully stocked bar and wine cellar, sports viewing area, professional DJ booth, games are, gym and a two-lane bowling alley. If that’s not enough, you can settle down in the luxurious iMAX theatre and watch the latest releases. The Bunker is an open plan space but with several distinct areas designed to create the perfect atmosphere for your event no matter what it might be.`,
  location: "Wimbledon",
  country: "United Kingdom",
  price_per_night: 1080,
  price_per_week: 7080,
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
        name: "Principal House",
        description: `This, as the name suggests, is the primary residence, containing four bedrooms. The first floor accommodation level comprises two master bedrooms featuring king-sized beds with ensuite bathrooms, walk-in closets and great views out over Todi and a further twin-bed room with ensuite and a shower-bath).

This house has a full kitchen with breakfast table and contains fridge-freezer (integral ice/cold-water machine in fridge), gas-hob, electric multifunction oven, microwave and all cooking and eating utensils needed to prepare full meals. The lounge and dining-room are both beautifully decorated and are great places to entertain, or just relax away from the crowd. There is a separate toilet/washroom off the ground floor hallway as well as an additional bedroom for au pairs / travelling domestic staff and fully equipped laundry for guest use.`,
        image: image_4,
      },
      {
        name: "Tower House",
        description: `The 17 seat iMAX theatre is tucked away at the end of the Bunker. It's plush interior has deep reclined seats with space to lie back in ultimate comfort while watching your favourite film or the latest release. It has state of the art projection system housed in a hidden room behind.`,
        image: image_4,
      },
       {
        name: "Limonaia",
        description: `The 17 seat iMAX theatre is tucked away at the end of the Bunker. It's plush interior has deep reclined seats with space to lie back in ultimate comfort while watching your favourite film or the latest release. It has state of the art projection system housed in a hidden room behind.`,
        image: image_4,
      },
       {
        name: "Casaletto",
        description: `The 17 seat iMAX theatre is tucked away at the end of the Bunker. It's plush interior has deep reclined seats with space to lie back in ultimate comfort while watching your favourite film or the latest release. It has state of the art projection system housed in a hidden room behind.`,
        image: image_4,
      },
       {
        name: "Outdoor Area",
        description: `The 17 seat iMAX theatre is tucked away at the end of the Bunker. It's plush interior has deep reclined seats with space to lie back in ultimate comfort while watching your favourite film or the latest release. It has state of the art projection system housed in a hidden room behind.`,
        image: image_4,
      },
    ],
  },
  about: {
    chips: [
      {
        label: "Capacity:",
        value: "20 to 24 pax",
        image: capacity_icon,
      },
      {
        label: "Pet Friendly:",
        value: "No",
        image: pet_friendly_icon,
      },
    ],
    tabs:{
      label:"Main Features of Principal House",
      tab_items:[
        {
          tab_name:"Bedrooms",
          tab_content:"Bedrooms"
        },
        {
          tab_name:"Kitchen / Dining Area",
          tab_content:"Kitchen / Dining Area"
        },
        {
          tab_name:"Ma Living Area",
          tab_content:" Living Area"
        },
      ]
    },
    sub_section_list: [
      {
        label: "Inclusions",
        list_items: [
          "Concierge Service",
          "Welcome hamper bursting with locally-sourced produce",
          "Wifi",
          "Daily Housekeeping",
          "Breakfast",
          "Daily linen and towel change",
        ],
        dark_background: false,
      },
      {
        label: "Optional Services",
        list_items: [
          "Daily linen and towel change",
          "Private Chef",
          "Catered Options",
          "Babysitting Services",
          "Airport/ train station transfers",
        ],
        dark_background: false,
      },
    ],
  },
  area: {
    image: null,
    subheading: "Todi, Umbria",
    description: `The estate is set in the beautiful Umbrian countryside overlooking the ancient town of Todi. The area is famous for it's natural beauty and fortified hilltop towns dating back centuries. In Todi there is a beautiful cathedral and Palazzo's to explore as well as more modern shops and restaurants to enjoy at your leisure.`,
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
    badges: [{ name: "By Personal Invitation Only", color: "bright_red" }],
  },
};
