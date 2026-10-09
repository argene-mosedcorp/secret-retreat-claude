//
import image_1 from "./images/image_1.png";
import image_2 from "./images/image_2.png";
import image_3 from "./images/image_3.png";
import area_image from "./images/area_image.png";
import image_map_detail from "./images/image_map_detail.png";
//Shared Images ------------------------------
import capacity_icon from "../images/capacity_icon.png";
import pet_friendly_icon from "../images/pet_friendly_icon.png";
import parking_space_icon from "../images/parking_space_icon.png";
import accessibility_icon from "../images/accessibility_icon.png";
import lodging_icon from "../images/lodging_icon.png";

import { accomodationCategories } from "@/data/static-data/accomodation-categories";

export const data = {
  name: "Samujana",
  slug: "samujana",
  subtitle: `Samujana Villas`,
  description: `Samujana prides itself on providing an unparalleled luxury experience with our motto being, “Your Place. Your Time.”  Each Villa comes automatically with its private Villa Manager and villa maid, state-of-the art leisure facilities and the latest in audio and media amenities, your private villa is your HOME away from home and if you really fancy having your own private chefs, you need just to ask and will take care of the rest.`,
  location: "Koh Samui",
  country: "Thailand",
  price_per_night: 1020,
  price_per_week: 7020,
  capacity_min: 10,
  capacity_max: 12,
  booking_guidelines: null,
  enquire_button: true,
  book_button: false,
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
        name: "Samujana Villa 12",
        description: `Designed for relaxing, training and entertaining, the spectacular Villa 12 offers an extensive array of facilities and spaces. In addition to seven oversized, en-suite bedrooms (five with private Jacuzzis), the villa also features a spa room, yoga spaces and children’s pool. Soak up the sun on the large rooftop sun deck; swim in the 25m infinity edge pool or stroll through the landscaped gardens. The large private cinema (which comfortably seats twenty people and then some) and indoor games room features a bar, table tennis, pool table, and video games. What really sets Villa 12 apart is the huge, commercial grade private gym showcasing a full range of Life Fitness and Hammerstrength equipment, free weights, a matted area for boxing and mixed martial arts (MMA) training as well as all necessary boxing and training accessories. Outdoor equipment includes a full size boxing ring, basketball court and open-air trampoline.`,
        image: area_image,
      },
      {
        name: "Samujana Villa 16",
        description: `TDesigned for relaxing, training and entertaining, the spectacular Villa 12 offers an extensive array of facilities and spaces. In addition to seven oversized, en-suite bedrooms (five with private Jacuzzis), the villa also features a spa room, yoga spaces and children’s pool. Soak up the sun on the large rooftop sun deck; swim in the 25m infinity edge pool or stroll through the landscaped gardens. The large private cinema (which comfortably seats twenty people and then some) and indoor games room features a bar, table tennis, pool table, and video games. What really sets Villa 12 apart is the huge, commercial grade private gym showcasing a full range of Life Fitness and Hammerstrength equipment, free weights, a matted area for boxing and mixed martial arts (MMA) training as well as all necessary boxing and training accessories. Outdoor equipment includes a full size boxing ring, basketball court and open-air trampoline.`,
        image: area_image,
      },
      {
        name: "Samujana Villa 19",
        description: `TDesigned for relaxing, training and entertaining, the spectacular Villa 12 offers an extensive array of facilities and spaces. In addition to seven oversized, en-suite bedrooms (five with private Jacuzzis), the villa also features a spa room, yoga spaces and children’s pool. Soak up the sun on the large rooftop sun deck; swim in the 25m infinity edge pool or stroll through the landscaped gardens. The large private cinema (which comfortably seats twenty people and then some) and indoor games room features a bar, table tennis, pool table, and video games. What really sets Villa 12 apart is the huge, commercial grade private gym showcasing a full range of Life Fitness and Hammerstrength equipment, free weights, a matted area for boxing and mixed martial arts (MMA) training as well as all necessary boxing and training accessories. Outdoor equipment includes a full size boxing ring, basketball court and open-air trampoline.`,
        image: area_image,
      },
    ],
  },
  about: {
    chips: [
      {
        label: "Capacity:",
        value: "14 pax",
        image: capacity_icon,
      },
      {
        label: "Pet Friendly:",
        value: "No",
        image: pet_friendly_icon,
      },
    ],
    tabs: {
      label: "Main Features of Samujana Villa 12",
      tab_items: [
        {
          tab_name: "Bedrooms",
          tab_content: "Bedrooms",
        },
        {
          tab_name: "Roof Deck Amenities",
          tab_content: "Roof Deck Amenities",
        },
        {
          tab_name: "Main Level Amenities",
          tab_content: "Main Level Amenities",
        },
        {
          tab_name: "Lower Level Amenities",
          tab_content: "Lower Level Amenities",
        },
      ],
    },
    sub_section_list: [
      {
        label: "Other Inclusions and optional Services",
        list_items: [
          "Wi-Fi Access",
          "24/7 Concierge",
          "Complementary Airport Transportation",
          "Scheduled Shuttle Service",
          "Private Cheff or in-Villa Dining",
          "Spa Sessions",
          "Cooking Classes",
          "Babysitting Services",
          "Activities for Children",
          "On-the-water boating activities",
          "Yoga, Muay Thai and Fitness classes",
        ],
        dark_background: false,
      },
    ],
  },
  area: {
    image: null,
    subheading: null,
    description: `Samujana is located a short 10 minutes from the airport in the Choeng Mon area of Koh Samui. There’s a plethora of attractions and activities to enjoy in Koh Samui, and its surrounding islands. Indulge in a fantastic mix of cultural immersion and adventures in the jungle or at sea.

BY AIR: Koh Samui is easily accessed by direct daily flights from Bangkok, Phuket, Singapore, Hong Kong and Kuala Lumpur and almost all Samujana guests arrive by plane. Most flights are operated by Bangkok Airways who codeshare with Emirates, British Airways, Etihad, Aeroflot, Air Astana, Air Berlin, Air France, Cathay Pacific, EVA Air, Finnair, Garuda Indonesia, Japan Airlines, KLM, Lao Airlines, Malaysia Airlines, Qantas, Qatar Airways, Silk Air and Thai Airways. Direct flights are also `,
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
