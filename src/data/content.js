/**
 * Every string, image and contact detail on the page lives here.
 * Components read from this file and hold no copy of their own, so the whole
 * site can be rebranded without opening a single component.
 */

import {
  Activity,
  Ambulance,
  Award,
  Baby,
  Bone,
  Brain,
  CalendarPlus,
  Clock,
  HeartHandshake,
  HeartPulse,
  Mail,
  MapPin,
  Phone,
  PhoneCall,
  Radiation,
  ShieldCheck,
  Smile,
  Stethoscope,
  Syringe,
  UserRound,
  UsersRound,
} from "lucide-react";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
} from "../components/ui/SocialIcons.jsx";

/* Unsplash delivers a resized, auto-formatted copy of the photo at this width.
   Pass h as well where the frame is portrait, so the crop is done server-side
   instead of by object-cover throwing away half the pixels. */
const img = (id, w = 1200, h) =>
  `https://images.unsplash.com/${id}?w=${w}${h ? `&h=${h}` : ""}&q=80&auto=format&fit=crop`;

export const site = {
  name: "Tanha Health Care",
  nameLines: ["Tanha", "Health Care"],
  tagline: "Compassionate care, closer to you.",
};

export const contact = {
  emergency: { label: "Emergency Number", value: "+880 1712-345 678", href: "tel:+8801712345678" },
  email: { label: "Support Email", value: "info@tanhahealthcare.com", href: "mailto:info@tanhahealthcare.com" },
  address: { label: "Visit Us On", value: "House 42, Road 11, Banani, Dhaka 1213" },
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Doctors", href: "#doctors" },
  { label: "Departments", href: "#departments" },
  { label: "Others", href: "#gallery" },
];

/* ——— 3 · Hero ——— */

export const heroSlides = [
  {
    kicker: "Welcome to Tanha Health Care",
    titleLines: ["Get the Care you", "Need & Faster."],
    body: "Discover the heart behind our care. At our core we are a compassionate community of specialists, dedicated to guiding every patient toward better health.",
    image: {
      src: img("photo-1631815589968-fdb09a223b1e", 1200, 1400),
      alt: "A nurse checking a patient's blood pressure in a bright clinic",
    },
  },
  {
    kicker: "Emergency & Critical Care",
    titleLines: ["Expert Hands,", "Around the Clock."],
    body: "Our emergency and critical care teams never close. Whatever the hour, a consultant-led team is ready to assess, stabilise and treat you without delay.",
    image: {
      src: img("photo-1666214280557-f1b5022eb634", 1200, 1400),
      alt: "Two specialists reviewing diagnostic scans on screen",
    },
  },
  {
    kicker: "Imaging & Pathology",
    titleLines: ["Advanced Diagnostics,", "Clear Answers."],
    body: "From digital imaging to a fully accredited pathology lab, we return accurate results quickly — so treatment can begin while it still makes the most difference.",
    image: {
      src: img("photo-1550831107-1553da8c8464", 1200, 1400),
      alt: "A surgical team at work in an operating theatre",
    },
  },
];

/* the two cards that float over the hero photograph */
export const heroBadges = [
  { icon: Ambulance, value: "24/7", label: "Emergency Care" },
  { icon: UsersRound, value: "15k+", label: "Patients Treated" },
];

export const heroChecks = [
  "A World of Comprehensive Care",
  "Warm and Welcoming Environment",
  "Patient-Centered Care",
  "Cutting-Edge Technology",
];

/* ——— 4 · Feature cards ——— */

export const features = [
  {
    icon: Stethoscope,
    title: "Find a Doctors",
    body: "Our medical team is dedicated to excellence, offering a broad range of services from preventive care through to routine checkups.",
    link: { label: "View All Doctors", href: "#doctors" },
  },
  {
    icon: PhoneCall,
    title: "24/7 Hours Support",
    body: "We are committed to delivering exceptional healthcare services, tailored to meet the needs of every patient who comes to us.",
    link: { label: "Contact Us", href: "#contact" },
  },
  {
    icon: CalendarPlus,
    title: "Book an Appointments",
    body: "With a focus on compassionate, personalised care where patients feel valued, respected and well informed about their health.",
    link: { label: "Request An Appointment", href: "#contact" },
  },
];

/* ——— 5 · Who We Are ——— */

export const whoWeAre = {
  kicker: "Who We Are",
  title: ["We Provide Finest Patient's", "Care & Amenities"],
  body: "Embrace a world of comprehensive healthcare where your well-being takes centre stage. At Tanha Health Care we are dedicated to providing treatment that is as thorough as it is kind.",
  image: {
    src: img("photo-1631217868264-e5b90bb7e133", 900),
    alt: "A doctor talking through test results with a patient",
  },
  checks: [
    "A World of Comprehensive Care",
    "Warm and Welcoming Environment",
    "Patient-Centered Care",
    "Cutting-Edge Technology",
    "Comprehensive Care",
    "Specialty Medicine with Compassion",
  ],
  pillars: [
    {
      icon: ShieldCheck,
      title: "Professional & Trustworthy",
      body: "Good medical professionals uphold high personal and professional standards of conduct.",
    },
    {
      icon: HeartHandshake,
      title: "Warm & Reassuring",
      body: "We have found that having a doctor who is warm and reassuring genuinely improves your health.",
    },
  ],
};

/* ——— 6 · Departments ——— */

export const departments = {
  kicker: "Our Services",
  title: ["We Serve In Different Areas For", "Our Patients"],
  items: [
    { icon: Stethoscope, name: "Medicine & Nephrology", body: "Our consultants run daily clinics in this department and admit directly from A&E." },
    { icon: HeartPulse, name: "Cardiology", body: "Our doctors are available in this department for diagnostics, stenting and follow-up." },
    { icon: Syringe, name: "Liver Surgery", body: "Our doctors are available in this department for hepatobiliary and transplant work." },
    { icon: Radiation, name: "Radiation Therapy", body: "Our doctors are available in this department for planned and palliative radiotherapy." },
    { icon: Bone, name: "Orthopaedics", body: "Our doctors are available in this department for fractures, joints and sports injury." },
    { icon: Brain, name: "Neurology Science", body: "Our doctors are available in this department for stroke, epilepsy and nerve disorders." },
    { icon: Smile, name: "Dental Care", body: "Our doctors are available in this department for restorative, cosmetic and oral surgery." },
    { icon: Baby, name: "Pediatric Specialist", body: "Our doctors are available in this department for newborn, child and adolescent care." },
  ],
  cta: { label: "More Services", href: "#departments" },
};

/* ——— 7 · Why Choose Us ——— */

export const whyChooseUs = {
  kicker: "Why Choose Us",
  title: ["Professional Medical Network With", "Large Directory Listings"],
  body: "With a focus on compassionate care and personalised treatment, we bring together the specialists, equipment and follow-up that recovery actually depends on.",
  image: {
    src: img("photo-1581056771107-24ca5f033842", 900),
    alt: "A doctor sitting with an elderly patient at her bedside",
  },
  badge: { value: "20+", unit: "Years", label: "Experience", icon: Award },
  points: [
    { icon: Activity, title: "Qualified Doctors", body: "Every consultant is board certified and reviewed against our own standards of care." },
    { icon: ShieldCheck, title: "Trusted Treatment", body: "We build treatment plans around evidence, and explain each step before we begin." },
    { icon: Stethoscope, title: "Medical & Surgical Services", body: "Fourteen departments under one roof, from routine checkups to complex surgery." },
    { icon: UserRound, title: "Highly Professional Staff", body: "Nurses, technicians and support staff trained to make a hard day a little easier." },
  ],
  cta: { label: "Explore More", href: "#about" },
  link: { label: "Book An Appointment", href: "#contact" },
};

/* ——— 8 · Doctors ——— */

export const doctors = {
  kicker: "Our Doctors",
  title: ["Our Experts", "Our Doctors", "For The Patients"],
  tabs: ["All Specialists", "Dental", "Medicine", "Liver Surgery", "Skin Specialist", "Others"],
  cta: { label: "More Doctors", href: "#doctors" },
  list: [
    {
      name: "Dr. Imran Chowdhury",
      credentials: "MBBS, FCPS, MD",
      specialty: "Internal Medicine",
      tab: "Medicine",
      image: { src: img("photo-1637059824899-a441006a6875", 500), alt: "Portrait of Dr. Imran Chowdhury" },
    },
    {
      name: "Dr. Farhana Rahman",
      credentials: "MBBS, FCPS, MD",
      specialty: "Cardiologist",
      tab: "Medicine",
      image: { src: img("photo-1643297654416-05795d62e39c", 500), alt: "Portrait of Dr. Farhana Rahman" },
    },
    {
      name: "Dr. Nusrat Jahan",
      credentials: "BDS, FCPS",
      specialty: "Dental Surgeon",
      tab: "Dental",
      image: { src: img("photo-1594824476967-48c8b964273f", 500), alt: "Portrait of Dr. Nusrat Jahan" },
    },
    {
      name: "Dr. Rezaul Karim",
      credentials: "BDS, MS",
      specialty: "Orthodontist",
      tab: "Dental",
      image: { src: img("photo-1612349317150-e413f6a5b16d", 500), alt: "Portrait of Dr. Rezaul Karim" },
    },
    {
      name: "Dr. Ashiqur Rahman",
      credentials: "MBBS, FCPS, MS",
      specialty: "Hepatobiliary Surgeon",
      tab: "Liver Surgery",
      image: { src: img("photo-1612531386530-97286d97c2d2", 500), alt: "Portrait of Dr. Ashiqur Rahman" },
    },
    {
      name: "Dr. Tahmina Akter",
      credentials: "MBBS, DDV",
      specialty: "Dermatologist",
      tab: "Skin Specialist",
      image: { src: img("photo-1651008376811-b90baee60c1f", 500), alt: "Portrait of Dr. Tahmina Akter" },
    },
    {
      name: "Dr. Kamrul Hasan",
      credentials: "MBBS, FCPS, MD",
      specialty: "Neurologist",
      tab: "Others",
      image: { src: img("photo-1622253692010-333f2da6031d", 500), alt: "Portrait of Dr. Kamrul Hasan" },
    },
    {
      name: "Dr. Sadia Islam",
      credentials: "MBBS, FCPS",
      specialty: "Paediatrician",
      tab: "Others",
      image: { src: img("photo-1559839734-2b71ea197ec2", 500), alt: "Portrait of Dr. Sadia Islam" },
    },
  ],
};

/* ——— 9 · Gallery ——— */

export const gallery = {
  title: ["Experience excellence", "in medical care"],
  panels: [
    { label: "Laboratory", image: { src: img("photo-1579154204601-01588f351e67", 800), alt: "Technicians working in the pathology laboratory" } },
    { label: "Operation Theatre", image: { src: img("photo-1516549655169-df83a0774514", 800), alt: "A prepared operating theatre" } },
    { label: "Patient Ward", image: { src: img("photo-1538108149393-fbbd81895907", 800), alt: "A clean, light-filled patient ward" } },
    { label: "Surgical Care", image: { src: img("photo-1551190822-a9333d879b1f", 800), alt: "Surgeons operating under theatre lights" } },
    { label: "Reception & Care", image: { src: img("photo-1519494026892-80bbd2d6fd0d", 800), alt: "The main hospital reception desk" } },
    { label: "Dental Suite", image: { src: img("photo-1629909613654-28e377c37b09", 800), alt: "A modern dental treatment suite" } },
  ],
};

/* ——— 10 · Footer ——— */

export const footer = {
  blurb:
    "A multi-specialty hospital in Dhaka, built around one idea — that good medicine and genuine kindness belong in the same room.",
  columns: [
    {
      title: "Quick Links",
      links: [
        { label: "About Us", href: "#about" },
        { label: "Our Doctors", href: "#doctors" },
        { label: "Departments", href: "#departments" },
        { label: "Facilities", href: "#gallery" },
        { label: "Careers", href: "#contact" },
      ],
    },
    {
      title: "Departments",
      links: [
        { label: "Medicine & Nephrology", href: "#departments" },
        { label: "Cardiology", href: "#departments" },
        { label: "Neurology Science", href: "#departments" },
        { label: "Orthopaedics", href: "#departments" },
        { label: "Dental Care", href: "#departments" },
      ],
    },
  ],
  hours: [
    { day: "Mon — Thu", time: "8:00 AM — 9:00 PM" },
    { day: "Fri — Sat", time: "9:00 AM — 6:00 PM" },
    { day: "Emergency", time: "Open 24 hours" },
  ],
  contactIcons: { phone: Phone, mail: Mail, pin: MapPin, clock: Clock },
  social: [
    { label: "Facebook", icon: Facebook, href: "#" },
    { label: "Twitter", icon: Twitter, href: "#" },
    { label: "Instagram", icon: Instagram, href: "#" },
    { label: "LinkedIn", icon: Linkedin, href: "#" },
    { label: "YouTube", icon: Youtube, href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};
