export interface CarReview {
  id: number
  author: string
  rating: number
  date: string
  comment: string
}
export interface Car {
  id: number
  name: string
  category: string
  image: string
  price: number
  rating: number
  reviews: number
  seats: number
  transmission: string
  luggage: number
  features: string[]
  badge?: string
  description?: string
  fuelType?: string
  year?: number
  mileage?: string
  isBooked?: boolean
  customerReviews? : CarReview[]
}



export const booked: Car[] = []

export const allCars: Car[] = [
  {
    id: 1,
    name: "Toyota Camry (2017)",
    category: "Sedan",
    image: "/camry-2017.jpg",
    price: 55,
    rating: 4.2,
    reviews: 210,
    seats: 5,
    transmission: "Automatic",
    luggage: 3,
    features: ["Bluetooth", "Backup Camera", "Cruise Control"],
    badge: "Used - Good Condition",
    description: "Reliable mid-size sedan with comfortable ride and decent fuel economy.",
    fuelType: "Gasoline",
    year: 2017,
    mileage: "78,000 miles",
    isBooked: false,
    customerReviews: [
      { id: 1, author: "Jessica Lee", rating: 3, date: "3 days ago", comment: "Loved the smooth ride and spacious interior — perfect for my family trip." },
      { id: 2, author: "Matthew Kim", rating: 4, date: "1 week ago", comment: "Good value and reliable performance. Minor noise on highways." },
      { id: 3, author: "Ava Thompson", rating: 5, date: "2 weeks ago", comment: "Seats are very comfortable, and the car feels premium for its age." },
      { id: 4, author: "Liam Patel", rating: 4, date: "3 weeks ago", comment: "Drives well, good mileage. Slight wear on the steering but nothing major." },
      { id: 5, author: "Chloe Martin", rating: 5, date: "1 month ago", comment: "Excellent car — smooth, quiet, and super clean." },
    ]
  },
  {
    id: 2,
    name: "Toyota Prius (2016)",
    category: "Hybrid",
    image: "/prius-2016.jpg",
    price: 48,
    rating: 4.6,
    reviews: 324,
    seats: 5,
    transmission: "Automatic",
    luggage: 3,
    features: ["Hybrid Efficiency", "Bluetooth", "Lane Assist"],
    badge: "Used - Efficient",
    description: "Fuel-efficient hybrid, excellent for city driving and long commutes.",
    fuelType: "Hybrid",
    year: 2016,
    mileage: "95,000 miles",
    isBooked: true,
    customerReviews: [
      { id: 1, author: "Noah Williams", rating: 5, date: "5 days ago", comment: "Extremely fuel-efficient! Saved me a lot on gas." },
      { id: 2, author: "Olivia Brown", rating: 4, date: "2 weeks ago", comment: "Drives smoothly and eco-friendly. Cabin could be quieter." },
      { id: 3, author: "Ethan Nguyen", rating: 5, date: "1 month ago", comment: "Perfect for daily use. Great hybrid system." },
      { id: 4, author: "Sophia Carter", rating: 5, date: "1 month ago", comment: "Clean and reliable. Loved the mileage." },
      { id: 5, author: "Daniel Green", rating: 5, date: "2 months ago", comment: "Interior slightly dated, but runs perfectly." },
    ]
  },
  {
    id: 3,
    name: "Toyota Corolla Hatchback (2018)",
    category: "Hatchback",
    image: "/corolla-2018.jpg",
    price: 42,
    rating: 5.0,
    reviews: 142,
    seats: 4.6,
    transmission: "Manual",
    luggage: 2,
    features: ["Apple CarPlay", "Backup Camera"],
    badge: "Used - Well Maintained",
    description: "Compact hatchback with nimble handling and practical cargo space.",
    fuelType: "Gasoline",
    year: 2018,
    mileage: "52,000 miles",
    isBooked: false,
    customerReviews: [
      { id: 1, author: "Mia Johnson", rating: 2, date: "1 week ago", comment: "Fun to drive, compact yet spacious inside." },
      { id: 2, author: "James Scott", rating: 4, date: "2 weeks ago", comment: "Handles corners really well. Bit firm on bumps." },
      { id: 3, author: "Isabella Clark", rating: 5, date: "1 month ago", comment: "Loved the CarPlay feature and responsive clutch." },
      { id: 4, author: "Lucas Rivera", rating: 4, date: "1 month ago", comment: "Smooth transmission. Good value overall." },
      { id: 5, author: "Charlotte Adams", rating: 5, date: "2 months ago", comment: "Great for urban driving, stylish and easy to park." },
    ]
  },
  {
    id: 4,
    name: "Toyota Camry (2015)",
    category: "Sedan",
    image: "/camry-2015.jpg",
    price: 50,
    rating: 5,
    reviews: 198,
    seats: 5,
    transmission: "Automatic",
    luggage: 3,
    features: ["Cruise Control", "Bluetooth"],
    badge: "Used - Clean",
    description: "Spacious cabin and smooth highway manners; ideal family sedan.",
    fuelType: "Gasoline",
    year: 2015,
    mileage: "120,000 miles",
    isBooked: false,
    customerReviews: [
      { id: 1, author: "Grace Hall", rating: 5, date: "2 weeks ago", comment: "Still runs like new. Great performance." },
      { id: 2, author: "Henry Moore", rating: 5, date: "1 month ago", comment: "Good condition for an older car. Very reliable." },
      { id: 3, author: "Amelia Walker", rating: 5, date: "1 month ago", comment: "Spacious and comfortable for long drives." },
      { id: 4, author: "Logan Perez", rating: 5, date: "2 months ago", comment: "Minor wear but mechanically solid." },
      { id: 5, author: "Ella White", rating: 5, date: "2 months ago", comment: "Loved it! Quiet and efficient." },
    ]
  },
  {
    id: 5,
    name: "Toyota Prius (2019)",
    category: "Hybrid",
    image: "/prius-2019.jpg",
    price: 45,
    rating: 5,
    reviews: 278,
    seats: 5,
    transmission: "Automatic",
    luggage: 3,
    features: ["Hybrid Mode", "Navigation", "Backup Camera"],
    badge: "Used - Hybrid Saver",
    description: "Well-maintained hybrid with great mpg and low running costs.",
    fuelType: "Hybrid",
    year: 2019,
    mileage: "64,000 miles",
    isBooked: false,
    customerReviews: [
      { id: 1, author: "Jack Nguyen", rating: 5, date: "1 week ago", comment: "Superb fuel efficiency and smooth acceleration." },
      { id: 2, author: "Zoe Baker", rating: 5, date: "2 weeks ago", comment: "Very quiet engine. GPS a bit outdated." },
      { id: 3, author: "Ryan Flores", rating: 5, date: "3 weeks ago", comment: "Perfect for city drives. Loved it!" },
      { id: 4, author: "Nora Wood", rating: 5, date: "1 month ago", comment: "Eco mode works wonders for long commutes." },
      { id: 5, author: "Eli Turner", rating: 5, date: "2 months ago", comment: "Comfortable and reliable, very efficient hybrid." },
    ]
  },
  {
    id: 6,
    name: "Toyota Corolla Hatchback (2014)",
    category: "Hatchback",
    image: "/corolla-2014.jpg",
    price: 40,
    rating: 4.2,
    reviews: 110,
    seats: 5,
    transmission: "Automatic",
    luggage: 2,
    features: ["Bluetooth", "AUX Input"],
    badge: "Used - Economical",
    description: "Compact and easy to park; great for city errands.",
    fuelType: "Gasoline",
    year: 2014,
    mileage: "135,000 miles",
    isBooked: false,
    customerReviews: [
      { id: 1, author: "Lily Cooper", rating: 4, date: "1 week ago", comment: "Small but efficient. Perfect for errands." },
      { id: 2, author: "William Lopez", rating: 5, date: "2 weeks ago", comment: "Reliable and fun to drive. Great deal." },
      { id: 3, author: "Emily Parker", rating: 4, date: "1 month ago", comment: "Basic but dependable. AC works perfectly." },
      { id: 4, author: "Owen Ward", rating: 4, date: "1 month ago", comment: "Compact and clean interior. Worth it." },
      { id: 5, author: "Harper Diaz", rating: 5, date: "2 months ago", comment: "Loved the simplicity and easy handling." },
    ]
  },
  {
    id: 7,
    name: "Toyota Camry (2020)",
    category: "Sedan",
    image: "/camry-2020.jpg",
    price: 58,
    rating: 4.6,
    reviews: 305,
    seats: 5,
    transmission: "Automatic",
    luggage: 3,
    features: ["Leather Seats", "Bluetooth", "Backup Camera"],
    badge: "Used - Premium",
    description: "Higher-trim Camry with comfort features and a refined interior.",
    fuelType: "Gasoline",
    year: 2020,
    mileage: "48,000 miles",
    isBooked: false,
    customerReviews: [
      { id: 1, author: "Madison Allen", rating: 5, date: "1 week ago", comment: "Feels brand new. Smoothest drive ever!" },
      { id: 2, author: "Carter Evans", rating: 4, date: "2 weeks ago", comment: "Excellent quality. Slightly high fuel usage." },
      { id: 3, author: "Layla Brooks", rating: 5, date: "3 weeks ago", comment: "Leather seats are amazing. Great sound system." },
      { id: 4, author: "Sebastian Reed", rating: 4, date: "1 month ago", comment: "Powerful yet quiet. Impressive handling." },
      { id: 5, author: "Hannah Murphy", rating: 5, date: "1 month ago", comment: "Luxury feel at an affordable rate." },
    ]
  },
  {
    id: 8,
    name: "Toyota Prius (2015)",
    category: "Hybrid",
    image: "/prius-2015.jpg",
    price: 46,
    rating: 5,
    reviews: 165,
    seats: 5,
    transmission: "Automatic",
    luggage: 3,
    features: ["Eco Mode", "Bluetooth"],
    badge: "Used - Reliable",
    description: "Dependable hybrid with consistent fuel savings.",
    fuelType: "Hybrid",
    year: 2015,
    mileage: "110,000 miles",
    isBooked: false,
    customerReviews: [
      { id: 1, author: "Liam Brooks", rating: 5, date: "1 week ago", comment: "Still great on gas after all these years." },
      { id: 2, author: "Emma Hall", rating: 5, date: "2 weeks ago", comment: "Simple hybrid but very practical." },
      { id: 3, author: "Benjamin Kelly", rating: 5, date: "1 month ago", comment: "Comfortable seats and smooth handling." },
      { id: 4, author: "Avery Cox", rating: 5, date: "1 month ago", comment: "Runs perfectly, very clean interior." },
      { id: 5, author: "Chloe Rivera", rating: 5, date: "2 months ago", comment: "Fuel efficiency and reliability unmatched." },
    ]
  },
  {
    id: 9,
    name: "Toyota Corolla Hatchback (2016)",
    category: "Hatchback",
    image: "/corolla-2016.jpg",
    price: 44,
    rating: 4.1,
    reviews: 92,
    seats: 5,
    transmission: "Manual",
    luggage: 2,
    features: ["Sport Mode", "Bluetooth"],
    badge: "Used - Sporty",
    description: "Sportier hatchback feel with responsive handling.",
    fuelType: "Gasoline",
    year: 2016,
    mileage: "88,000 miles",
    isBooked: false,
    customerReviews: [
      { id: 1, author: "Grace Lewis", rating: 5, date: "2 weeks ago", comment: "Zippy little car! Love the sporty design." },
      { id: 2, author: "Jacob Long", rating: 4, date: "1 month ago", comment: "Handles beautifully, clutch is responsive." },
      { id: 3, author: "Ella Morris", rating: 5, date: "1 month ago", comment: "Ideal for city driving. Great fun!" },
      { id: 4, author: "Logan Ward", rating: 4, date: "2 months ago", comment: "Nice acceleration. Could use more boot space." },
      { id: 5, author: "Harper Ross", rating: 5, date: "2 months ago", comment: "Feels new and drives perfectly smooth." },
    ]
  },
  {
    id: 10,
    name: "Toyota Camry (2018)",
    category: "Sedan",
    image: "/camry-2018.jpg",
    price: 52,
    rating: 4.4,
    reviews: 190,
    seats: 5,
    transmission: "Automatic",
    luggage: 3,
    features: ["Bluetooth", "Rear Sensors"],
    badge: "Used - Family",
    description: "Balanced performer with roomy interior and reliable drivetrain.",
    fuelType: "Gasoline",
    year: 2018,
    mileage: "72,000 miles",
    isBooked: false,
    customerReviews: [
      { id: 1, author: "Mason Rivera", rating: 5, date: "1 week ago", comment: "Spacious, reliable, and smooth drive." },
      { id: 2, author: "Sofia King", rating: 4, date: "2 weeks ago", comment: "Family-friendly and comfortable." },
      { id: 3, author: "Jackson Hill", rating: 5, date: "3 weeks ago", comment: "Well-kept car, zero mechanical issues." },
      { id: 4, author: "Isabella Price", rating: 4, date: "1 month ago", comment: "Nice ride quality, clean interior." },
      { id: 5, author: "Ethan Reed", rating: 5, date: "1 month ago", comment: "Highly recommend — very dependable vehicle." },
    ]
  },
  {
    id: 11,
    name: "Toyota Prius (2017)",
    category: "Hybrid",
    image: "/prius-2017.jpg",
    price: 47,
    rating: 4.6,
    reviews: 250,
    seats: 5,
    transmission: "Automatic",
    luggage: 3,
    features: ["Bluetooth", "Cruise Control", "Backup Camera"],
    badge: "Used - Hybrid",
    description: "Comfortable hybrid with proven reliability and low emissions.",
    fuelType: "Hybrid",
    year: 2017,
    mileage: "83,000 miles",
    isBooked: false,
    customerReviews: [
      { id: 1, author: "Oliver Allen", rating: 5, date: "5 days ago", comment: "Eco-friendly and quiet. Absolutely loved it." },
      { id: 2, author: "Ava Collins", rating: 4, date: "2 weeks ago", comment: "Great hybrid, easy to drive." },
      { id: 3, author: "Elijah Brooks", rating: 5, date: "1 month ago", comment: "Perfectly maintained. Amazing mileage!" },
      { id: 4, author: "Charlotte Bell", rating: 4, date: "1 month ago", comment: "Comfortable and modern interior." },
      { id: 5, author: "Lucas Parker", rating: 5, date: "2 months ago", comment: "Quiet ride, hybrid system runs flawlessly." },
    ]
  },
  {
    id: 12,
    name: "Toyota Corolla Hatchback (2013)",
    category: "Hatchback",
    image: "/corolla-2013.jpg",
    price: 39,
    rating: 4.0,
    reviews: 76,
    seats: 5,
    transmission: "Manual",
    luggage: 2,
    features: ["AUX Input", "USB Charging"],
    badge: "Used - Cheap",
    description: "Budget-friendly hatchback with low running costs.",
    fuelType: "Gasoline",
    year: 2013,
    mileage: "150,000 miles",
    isBooked: true,
    customerReviews : [
  {id: 1,author: "Sarah Johnson",rating: 5,date: "2 weeks ago",comment: "Amazing car! The ride was smooth and comfortable. Highly recommend for long trips.",},
  {id: 2,author: "Michael Chen",rating: 5,date: "1 month ago",comment: "Great experience from start to finish. The car was clean and well-maintained.",},
  {id: 3,author: "Emily Rodriguez",rating: 4,date: "1 month ago",comment: "Very good car, perfect for city driving. Only minor issue was pickup time delay.",},
  {id: 4,author: "David Patel",rating: 4,date: "5 days ago",comment: "Loved the compact design and easy handling. Slight noise from the engine, but still a great experience."},
  {id: 5,author: "Lisa Green",rating: 5,date: "2 days ago",comment: "Really impressed! The car felt almost new inside despite its age. Would definitely rent again."}
]
  }
]

export function getCarById(id: number | undefined) {
  return allCars.find((car) => car.id === id)
}

export function getSimilarCars(carId: number, category: string, limit = 3): Car[] {
  return allCars.filter((car) => car.id !== carId && car.category === category).slice(0, limit)
}


export const bookedCars: Car[] = allCars.filter((car) => car.isBooked === true)

export const availableCars: Car[] = allCars.filter((car) => car.isBooked === false)

export const countCars = allCars.length-2

export const homePageReviews = allCars
  // 1️⃣ Filter only cars with a 5-star rating and at least one review
  .filter(car => car.rating === 5 && car.customerReviews && car.customerReviews.length > 0)
  .slice(0, 3)
  
  // 3️⃣ Map each car to include just one review (e.g. the first)
  .map(car => {
    const firstReview = car.customerReviews?.[0];
    return {
      name: firstReview?.author,
      rating: firstReview?.rating,
      comment: firstReview?.comment,
      carName: car.name,
      carImage: car.image,
    };
  });

