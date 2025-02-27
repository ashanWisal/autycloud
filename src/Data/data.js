import CustomerInformation from "../public/home-images/CustomerInfo.svg";
import LockIcon from "../public/home-images/LockIconSheild.svg";
import ReportDashboard from "../public/home-images/ReportDasshboard.svg";
import ReservationDashboard from "../public/home-images/ReservationDashboard.svg";
import seamlessData from "../public/home-images/SeamlessData.svg";
// import seamlessData from '/home-images/seamlessData.svg';
import ViolationDashboard from "../public/home-images/ViolationDashboard.svg";
export const pricingPlans = [
  {
    id: "free",
    name: "Free",
    subLine: "Best for personal use.",
    monthlyPrice: 0,
    annuallyPrice: 0,
    features: [
      "Dashboard & Stats",
      "Vehicles up to 25",
      "Add 10 Owners",
      "Add 10 Customers",
      "Add 25 Reservations",
    ],
  },
  {
    id: "basic",
    name: "Basic",
    subLine: "Best for individuals.",
    monthlyPrice: 30,
    annuallyPrice: 300,
    features: [
      "Dashboard & Stats",
      "Vehicles up to 100",
      "Add 50 Owners",
      "Add 50 Customers",
      "Add 100 Reservations",
      "Generate Reports",
      "Fine Managements",
    ],
    isPopular: true,
  },
  {
    id: "premium",
    name: "Premium",
    subLine: "For large teams & corporations.",
    monthlyPrice: 99,
    annuallyPrice: 999,
    features: [
      "Vehicles up to 1000",
      "Add Unlimited Owners",
      "Add Unlimited Customers",
      "Add Unlimited Managers",
      "Add Unlimited Reservations",
      "Generate Unlimited Reports",
      "Default Dynamic Contract",
      "Default Insurance Contract",
      "Fine Managements",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    subLine: "Best for business owners.",
    monthlyPrice: null,
    annuallyPrice: null,
    features: ["Open Source Code", "Get Featured on AutyCloud"],
    isContactPlan: true,
  },
];

export const heroSections = [
  {
    id: "heroSection1",
    mainText:
      "Drive Your BusinessForward with Seamless Car Rental Management Software!",
    subText:
      "Grow your car rental business with easy and smart management. Handle bookings, automate tasks, and improve customer service all in one place",
    buttonText: "Bring your business to the best scale 🚀",
    buttonRoute: "https://app.autycloud.com/signup",
    isBtn: true,
    imageSrc: "",
  },
  {
    id: "heroSection2",
    mainText: "Discover Products With the Best Pricing ",
    subText:
      "Select from best plan, ensuring a perfect match. Need more or less? Customize your subscription for a seamless fit!",
    buttonText: "The Best CRM System is Out Now!  🚀",
    buttonRoute: "https://app.autycloud.com/signup",
    isBtn: true,
    imageSrc: "",
  },

  {
    id: "heroSection3",
    mainText: "Reach Out to AutyCloud We're Here for You",
    subText:
      "Have questions or need assistance? We're here to help! Reach out to us for inquiries, bookings, or support, and our team will get back to you as soon as possible.",
    buttonText: "Drive Your Queries to Us",
    buttonRoute: "https://app.autycloud.com/signup",
    isBtn: true,
    imageSrc: "",
  },
];
export const testimonials = [
  {
    quote:
      "I’ve rented cars from various platforms, but Auty Cloud truly stands out. The booking process was incredibly easy, with clear pricing and no hidden fees. The car was in excellent condition, clean, and ready to go when I arrived.",
    name: "Mirana Marci",
    role: "CEO Universal",
    rating: 5,
  },
  {
    quote:
      "Auty Cloud has become my go-to choice for car rentals. The pricing is transparent, and there are no last-minute surprises, which is a big relief. I've used their service multiple times for both short trips and long journeys.",
    name: "Crystal Maiden",
    role: "CEO Easy Car",
    rating: 5,
  },
  {
    quote:
      "One thing I love about Auty Cloud is the variety of cars available. Whether I need a compact car for city driving, an SUV for a family trip, or a luxury car for a special occasion, they always have great options.",
    name: "Dazzle Healer",
    role: "Car User",
    rating: 5,
  },
  {
    quote:
      "I had a last-minute change in my trip and needed to modify my rental period. I was worried about extra charges or complications, but Auty Cloud’s customer support team was amazing! They responded quickly.",
    name: "Hearts of Taras",
    role: "Car User",
    rating: 5,
  },
];

export const SelectAutyCloud = [
  {
    img: ViolationDashboard,
    heading: "Streamlined Fine Management",
    desc: "You can customize the fine management cost, specify recipients (such as law enforcement agencies), upload necessary documents like driving licenses and rental agreements, and keep a comprehensive record of all sent fines. Furthermore, you have the option to generate invoices and include the fine amount in the report.",
    btn1: "Violation tracking",
    btn2: "Fine management",
    btn3: "Seamless integration with invoices",
    btn4: "Invoice management",
  },
  {
    img: ReservationDashboard,
    heading1: "Enhanced Statistics",
    desc1:
      "Analytics that can assist you in making informed and appropriate decisions across various aspects of your business, including reservations, car management, fine handling, and maintenance orders.",
    btn5: "Organise your data",
    btn6: "Enhance custom report",
    btn7: "Store your data in Cloud",
    btn8: "Custom dashboard",
  },
  {
    img: seamlessData,
    heading2: "Seamless Rate Management",
    desc2:
      "Our flexible pricing system makes it incredibly simple to handle rental rates. You can establish and adjust rates based on timeframes, vehicle types, categories, or other specific requirements.",
    btn9: "Set your own price",
    btn10: "Hourly",
    btn11: "Per Day",
    btn12: "Weekly",
    btn13: "Monthly",
  },
];

export const CustomerAccManagement = [
  {
    heading: "Customer Account Management",
    desc: "Store all customer information in one easily accessible system, helping you manage subscriptions, payments, and communication efficiently. Allow customers to manage their own account details and preferences, reducing the workload for your team.",
    btn1: "Manage Customer",
    btn2: "Customer History",
    btn3: "Renters To Customers",
    btn4: "Custom dashboard",
  },
  {
    img: LockIcon,
    heading1: "Protect your business from fraud, without paperwork",
    desc1:
      "Our real-time KYC and risk management tools secure every transaction, keeping your operations safe and compliant.",
    btn5: "Secure Transaction",
    btn6: "Real time KYC",
    btn7: "Risk Management Tool",
    btn8: "Transaction History",
    btn9: "Monthly",
  },
  {
    img: ReportDashboard,
    heading2: "Your Car Rental Business Reports",
    desc2:
      "Create a professional rental Portal with one click or seamlessly embed booking tools into your existing site. Every change in your portal account automatically reflects on your customer-facing platform which is fully white-labelled and reflects your brand.",
    btn10: "Organized Data",
    btn11: "Manage Earnings",
    btn12: "Notes",
    btn13: "Bonds",
    btn14: "Reports",
  },
];
export const CustomerInfo = {
  About: "Customer Information",
  img: CustomerInformation,
  name: "Lance Christensen",
  mail: "lance.christensen@gmail.com",
  phone: "+44 4564 3377",
};

