export interface HousingListing {
  id: string;
  title: string;
  location: string;
  price: string;
  type: 'room' | 'apartment' | 'house' | 'studio';
  images: string[];
  description: string;
  amenities: string[];
  contact: string;
  available: boolean;
  postedBy: string;
  postedDate: string;
  university: string;
}

export const housingListings: HousingListing[] = [
  {
    id: '1',
    title: 'Cozy Studio Near SNU',
    location: 'Gwanak-gu, Seoul',
    price: '₩800,000/month',
    type: 'studio',
    images: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?w=800&h=600&auto=format&q=80',
      'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?w=800&h=600&auto=format&q=80'
    ],
    description: 'Perfect studio apartment for students. Recently renovated with modern amenities. Walking distance to Seoul National University.',
    amenities: ['WiFi', 'Air Conditioning', 'Washing Machine', 'Refrigerator', 'Desk'],
    contact: 'kim.student@snu.ac.kr',
    available: true,
    postedBy: 'Kim Minho',
    postedDate: '2024-01-15',
    university: 'Seoul National University'
  },
  {
    id: '2',
    title: 'Shared Room in Hongdae',
    location: 'Mapo-gu, Seoul',
    price: '₩450,000/month',
    type: 'room',
    images: [
      'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?w=800&h=600&auto=format&q=80',
      'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?w=800&h=600&auto=format&q=80'
    ],
    description: 'Looking for a friendly roommate to share this spacious room in vibrant Hongdae area. Great for Hongik University students.',
    amenities: ['WiFi', 'Shared Kitchen', 'Laundry', 'Study Area', 'Near Subway'],
    contact: 'lee.student@hongik.ac.kr',
    available: true,
    postedBy: 'Lee Soyeon',
    postedDate: '2024-01-12',
    university: 'Hongik University'
  },
  {
    id: '3',
    title: 'Modern One-Bedroom Apartment',
    location: 'Gangnam-gu, Seoul',
    price: '₩1,200,000/month',
    type: 'apartment',
    images: [
      'https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?w=800&h=600&auto=format&q=80',
      'https://images.pexels.com/photos/1454804/pexels-photo-1454804.jpeg?w=800&h=600&auto=format&q=80'
    ],
    description: 'Luxury one-bedroom apartment in Gangnam. Perfect for graduate students or working professionals. Fully furnished.',
    amenities: ['WiFi', 'Air Conditioning', 'Gym', 'Parking', 'Security', 'Balcony'],
    contact: 'park.student@yonsei.ac.kr',
    available: true,
    postedBy: 'Park Jihoon',
    postedDate: '2024-01-10',
    university: 'Yonsei University'
  },
  {
    id: '4',
    title: 'Shared House Near KAIST',
    location: 'Yuseong-gu, Daejeon',
    price: '₩600,000/month',
    type: 'house',
    images: [
      'https://images.pexels.com/photos/1571467/pexels-photo-1571467.jpeg?w=800&h=600&auto=format&q=80',
      'https://images.pexels.com/photos/1454805/pexels-photo-1454805.jpeg?w=800&h=600&auto=format&q=80'
    ],
    description: 'Beautiful shared house with international students. Great community atmosphere and close to KAIST campus.',
    amenities: ['WiFi', 'Shared Kitchen', 'Garden', 'Study Room', 'Bicycle Storage'],
    contact: 'choi.student@kaist.ac.kr',
    available: true,
    postedBy: 'Choi Eunji',
    postedDate: '2024-01-08',
    university: 'KAIST'
  },
  {
    id: '5',
    title: 'Bright Studio in Sinchon',
    location: 'Seodaemun-gu, Seoul',
    price: '₩750,000/month',
    type: 'studio',
    images: [
      'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?w=800&h=600&auto=format&q=80',
      'https://images.pexels.com/photos/1571464/pexels-photo-1571464.jpeg?w=800&h=600&auto=format&q=80'
    ],
    description: 'Bright and airy studio apartment in student-friendly Sinchon area. Perfect for Yonsei or Ewha students.',
    amenities: ['WiFi', 'Air Conditioning', 'Washing Machine', 'Microwave', 'Large Windows'],
    contact: 'jung.student@ewha.ac.kr',
    available: true,
    postedBy: 'Jung Minji',
    postedDate: '2024-01-05',
    university: 'Ewha Womans University'
  },
  {
    id: '6',
    title: 'Luxury Apartment in Itaewon',
    location: 'Yongsan-gu, Seoul',
    price: '₩1,500,000/month',
    type: 'apartment',
    images: [
      'https://images.pexels.com/photos/1571472/pexels-photo-1571472.jpeg?w=800&h=600&auto=format&q=80',
      'https://images.pexels.com/photos/1571473/pexels-photo-1571473.jpeg?w=800&h=600&auto=format&q=80'
    ],
    description: 'Premium apartment in international Itaewon district. Perfect for exchange students and international programs.',
    amenities: ['WiFi', 'Air Conditioning', 'Gym', 'Concierge', 'Rooftop Terrace', 'International Community'],
    contact: 'kim.exchange@hufs.ac.kr',
    available: true,
    postedBy: 'Kim Sarah',
    postedDate: '2024-01-03',
    university: 'Hankuk University of Foreign Studies'
  },
  {
    id: '7',
    title: 'Cozy Shared Room in Sillim',
    location: 'Gwanak-gu, Seoul',
    price: '₩400,000/month',
    type: 'room',
    images: [
      'https://images.pexels.com/photos/1571465/pexels-photo-1571465.jpeg?w=800&h=600&auto=format&q=80',
      'https://images.pexels.com/photos/1571466/pexels-photo-1571466.jpeg?w=800&h=600&auto=format&q=80'
    ],
    description: 'Affordable shared room in Sillim-dong. Great for budget-conscious students. Close to multiple universities.',
    amenities: ['WiFi', 'Shared Kitchen', 'Laundry', 'Study Desk', 'Convenient Store Nearby'],
    contact: 'lee.budget@snu.ac.kr',
    available: true,
    postedBy: 'Lee Jiwon',
    postedDate: '2024-01-01',
    university: 'Seoul National University'
  },
  {
    id: '8',
    title: 'Traditional Korean House',
    location: 'Jongno-gu, Seoul',
    price: '₩900,000/month',
    type: 'house',
    images: [
      'https://images.pexels.com/photos/1571469/pexels-photo-1571469.jpeg?w=800&h=600&auto=format&q=80',
      'https://images.pexels.com/photos/1571470/pexels-photo-1571470.jpeg?w=800&h=600&auto=format&q=80'
    ],
    description: 'Experience traditional Korean living in this beautifully maintained hanok. Perfect for cultural immersion.',
    amenities: ['WiFi', 'Traditional Heating', 'Garden', 'Cultural Experience', 'Historic Area'],
    contact: 'park.culture@skku.edu',
    available: true,
    postedBy: 'Park Hyunwoo',
    postedDate: '2023-12-28',
    university: 'Sungkyunkwan University'
  },
  {
    id: '9',
    title: 'Modern Loft in Gangbuk',
    location: 'Gangbuk-gu, Seoul',
    price: '₩850,000/month',
    type: 'studio',
    images: [
      'https://images.pexels.com/photos/1454807/pexels-photo-1454807.jpeg?w=800&h=600&auto=format&q=80',
      'https://images.pexels.com/photos/1571474/pexels-photo-1571474.jpeg?w=800&h=600&auto=format&q=80'
    ],
    description: 'Stylish loft-style studio with high ceilings and modern design. Great for creative students.',
    amenities: ['WiFi', 'High Ceilings', 'Modern Kitchen', 'Art Studio Space', 'Natural Light'],
    contact: 'kim.art@hongik.ac.kr',
    available: true,
    postedBy: 'Kim Taehyung',
    postedDate: '2023-12-25',
    university: 'Hongik University'
  },
  {
    id: '10',
    title: 'Spacious Room in Bundang',
    location: 'Bundang-gu, Seongnam',
    price: '₩650,000/month',
    type: 'room',
    images: [
      'https://images.pexels.com/photos/1571475/pexels-photo-1571475.jpeg?w=800&h=600&auto=format&q=80',
      'https://images.pexels.com/photos/1571476/pexels-photo-1571476.jpeg?w=800&h=600&auto=format&q=80'
    ],
    description: 'Large private room in quiet Bundang area. Perfect for graduate students who need a peaceful study environment.',
    amenities: ['WiFi', 'Private Bathroom', 'Study Area', 'Quiet Neighborhood', 'Parking Available'],
    contact: 'choi.grad@ajou.ac.kr',
    available: true,
    postedBy: 'Choi Seungmin',
    postedDate: '2023-12-22',
    university: 'Ajou University'
  },
  {
    id: '11',
    title: 'Penthouse Studio in Apgujeong',
    location: 'Gangnam-gu, Seoul',
    price: '₩1,800,000/month',
    type: 'studio',
    images: [
      'https://images.pexels.com/photos/1571477/pexels-photo-1571477.jpeg?w=800&h=600&auto=format&q=80',
      'https://images.pexels.com/photos/1571478/pexels-photo-1571478.jpeg?w=800&h=600&auto=format&q=80'
    ],
    description: 'Luxury penthouse studio with panoramic city views. Premium location in fashionable Apgujeong.',
    amenities: ['WiFi', 'City Views', 'Premium Appliances', 'Concierge', 'Valet Parking', 'Rooftop Access'],
    contact: 'lee.luxury@yonsei.ac.kr',
    available: true,
    postedBy: 'Lee Chaeyoung',
    postedDate: '2023-12-20',
    university: 'Yonsei University'
  },
  {
    id: '12',
    title: 'Eco-Friendly House in Mapo',
    location: 'Mapo-gu, Seoul',
    price: '₩700,000/month',
    type: 'house',
    images: [
      'https://images.pexels.com/photos/1571479/pexels-photo-1571479.jpeg?w=800&h=600&auto=format&q=80',
      'https://images.pexels.com/photos/1571480/pexels-photo-1571480.jpeg?w=800&h=600&auto=format&q=80'
    ],
    description: 'Sustainable living in this eco-friendly shared house. Solar panels, recycling systems, and green spaces.',
    amenities: ['WiFi', 'Solar Power', 'Organic Garden', 'Recycling Center', 'Green Community', 'Bike Sharing'],
    contact: 'park.eco@sogang.ac.kr',
    available: true,
    postedBy: 'Park Jiyoung',
    postedDate: '2023-12-18',
    university: 'Sogang University'
  },
  {
    id: '13',
    title: 'Minimalist Studio in Jamsil',
    location: 'Songpa-gu, Seoul',
    price: '₩950,000/month',
    type: 'studio',
    images: [
      'https://images.pexels.com/photos/1571481/pexels-photo-1571481.jpeg?w=800&h=600&auto=format&q=80',
      'https://images.pexels.com/photos/1571482/pexels-photo-1571482.jpeg?w=800&h=600&auto=format&q=80'
    ],
    description: 'Clean, minimalist design studio in modern Jamsil area. Perfect for students who appreciate simplicity.',
    amenities: ['WiFi', 'Minimalist Design', 'Smart Home Features', 'Gym Access', 'Shopping Mall Nearby'],
    contact: 'kim.minimal@konkuk.ac.kr',
    available: true,
    postedBy: 'Kim Dohyun',
    postedDate: '2023-12-15',
    university: 'Konkuk University'
  },
  {
    id: '14',
    title: 'Artist Loft in Seongsu',
    location: 'Seongdong-gu, Seoul',
    price: '₩1,100,000/month',
    type: 'studio',
    images: [
      'https://images.pexels.com/photos/1571483/pexels-photo-1571483.jpeg?w=800&h=600&auto=format&q=80',
      'https://images.pexels.com/photos/1571484/pexels-photo-1571484.jpeg?w=800&h=600&auto=format&q=80'
    ],
    description: 'Creative loft space in trendy Seongsu area. Perfect for art and design students with studio needs.',
    amenities: ['WiFi', 'Art Studio Space', 'High Ceilings', 'Natural Light', 'Creative Community', 'Gallery Access'],
    contact: 'lee.artist@hongik.ac.kr',
    available: true,
    postedBy: 'Lee Soobin',
    postedDate: '2023-12-12',
    university: 'Hongik University'
  },
  {
    id: '15',
    title: 'Riverside Apartment in Banpo',
    location: 'Seocho-gu, Seoul',
    price: '₩1,300,000/month',
    type: 'apartment',
    images: [
      'https://images.pexels.com/photos/1571485/pexels-photo-1571485.jpeg?w=800&h=600&auto=format&q=80',
      'https://images.pexels.com/photos/1571486/pexels-photo-1571486.jpeg?w=800&h=600&auto=format&q=80'
    ],
    description: 'Beautiful apartment with Han River views. Perfect for students who want luxury living with nature access.',
    amenities: ['WiFi', 'River Views', 'Balcony', 'Park Access', 'Jogging Trails', 'Premium Finishes'],
    contact: 'choi.river@snu.ac.kr',
    available: true,
    postedBy: 'Choi Minseo',
    postedDate: '2023-12-10',
    university: 'Seoul National University'
  }
];
