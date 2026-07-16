// Real client reviews as published on HomeStars, supplied directly by the
// client. Source: https://www.homestars.com/profile/2953430-k-group/reviews
// Do not add, edit, or invent reviews — only add new ones sourced the same way.

export type Testimonial = {
  author: string;
  project: string;
  date: string;
  quote: string;
  source: "HomeStars";
};

export const testimonials: Testimonial[] = [
  {
    author: "HomeOwner",
    project: "Whole House Reno",
    date: "2023-12-02",
    quote:
      "Upon purchase of our new home, we immediately set out to find great companies to complete the large amount of renos we were planning to do. After extensive research, we chose to proceed with K Group, and what a great choice that turned out to be. Through this Krish was extremely responsive, professional, and kept us updated along the way, with close involvement on choices of material and finishes. We whole-heartedly recommend him to others looking to complete reno projects.",
    source: "HomeStars",
  },
  {
    author: "Homeowners' Building (5-Year Client)",
    project: "General Renovations",
    date: "2023-04-25",
    quote:
      "Kgroup has done many renovations for our building over the last 5 years, including kitchens, bathrooms, flooring and apartment renovations. The work Krish has done is professional and of high caliber. He and his team are dedicated, conscientious, result-oriented and always deliver a quality product.",
    source: "HomeStars",
  },
  {
    author: "Customer of K Group",
    project: "Kitchen, Bathroom & Outdoor Renovations",
    date: "2023-04-24",
    quote:
      "We were extremely pleased with all renovations to our home including kitchen, washroom and outdoors. K Group not only did a terrific job with everything but were always courteous and extremely great at all clean up afterwards. Highly recommend them for all the great work they do.",
    source: "HomeStars",
  },
  {
    author: "Customer of K Group",
    project: "Bathroom Renovation",
    date: "2023-04-04",
    quote:
      "Kgroup did a complete renovation of my main bathroom. The staff were considerate, always taking care to protect other areas of the house while they brought materials in and out. Krish communicates well with regular updates. He involved me in the choice of tiles, vanity, paint, etc.",
    source: "HomeStars",
  },
  {
    author: "Tyler Scott",
    project: "Basement Bathroom Installation",
    date: "2023-03-22",
    quote:
      "We decided to go with K Group based on a recommendation and have been delighted with our experience. Krish listened to our requests and helped us map out a plan we were excited to see come to life. His experience shows through in his thoughtful suggestions, tailored to our tastes, style, and needs.",
    source: "HomeStars",
  },
  {
    author: "Alex Garcia",
    project: "Kitchen & Office Renovations",
    date: "2023-03-24",
    quote:
      "K Group and his team did great work for us. They are very reliable and the work will speak for itself! Always great to have them around. We will be using them again and definitely recommend them to anyone looking for quality work.",
    source: "HomeStars",
  },
];
