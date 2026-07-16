// Real vertical project videos supplied by the client.

export type ProjectVideo = {
  id: string;
  title: string;
  category: string;
  src: string;
  poster: string;
};

export const projectVideos: ProjectVideo[] = [
  {
    id: "kitchen",
    title: "Kitchen Renovation",
    category: "Residential",
    src: "/videos/residential-kitchen.mp4",
    poster: "/videos/residential-kitchen-poster.jpg",
  },
  {
    id: "bathroom",
    title: "Bathroom Renovation",
    category: "Residential",
    src: "/videos/residential-bathroom.mp4",
    poster: "/videos/residential-bathroom-poster.jpg",
  },
  {
    id: "hotel-bathroom",
    title: "Hotel Bathroom Renovation",
    category: "Hospitality",
    src: "/videos/hotel-bathroom.mp4",
    poster: "/videos/hotel-bathroom-poster.jpg",
  },
  {
    id: "hotel-room",
    title: "Hotel Room Renovation",
    category: "Hospitality",
    src: "/videos/hotel-room.mp4",
    poster: "/videos/hotel-room-poster.jpg",
  },
];
