import s1 from "../assets/s1.png"
import s2 from "../assets/s2.png"
import s3 from "../assets/s3.png"
import s4 from "../assets/s4.png"

export const services = [
  {
    id: 1,
    image:s3,
    title: "Wash & Fold",
    description: "Everyday laundry, washed, dried, and neatly folded.",
  },
  {
    id: 2,
    image:s1,
    title: "Dry Cleaning",
    description: "Professional care for your suits, dresses, and delicate items.",
  },
  {
    id: 3,
    image:s2,
    title: "Pressed Ironing",
    description: "Crisp, wrinkle-free clothes ready for any occasion.",
  },
  {
    id: 4,
    image:s4,
    title: "Repair & Alterations",
    description: "Mending tears, button replacement, and fitting adjustments.",
  },
];

export const order=[
    {
        id:1,
        orderid:"AG-233-567",
        mail:"jeeson@gmai;.com",
        date:"january,2,3035",
        name:"jeeson",
        street:"123 street",
        place:"NEW YORK",
        country:"United States",
        
    }
]

export const view_services = [
  {
    id: 1,
    title: "Wash & Fold",
    image: s3,
    desc: "Our signature wash and fold service is perfect for your everyday laundry. We sort your clothes by color and fabric type, wash them with premium detergents, tumble dry, and fold them neatly.",
    included: [
      "Color sorting & stain pre-treatment",
      "Premium detergents & softeners",
      "Tumble dry at appropriate temperatures",
      "Neatly folded & packed",
    ],
    ideal:"T-shirts, jeans, shorts, underwear, socks, sheets, and towels.",
  },
  {
    id: 2,
    title: "Dry Cleaning",
    image: s1,
    desc: "Professional dry cleaning for your most delicate garments. We use eco-friendly solvents that are tough on stains but gentle on fabrics and the environment.",
    included: [
      "Color sorting & stain pre-treatment",
      "Premium detergents & softeners",
      "Tumble dry at appropriate temperatures",
      "Neatly folded & packed",
    ],
    ideal:"T-shirts, jeans, shorts, underwear, socks, sheets, and towels.",

  },
  {
    id: 3,
    title: "Pressed Ironing",
    image: s2,
    desc: "Look sharp with our steam ironing service. We carefully press each item to remove wrinkles and creases, giving you a crisp, professional look.",
    included: [
      "Color sorting & stain pre-treatment",
      "Premium detergents & softeners",
      "Tumble dry at appropriate temperatures",
      "Neatly folded & packed",
    ],
    ideal:"T-shirts, jeans, shorts, underwear, socks, sheets, and towels.",

  },
  {
    id: 4,
    title: "Repair & Alterations",
    image: s4,
    desc: "Don't throw away clothes with minor damage. Our skilled tailors can repair tears, replace zippers, and adjust fits to make your clothes last longer.",
    included: [
      "Color sorting & stain pre-treatment",
      "Premium detergents & softeners",
      "Tumble dry at appropriate temperatures",
      "Neatly folded & packed",
    ],
    ideal:"T-shirts, jeans, shorts, underwear, socks, sheets, and towels.",
  },
];


export const track_order=[
  {
    id:1,
    company:"Fedex",
    track:"Tracking #:784512859614",
    update:"Packing departed from facility in NEW YORK",
    time:"1/1/2025 10:00PM",
    date:"5/1/2025",
    location:"NEW YORK,NY"
  }
]