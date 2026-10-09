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
  name: "The Beach House",
  slug: "the-beach-house",
  subtitle: `The Beach House`,
  description: `The Beach House is comprised of a main house and a cottage that can host 12-14 across both. `,
  location: "Perranuthnoe",
  country: "United Kingdom",
  price_per_night: null,
  price_per_week: null,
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
        name: "Grounds",
        description: `The Beach House sits in a plot of over two acres including a meadow, surrounded by Cornish hedges on three sides and the Atlantic on the other. A gated private drive leads to the main house and parking for several cars, continuing on to the cottage. The drive is flanked by well-stocked herbaceous borders to create a natural boundary.

The grounds extend to mean high water giving the house very rare sea frontage. In the easternmost corner of the meadow a small terrace, fire pit and BBQ area trap the evening sun and take in the view.  Storage, washing and drying facilities for surfboards, wet suits and other outdoor gear is provided on site. There is also a gym and games room at the front of the`,
        image: image_4,
      },
      {
        name: "First Floor",
        description: ``,
        image: "",
      },
      {
        name: "Ground Floor",
        description: `The Beach House sits in a plot of over two acres including a meadow, surrounded by Cornish hedges on three sides and the Atlantic on the other. A gated private drive leads to the main house and parking for several cars, continuing on to the cottage. The drive is flanked by well-stocked herbaceous borders to create a natural boundary.

The grounds extend to mean high water giving the house very rare sea frontage. In the easternmost corner of the meadow a small terrace, fire pit and BBQ area trap the evening sun and take in the view.  Storage, washing and drying facilities for surfboards, wet suits and other outdoor gear is provided on site. There is also a gym and games room at the front of the`,
        image: image_map_detail,
      },
      {
        name: "The Cottage",
        description: ``,
        image: image_map_detail,
      },
      {
        name: "Children's Loft Room",
        description: `The Beach House sits in a plot of over two acres including a meadow, surrounded by Cornish hedges on three sides and the Atlantic on the other. A gated private drive leads to the main house and parking for several cars, continuing on to the cottage. The drive is flanked by well-stocked herbaceous borders to create a natural boundary.

The grounds extend to mean high water giving the house very rare sea frontage. In the easternmost corner of the meadow a small terrace, fire pit and BBQ area trap the evening sun and take in the view.  Storage, washing and drying facilities for surfboards, wet suits and other outdoor gear is provided on site. There is also a gym and games room at the front of the`,
        image: image_map_detail,
      },
    ],
  },
  about: {
    chips: [
      {
        label: "Capacity:",
        value: "12 pax (Main House), 4 pax (Cottage)",
        image: capacity_icon,
      },
      {
        label: "Pet Friendly:",
        value: "Yes (up to 1 animal only)",
        image: pet_friendly_icon,
      },
      {
        label: "Parking Space:",
        value: "Free Parking on Premises",
        image: parking_space_icon,
      },
      {
        label: "Accessibility:",
        value: "Private Vehicle",
        image: accessibility_icon,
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
        label: "Inclusions",
        list_items: [
          "Wifi",
          "Kitchen and dining utensils",
          "Towels",
          "Bed sheets, pillows, blankets",
          "Bath Essentials",
        ],
        dark_background: false,
      },
    ],
  },
  area: {
    image: area_image,
    subheading: "Perranuthnoe and Surrounding Area",
    description: `The Beach House is set in a cliff-top position with unbroken pan size oramic views from The Lizard in the East across Mounts Bay almost to Land’s End in the West. Depending on the time of year of your visit you might enjoy mill pond calm during long Summer days, or perhaps the awe inspiring storms of Winter with 40’ high Atlantic rollers breaking at the bottom of the garden!

The house is wonderfully secluded being flanked to the east and west by farmland, without any impingement on the outlook. The Beach House is located on the outskirts of Perranuthnoe, an ancient and picturesque village with a church and classic granite cottages beside a wonderful beach on the east side of Mount’s Bay. A 12th Century Inn (now a highly decorated Gastro-Pub) provides a focal point for the local community and there are two cafés.

Perranuthnoe is a short drive from the A30, allowing swift and convenient road access. It is just a 5 minute drive to Penzance where the London Paddington Mainline trains terminate. Falmouth, Truro and St Ives are all within a 30 min drive.

The stretch of coast around Perranuthnoe is legendary and takes in some
of the county’s best beaches, some well known, like including Praa Sands or Loe Bar, but also more hidden gems like Rinsey where you really can have the beach to yourself even in the height of Summer. There are countless traditional fishing villages close by like Mousehole and Lamorna, or a quick trip to The Lizard and you can enjoy Cadgwith, Coverack and Kynance or take a walk into literary history at Frenchman’s Creek.  St Michael’s Mount sitting just offshore along a tidal causeway is a must.

The coastline is made up of wide beaches and dramatic granite cliffs, and it is no coincidence that so many of Cornwall’s finest artists have based themselves around generally its westernmost peninsula. Penzance and Newlyn is host to several well-regarded restaurants and art galleries, whilst the Filmhouse has proved a huge success with the local community and beyond. Just a short drive beyond Newlyn is the world famous Minack Theatre.  A few miles in the opposite direction, Porthleven has emerged as a culinary hotspot, with several highly-regarded local restaurants taking advantage of the outstanding local produce and drawing in food-lovers from far and wide.`,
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
      { name: "From £1,000 per night", color: "dark_gray" },
      { name: "12-16 pax", color: "dark_gray" },
    ],
  },
};
