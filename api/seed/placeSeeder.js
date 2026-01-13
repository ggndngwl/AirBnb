const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Place = require("../models/Place");

mongoose.set("strictQuery", true);

// Load environment variables
dotenv.config({ path: "../.env" });

// Example owner ID (adjust if needed)
const ownerId = mongoose.Types.ObjectId("6930a3c7caa23ae760031846");

// Listings data
const listings = [
  {
    owner: ownerId,
    title: "Apartment in Candolim",
    address: "Candolim, Goa",
    district: "North Goa",
    images: [
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768023846/1_qlwl1y.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768023870/2_gt458j.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768023871/3_ysubhk.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768023871/4_ioyv2w.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768023871/5_ddyrwf.webp",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768023872/6_xfbrlt.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768023872/7_klvaex.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768023872/8_szmhre.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768023872/9_wxnduh.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768023873/10_sh5pqp.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768023876/11_e7znhu.avif"
    ],
    description: "Bright 1BHK with balcony near beach.",
    perks: ["WiFi", "AC"],
    extraInfo: "5 mins walk to Candolim beach",
    maxGuests: 2,
    price: 6848,
    rating: 4.97,
    guestFavourite: true
  },
  {
    owner: ownerId,
    title: "Flat in Candolim",
    address: "Candolim, Goa",
    district: "North Goa",
    images: [
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1766121979/image2_jkqaus.jpg"
    ],
    description: "Modern 2BHK with pool access.",
    perks: ["WiFi", "Pool", "AC"],
    extraInfo: "Quiet gated community",
    maxGuests: 4,
    price: 7329,
    rating: 4.91
  },
  {
    owner: ownerId,
    title: "Flat in Siolim",
    address: "Siolim, Goa",
    district: "North Goa",
    images: [
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768024470/a_yzwud7.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768024484/b_jg6iqm.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768024495/c_clc66t.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768024514/d_eiubgo.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768024519/e_gpazzp.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768024538/f_ok3ucn.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768024545/g_lnagav.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768024552/h_hxycwb.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768024559/i_ng7kph.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768024565/j_ha6aeh.avif"
    ],
    description: "Spacious flat with garden view.",
    perks: ["WiFi", "Kitchen", "AC"],
    extraInfo: "Ideal for families",
    maxGuests: 5,
    price: 9242,
    rating: 4.96,
    guestFavourite: true
  },
  {
    owner: ownerId,
    title: "Flat in Anjuna",
    address: "Anjuna, Goa",
    district: "North Goa",
    images: [
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1766122423/image4_qnw0gw.avif"
    ],
    description: "Stylish flat near Anjuna beach.",
    perks: ["WiFi", "AC"],
    extraInfo: "Close to cafes and nightlife",
    maxGuests: 3,
    price: 6644,
    rating: 4.89
  },
  {
    owner: ownerId,
    title: "Flat in South Goa",
    address: "Colva, South Goa",
    district: "South Goa",
    images: [
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1766122423/image8_zehc0i.avif"
    ],
    description: "Luxury flat with pool and balcony.",
    perks: ["WiFi", "Pool", "AC"],
    extraInfo: "Close to Colva beach",
    maxGuests: 4,
    price: 10500,
    rating: 4.92
  },
  {
    owner: ownerId,
    title: "Home in Dehradun",
    address: "Dehradun, Uttarakhand",
    district: "Dehradun",
    images: [
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1766122422/image5_kfofbk.avif"
    ],
    description: "Peaceful mountain home with valley views.",
    perks: ["Parking", "Kitchen", "Heater"],
    extraInfo: "Ideal for families",
    maxGuests: 6,
    price: 7500,
    rating: 4.95
  },
  {
    owner: ownerId,
    title: "Apartment in Dehradun",
    address: "Dehradun, Uttarakhand",
    district: "Dehradun",
    images: [
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1766122423/image6_zgucts.avif"
    ],
    description: "Cozy 1BHK near city center.",
    perks: ["WiFi", "Kitchen"],
    extraInfo: "Great for solo travelers",
    maxGuests: 2,
    price: 4109,
    rating: 4.99
  },
  {
    owner: ownerId,
    title: "Guest Suite in Dehradun",
    address: "Dehradun, Uttarakhand",
    district: "Dehradun",
    images: [
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768025310/1_wnpjng.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768025322/2_zgoyep.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768025323/3_uxeuly.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768025323/4_jp6rxf.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768025337/5_upmbps.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768025338/6_i5vgl1.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768025338/7_b60y1z.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768025378/8_pg5dlq.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768025526/9_nlrvxc.avif",
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1768025525/10_bo4ovv.avif"
    ],
    description: "Private suite with garden access.",
    perks: ["WiFi", "Parking"],
    extraInfo: "Quiet and peaceful",
    maxGuests: 2,
    price: 9130,
    rating: 4.98,
    guestFavourite: true
  },
  {
    owner: ownerId,
    title: "Flat in Greater Noida",
    address: "Pari Chowk, Greater Noida",
    district: "Gautam Buddha Nagar",
    images: [
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1766566407/image10_ngbr8n.avif"
    ],
    description: "Modern flat with balcony and city view.",
    perks: ["WiFi", "AC", "Parking"],
    extraInfo: "Close to metro station",
    maxGuests: 3,
    price: 4029,
    rating: 5.0,
    guestFavourite: false
  },
  {
    owner: ownerId,
    title: "Home in Noida Sector 62",
    address: "Sector 62, Noida",
    district: "Gautam Buddha Nagar",
    images: [
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1766566748/image11_xkkjvf.avif"
    ],
    description: "Spacious home with garden.",
    perks: ["WiFi", "Parking"],
    extraInfo: "Near IT hub",
    maxGuests: 5,
    price: 13866,
    rating: 4.98,
    guestFavourite: false
  },
  {
    owner: ownerId,
    title: "Studio in Noida Extension",
    address: "Techzone 4, Noida Extension",
    district: "Gautam Buddha Nagar",
    images: [
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1766566975/image12_qlgeks.jpg"
    ],
    description: "Compact studio with modern amenities.",
    perks: ["WiFi", "AC"],
    extraInfo: "Ideal for solo travelers",
    maxGuests: 2,
    price: 2899,
    rating: 4.87,
    guestFavourite: false
  },
  {
    owner: ownerId,
    title: "Apartment near GIP Mall",
    address: "Sector 38A, Noida",
    district: "Gautam Buddha Nagar",
    images: [
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1766567197/image13_p4qz6s.avif"
    ],
    description: "Apartment close to shopping mall.",
    perks: ["WiFi", "AC"],
    extraInfo: "Great for couples",
    maxGuests: 3,
    price: 5120,
    rating: 4.91,
    guestFavourite: false
  },
    {
    owner: ownerId,
    title: "Guest Suite in Noida Sector 50",
    address: "Sector 50, Noida",
    district: "Gautam Buddha Nagar",
    images: [
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1766567374/image14_ubsmpw.avif"
    ],
    description: "Private suite in quiet area.",
    perks: ["WiFi", "Parking"],
    extraInfo: "Peaceful neighborhood",
    maxGuests: 2,
    price: 6844,
    rating: 4.89,
    guestFavourite: false
  },
  {
    owner: ownerId,
    title: "Luxury Flat in Noida Sector 18",
    address: "Sector 18, Noida",
    district: "Gautam Buddha Nagar",
    images: [
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1766567516/image15_ndukau.avif"
    ],
    description: "Luxury flat near shopping district.",
    perks: ["WiFi", "AC"],
    extraInfo: "Prime location",
    maxGuests: 4,
    price: 10500,
    rating: 4.92,
    guestFavourite: false
  },
  {
    owner: ownerId,
    title: "Peaceful Home in Noida Sector 70",
    address: "Sector 70, Noida",
    district: "Gautam Buddha Nagar",
    images: [
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1766567668/image16_w0f6eu.avif"
    ],
    description: "Peaceful home with garden and terrace.",
    perks: ["WiFi", "Parking", "Kitchen"],
    extraInfo: "Family-friendly neighborhood",
    maxGuests: 6,
    price: 7500,
    rating: 4.95,
    guestFavourite: false
  },
  {
    owner: ownerId,
    title: "Apartment in Noida Sector 41",
    address: "Sector 41, Noida",
    district: "Gautam Buddha Nagar",
    images: [
      "https://res.cloudinary.com/duqdrxdod/image/upload/v1766567798/image17_s1yd5x.webp"
    ],
    description: "Cozy apartment with balcony view.",
    perks: ["WiFi", "AC"],
    extraInfo: "Close to local market",
    maxGuests: 3,
    price: 4109,
    rating: 4.99,
    guestFavourite: false
  }
];

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('✅ Connected to MongoDB');

    // Optional: clear old places
    await Place.deleteMany({});
    console.log('🗑️ Old places cleared');

    // Insert your listings
    await Place.insertMany(listings);
    console.log(`✅ Inserted ${listings.length} places`);

  } catch (err) {
    console.error('❌ Seeder error:', err);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Connection closed');
  }
}

run();
