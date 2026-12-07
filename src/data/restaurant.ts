import type { ImageMetadata } from "astro";

import sizzlingFajitas from "../assets/restaurant/sizzling-fajitas.jpg";
import molcajete from "../assets/restaurant/molcajete.jpg";
import streetTacos from "../assets/restaurant/street-tacos.jpg";
import arrozConPollo from "../assets/restaurant/arroz-con-pollo.jpg";
import carneAsadaFries from "../assets/restaurant/carne-asada-fries.jpg";
import burritoQueso from "../assets/restaurant/burrito-queso.jpg";
import grilledSteak from "../assets/restaurant/grilled-steak.jpg";
import pozole from "../assets/restaurant/pozole.jpg";
import freshMargarita from "../assets/restaurant/fresh-margarita.jpg";
import interiorBar from "../assets/restaurant/interior-bar.jpg";
import diningRoom from "../assets/restaurant/dining-room.jpg";

export const RESTAURANT_IMAGES = {
  sizzlingFajitas,
  molcajete,
  streetTacos,
  arrozConPollo,
  carneAsadaFries,
  burritoQueso,
  grilledSteak,
  pozole,
  freshMargarita,
  interiorBar,
  diningRoom,
};

export const RESTAURANT = {
  name: "Casa Brasas",
  tagline: "Authentic Mexican Restaurant & Cantina",
  phoneDisplay: "(540) 985-7969",
  phoneHref: "tel:+15409857969",
  phoneE164: "+1-540-985-7969",
  street: "2942 Hershberger Rd NW",
  city: "Roanoke",
  state: "VA",
  zip: "24017",
  fullAddress: "2942 Hershberger Rd NW, Roanoke, VA 24017",
  lat: 37.304984,
  lng: -79.9785161,
  rating: "4.8",
  reviewCount: 168,
  mapsUrl:
    "https://www.google.com/maps/place/Casa+brasas/data=!4m7!3m6!1s0x884d0fa7b35e4697:0x83ed8ee464cba4ef!8m2!3d37.304984!4d-79.9785161!16s%2Fg%2F11m5zp4dvk!19sChIJl0Zes6cPTYgR76TLZOSO7YM",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=37.304984,-79.9785161",
  osmEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-79.9850%2C37.3012%2C-79.9720%2C37.3088&layer=mapnik&marker=37.304984%2C-79.9785161",
};

export interface FavoriteDish {
  image: ImageMetadata;
  alt: string;
  price: string;
  tag: string;
  title: string;
  description: string;
}

export const FAVORITES: FavoriteDish[] = [
  {
    image: molcajete,
    alt: "Traditional volcanic-stone molcajete loaded with grilled shrimp, steak, chorizo, nopales, queso fresco, and jalapeño",
    price: "$23.50",
    tag: "House Showstopper",
    title: "Volcanic Stone Molcajete",
    description:
      "Seared steak, grilled chicken, plump shrimp, Mexican chorizo, roasted cactus leaf (nopales), queso fresco, whole beans, and charred jalapeño served piping hot with Mexican rice.",
  },
  {
    image: streetTacos,
    alt: "Authentic street tacos on corn tortillas with grilled meat, onions, cilantro, lime, roasted jalapeño, and house salsas",
    price: "$4 ea · 3 for $12",
    tag: "Guest Favorite",
    title: "Handmade Street Tacos",
    description:
      "Served on warm homemade tortillas with fresh onions, cilantro, roasted jalapeño, and chile toreado salsa. Choose grilled steak, pastor, carnitas, chorizo, chicken, or tender lengua.",
  },
  {
    image: arrozConPollo,
    alt: "Seasoned Mexican rice topped with grilled shrimp, chicken, steak, bell peppers, red onions, and melted white queso",
    price: "$17.00 – $18.50",
    tag: "Loaded Platter",
    title: "Arroz con Proteína",
    description:
      "Fluffy seasoned Mexican rice generously piled with your choice of grilled chicken, steak, shrimp, or Texana trio, sautéed red & green peppers, onions, and warm melted queso.",
  },
];

export interface GalleryPhoto {
  image: ImageMetadata;
  alt: string;
  label: string;
  caption: string;
  tall?: boolean;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    image: sizzlingFajitas,
    alt: "Sizzling Steak Fajitas",
    label: "Sizzling Steak Fajitas",
    caption: "Sizzling Cast-Iron Steak Fajitas with Mexican Rice, Refried Beans & Pico de Gallo",
    tall: true,
  },
  {
    image: carneAsadaFries,
    alt: "Carne Asada Fries",
    label: "Carne Asada Fries",
    caption: "Carne Asada Fries Loaded with Grilled Steak, Crema, Queso Fresco & Pico",
  },
  {
    image: streetTacos,
    alt: "Authentic Street Tacos",
    label: "Authentic Street Tacos",
    caption: "Street Tacos on Corn Tortillas with House Red & Green Salsa",
  },
  {
    image: molcajete,
    alt: "Volcanic Stone Molcajete",
    label: "Volcanic Stone Molcajete",
    caption: "Volcanic Stone Molcajete with Grilled Shrimp, Steak, Chorizo & Nopales",
    tall: true,
  },
  {
    image: burritoQueso,
    alt: "Grilled Burrito and Queso Dip",
    label: "Burrito & Queso Dip",
    caption: "Grilled Burrito Paired with Warm White Queso Dip",
  },
  {
    image: arrozConPollo,
    alt: "Arroz con Proteina",
    label: "Arroz con Proteína",
    caption: "Arroz con Proteína Topped with Grilled Shrimp, Chicken, Steak & Queso",
  },
  {
    image: grilledSteak,
    alt: "Flame-Grilled Steak Platter",
    label: "Carne Asada Platter",
    caption: "Flame-Grilled Carne Asada with Caramelized Onions & Roasted Jalapeño",
  },
  {
    image: interiorBar,
    alt: "Casa Brasas Bar and Dining Room",
    label: "Our Bar & Dining Room",
    caption: "Cozy Bar & Dining Room with Live Sports on Hershberger Road",
  },
  {
    image: diningRoom,
    alt: "Warm indoor dining room at Casa Brasas in Roanoke, VA",
    label: "Hershberger Dining Room",
    caption: "Cozy Indoor Dining Room at Casa Brasas on Hershberger Road",
  },
];

export interface ReviewItem {
  initials: string;
  name: string;
  meta: string;
  quote: string;
  tags: string[];
}

export const REVIEWS: ReviewItem[] = [
  {
    initials: "TA",
    name: "Tracy Andrews",
    meta: "Local Guide · 216 reviews · Dine-in",
    quote:
      "\"This is a very small restaurant with just a few tables. They will definitely need a bigger spot!!! Cause the food is absolutely delicious!! Hands down this is the best Mexican food I've ever tasted! Not to mention the best fresh drinks! Yes, fresh! All drinks are made with fresh fruit! You haven't had a margarita, until you had one here! A+!!!\"",
    tags: ["Food 5/5", "Service 5/5", "Atmosphere 5/5"],
  },
  {
    initials: "AA",
    name: "Arjumand Alam",
    meta: "Local Guide · 10 reviews · Dinner",
    quote:
      "\"My family and I visited Roanoke this weekend and decided to try this Mexican restaurant—and wow, the food was absolutely out of this world! The service was fantastic, and the staff were so friendly and welcoming. The guacamole was fresh and flavorful, and everything tasted incredibly authentic. I literally melted into my chicken fajitas and almost cried from joy.\"",
    tags: ["Food 5/5", "Service 5/5", "Atmosphere 5/5"],
  },
  {
    initials: "PA",
    name: "PRSP Alexander",
    meta: "Local Guide · 107 reviews · Takeout",
    quote:
      "\"I am shocked! The chicken is seasoned extremely well. The veggies in the arroz con pollo is shockingly plentiful... If you like plain and basic food, this place may not be for you. I brought it home to my hubby and he was even shocked. I went back the next day to see if the food was that flavorful. It was!!!\"",
    tags: ["Food 5/5", "Service 5/5", "Lunch"],
  },
  {
    initials: "KB",
    name: "Kacey Brown",
    meta: "Local Guide · 15 reviews · Saturday Dinner",
    quote:
      "\"The Asada fries were a great appetizer but would also make a great meal. The little pieces of steak were cooked perfectly. Chargrilled items are only available on the weekend. They are generous with their portions, especially the chicken. The rice was fluffy and flavorful. Beans and tortillas were homemade perfection. I liked the margarita mix they used, it was nice and fresh not fake neon green.\"",
    tags: ["Asada Fries", "Homemade Tortillas"],
  },
  {
    initials: "TC",
    name: "Todd Czarnecki",
    meta: "Local Guide · 16 reviews · Lunch",
    quote:
      "\"Really haven't had that good of Mexican food since leaving California 17 years ago. One of the best meals I've had in Virginia period. Lengua tacos were awesome as was pastor and grilled chicken. The ceviche camaron was exceptional. Chips and tortillas and salsa all first class. Even the horchata was perfect. The meal made my day!!\"",
    tags: ["Food 5/5", "Ceviche & Tacos", "Horchata"],
  },
  {
    initials: "RS",
    name: "Rebekah Switzer",
    meta: "Google Reviewer · Dine-in Lunch",
    quote:
      "\"Delicious food and great service! Loved the chicken quesadilla, really flavorful and juicy chicken. Ordered three tacos but was so good we ate one before getting the picture. Very good side salsa too!!\"",
    tags: ["Food 5/5", "Service 5/5", "Atmosphere 5/5"],
  },
];

export const AMENITIES = [
  "Dine-In & Curbside Pickup",
  "Takeout & Delivery",
  "Catering Available",
  "Dog-Friendly Outdoor Patio",
  "Full Bar & Happy Hour",
  "Vegetarian & Vegan Options",
  "Kids' Menu & High Chairs",
  "Free On-Site Parking",
  "Wheelchair Accessible",
  "Free Wi-Fi",
  "Latino-Owned",
  "LGBTQ+ Friendly",
];
