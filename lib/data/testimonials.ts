export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  designation: string;
  company: string;
  rating: number;
  industry: 'Real Estate' | 'E-Commerce';
  avatarInitials: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: 'Karma Globals transformed our digital launch strategy. For our luxury residential project, they engineered a hyper-targeted lead generation campaign that yielded highly qualified ultra-HNW buyers. Their AI-driven approach and instant WhatsApp CRM routing meant our sales team was calling warm leads within seconds. We sold out our first phase in record time. They are, without a doubt, India\'s best real estate marketing agency.',
    name: 'Siddharth Gulshan',
    designation: 'Director of Marketing',
    company: 'Gulshan Dynasty',
    rating: 5,
    industry: 'Real Estate',
    avatarInitials: 'SG'
  },
  {
    id: '2',
    quote: 'Scaling a premium D2C brand in India is incredibly tough due to high cart abandonment and rising acquisition costs. Rahul Dubey and his team completely restructured our Meta and Google campaigns. Their custom WhatsApp checkout recovery flow alone recovered 22% of our lost sales. In less than six months, our monthly revenue scaled from scratch to over ₹45L at a highly profitable 4.2x ROAS. They don\'t just run ads; they engineer growth.',
    name: 'Ananya Sharma',
    designation: 'Co-Founder & CEO',
    company: 'VogueVibe India',
    rating: 5,
    industry: 'E-Commerce',
    avatarInitials: 'AS'
  },
  {
    id: '3',
    quote: 'We partnered with Karma Globals for our premium commercial retail project launch. Their multi-channel strategy—combining Google Search intent with Taboola native ads and national news PR—gave us immense market presence in Noida. Through their digital PR network, we got featured in Times of India and Forbes, which instantly built trust. We received over 3,000 high-intent inquiries and booked over 1,200 site visits. Highly recommended!',
    name: 'Rakesh Mahajan',
    designation: 'VP of Sales',
    company: 'Mahagun Group',
    rating: 5,
    industry: 'Real Estate',
    avatarInitials: 'RM'
  },
  {
    id: '4',
    quote: 'As a wellness D2C brand with high-ticket products, direct-to-consumer sales were always a struggle. Karma Globals designed an exceptional video education funnel on Meta and optimized our Google Shopping feeds. Their exit-intent popups and email automation flows captured and converted high-value customers. We managed a ₹15L ad budget with them, achieving a 3.8x ROAS. Their data-first reporting is incredibly transparent.',
    name: 'Dr. Kabir Dev',
    designation: 'Founder',
    company: 'Restora Wellness',
    rating: 5,
    industry: 'E-Commerce',
    avatarInitials: 'KD'
  }
];
