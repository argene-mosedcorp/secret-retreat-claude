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
  name: "The Samata",
  slug: "the-samata",
  subtitle: `The Samata Sanur`,
  description: `The Samata provides a place where you can improve your lifestyle balance by engaging in fitness, sports, healthy dining and complete relaxation.

The small number of Suites and Villas means you experience highly personalised service from our warm and welcoming staff Family who will pamper you from the moment you arrive.`,
  location: "Sanur, Bali",
  country: "Indonesia",
  price_per_night: 1060,
  price_per_week: 7060,
  capacity_min: 10,
  capacity_max: 12,
  booking_guidelines: null,
  enquire_button: true,
  book_button: false,
  images: [{ image: image_1 }, { image: image_2 }, { image: image_3 }],
  layout: [
    {
      name: "Ocean View Suite",
      description: "Ocean View Suite",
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
        name: "Ocean View Suite",
        description: `Guests who check into one of our 3 romantic 1-bedroom Ocean View Suites invariably rush straight to the balcony and marvel at the romantic and uniquely Balinese view. From there you look down over the lush emerald gardens of the resort, our stunning pools, and then the glistening rice fields that stretch away to the deep blue of the Indian Ocean in the distance. The luxurious Suite also includes king-size bed, and a modernist/minimalist bathroom with an aquamarine-tiled shower and bathtub for 2, and dual wash basins.`,
        image: area_image,
      },
      {
        name: "Spa Suite",
        description: `Guests who check into one of our 3 romantic 1-bedroom Ocean View Suites invariably rush straight to the balcony and marvel at the romantic and uniquely Balinese view. From there you look down over the lush emerald gardens of the resort, our stunning pools, and then the glistening rice fields that stretch away to the deep blue of the Indian Ocean in the distance. The luxurious Suite also includes king-size bed, and a modernist/minimalist bathroom with an aquamarine-tiled shower and bathtub for 2, and dual wash basins.`,
        image: area_image,
      },
      {
        name: "One Bedroom Villa",
        description: `Guests who check into one of our 3 romantic 1-bedroom Ocean View Suites invariably rush straight to the balcony and marvel at the romantic and uniquely Balinese view. From there you look down over the lush emerald gardens of the resort, our stunning pools, and then the glistening rice fields that stretch away to the deep blue of the Indian Ocean in the distance. The luxurious Suite also includes king-size bed, and a modernist/minimalist bathroom with an aquamarine-tiled shower and bathtub for 2, and dual wash basins.`,
        image: area_image,
      },
      {
        name: "Two Bedroom Villa",
        description: `Guests who check into one of our 3 romantic 1-bedroom Ocean View Suites invariably rush straight to the balcony and marvel at the romantic and uniquely Balinese view. From there you look down over the lush emerald gardens of the resort, our stunning pools, and then the glistening rice fields that stretch away to the deep blue of the Indian Ocean in the distance. The luxurious Suite also includes king-size bed, and a modernist/minimalist bathroom with an aquamarine-tiled shower and bathtub for 2, and dual wash basins.`,
        image: area_image,
      },
      {
        name: "The Samata Residence",
        description: `Guests who check into one of our 3 romantic 1-bedroom Ocean View Suites invariably rush straight to the balcony and marvel at the romantic and uniquely Balinese view. From there you look down over the lush emerald gardens of the resort, our stunning pools, and then the glistening rice fields that stretch away to the deep blue of the Indian Ocean in the distance. The luxurious Suite also includes king-size bed, and a modernist/minimalist bathroom with an aquamarine-tiled shower and bathtub for 2, and dual wash basins.`,
        image: area_image,
      },
    ],
  },
  about: {
    chips: [
      {
        label: "Capacity:",
        value: "2 pax",
        image: capacity_icon,
      },
      {
        label: "Pet Friendly:",
        value: "No",
        image: pet_friendly_icon,
      },
      {
        label: "Accessibility:",
        value:
          "by plane to Sanur, Indonesia. Then 35-minute drive from the Airport",
        image: accessibility_icon,
      },
    ],
    tabs: null,
    sub_section_list: [
      {
        label: "Main Features of Ocean View Suite",
        list_items: [
          "Ocean View Suite (75 sqm)",
          "One- Bedroom Suite (for two)",
          "Ensuite bathrooms",
        ],
        dark_background: true,
      },
      {
        label: "Amenities",
        list_items: [
          "Gym (with equipment, Boxing ring, optional personal trainers)",
          "Restaurant",
          "Spa Wellness Center",
          "Tennis Court",
          "Boot Camp",
        ],
        dark_background: false,
      },
      {
        label: "Inclusions",
        list_items: [
          "Wi-Fi Access",
          "Air Conditioning",
          "Flat Screen Television",
          "Safe Deposit Box",
          "Hair Dryer",
          "Telephone",
          "Linen and Towels ",
          "Bathrobes",
          "Tea and Coffee Facilities",
          "Complimentary food basket",
        ],
        dark_background: false,
      },
    ],
  },
  area: {
    image: null,
    subheading: "The Samata Sanur",
    description: `The Samata is a 30-minute ride from Kuta and Ubud. Ngurah Rai Airport is a 35-minute drive from the resort. The resort is nearby the Keramas Beach, Matahari Terbit Beach and Sindhu Beach which are Sanur’s most popular beaches.`,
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
