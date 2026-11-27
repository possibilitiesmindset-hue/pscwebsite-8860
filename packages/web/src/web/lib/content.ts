const schoolName = "Precious School Complex";
const schoolAddress = ["9 Precious Street", "Sebrepor", "Greater Accra Region, Ghana"];
const mapDestination = encodeURIComponent(`${schoolName}, ${schoolAddress.join(", ")}`);
const mapPlaceId = "ChIJ8-k_Cx2A3w8RYDus4-E_pJE";

export const SCHOOL = {
  name: schoolName,
  motto: "In God We Trust",
  tagline: "Nurturing Excellence for a Brighter Future",
  phone: "+233 24 672 6594",
  phoneHref: "tel:+233246726594",
  whatsapp: "https://wa.me/233246726594",
  facebook: "https://www.facebook.com/PSCGH/",
  address: schoolAddress,
  hours: "Monday – Friday · 7:00 am – 4:00 pm",
  mapEmbedUrl: `https://www.google.com/maps?q=${mapDestination}&output=embed`,
  mapPlaceUrl: `https://www.google.com/maps/search/?api=1&query=${mapDestination}&query_place_id=${mapPlaceId}`,
  mapDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${mapDestination}&destination_place_id=${mapPlaceId}`,
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics" },
  { href: "/admissions", label: "Admissions" },
  { href: "/facilities", label: "Facilities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news", label: "News & Events" },
  { href: "/contact", label: "Contact" },
];

function schoolPhoto(file: string, alt: string) {
  return { src: `/images/school/${file}.webp`, alt };
}

export const SCHOOL_PHOTOS = {
  courtyard: schoolPhoto("courtyard-wide", "View across the school courtyard and its colourful walkways"),
  balconies: schoolPhoto("courtyard-balconies", "Pupils looking out over the school courtyard from the balconies"),
  classroom: schoolPhoto("classroom-smiles", "Young pupils holding pencils and papers in a classroom"),
  writing: schoolPhoto("classroom-writing", "Pupils writing at desks in a brightly coloured classroom"),
  pencils: schoolPhoto("classroom-pencils", "Two pupils practising writing with yellow pencils"),
  group: schoolPhoto("school-group", "Pupils in blue shirts and adults posing for a group photo at school"),
  gathering: schoolPhoto("school-gathering", "Pupils and adults gathered under the school's covered walkway"),
  ict: schoolPhoto("ict-lab", "A row of desktop computers and chairs in the ICT lab"),
  tables: schoolPhoto("early-years-tables", "Colourful child-sized tables and chairs in an early-years classroom"),
  earlyYears: schoolPhoto("early-years-room", "Early-years classroom with child-sized furniture, cubbies and wall displays"),
};

type SchoolPhoto = ReturnType<typeof schoolPhoto>;

export type Stage = {
  id: string;
  name: string;
  ages: string;
  image: SchoolPhoto;
  summary: string;
  focus: string[];
};

export const STAGES: Stage[] = [
  {
    id: "creche",
    name: "Creche",
    ages: "Ages 1 – 2",
    image: SCHOOL_PHOTOS.earlyYears,
    summary:
      "A safe, loving home-away-from-home where our youngest learners are cuddled, fed, rested and gently introduced to play, songs and simple prayers.",
    focus: ["Sensory & free play", "Language through songs and rhymes", "Healthy routines & nap time", "Close caregiver attention"],
  },
  {
    id: "nursery",
    name: "Nursery",
    ages: "Ages 2 – 4",
    image: SCHOOL_PHOTOS.classroom,
    summary:
      "Curiosity becomes confidence. Children explore letters, numbers, colours and shapes through stories, movement and guided discovery.",
    focus: ["Early literacy & phonics", "Number sense", "Fine & gross motor skills", "Bible stories & good manners"],
  },
  {
    id: "kg",
    name: "Kindergarten",
    ages: "KG 1 – KG 2 · Ages 4 – 6",
    image: SCHOOL_PHOTOS.pencils,
    summary:
      "A joyful, play-based bridge to formal schooling — building reading readiness, creativity and the social skills to thrive in Primary.",
    focus: ["Reading & writing readiness", "Creative arts & music", "Our World & Our People", "Teamwork and self-care"],
  },
  {
    id: "primary",
    name: "Primary",
    ages: "Basic 1 – 6 · Ages 6 – 12",
    image: SCHOOL_PHOTOS.writing,
    summary:
      "Strong foundations in English, Mathematics and Science, delivered through the GES Standards-Based Curriculum with hands-on projects and character formation.",
    focus: ["English, Maths & Science", "ICT & Computing", "Ghanaian Language & French", "Religious & Moral Education"],
  },
  {
    id: "jhs",
    name: "Junior High School",
    ages: "JHS 1 – 3 · Ages 12 – 15",
    image: SCHOOL_PHOTOS.ict,
    summary:
      "Focused, disciplined preparation for the BECE and for life — with mentoring, leadership roles and career guidance under the Common Core Programme.",
    focus: ["Intensive BECE preparation", "Computing & Career Technology", "Leadership & clubs", "Mentoring and guidance"],
  },
];

export const VALUES = [
  { title: "Faith", text: "We trust God in all things and teach children to pray, to love and to serve." },
  { title: "Excellence", text: "We set high standards and support every child to reach them — step by step." },
  { title: "Discipline", text: "Respect, punctuality and self-control shape strong, dependable character." },
  { title: "Care", text: "Every child is known by name, safe in our hands and celebrated for who they are." },
  { title: "Integrity", text: "We tell the truth, keep our word and do what is right, even when no one is watching." },
];

export const WHY = [
  { title: "Christ-centred foundation", text: "Daily devotion, Bible knowledge and values woven through every lesson." },
  { title: "Caring, qualified teachers", text: "Trained educators who know each child and partner closely with parents." },
  { title: "Small, focused classes", text: "Room for individual attention, encouragement and timely feedback." },
  { title: "Strong academic results", text: "Structured teaching and steady assessment from Creche through BECE." },
  { title: "Safe, nurturing campus", text: "A secure, clean and welcoming environment in the heart of Sebrepor." },
  { title: "Whole-child development", text: "Sports, music, culture, ICT and clubs that grow confidence and talent." },
];

export const TESTIMONIALS = [
  {
    quote:
      "My daughter started in Creche and is now in Basic 3. The teachers genuinely care — she reads confidently, prays before meals and loves going to school every morning.",
    name: "Mrs. Akosua M.",
    role: "Parent, Primary",
  },
  {
    quote:
      "What stands out is the discipline and the warmth together. My son's JHS teachers kept me updated every week and pushed him to give his best for the BECE.",
    name: "Mr. Kwame A.",
    role: "Parent, JHS",
  },
  {
    quote:
      "We moved to Sebrepor and were looking for a school with good values. Precious has given our twins a strong start and a love for learning.",
    name: "Mr. & Mrs. Tetteh",
    role: "Parents, Kindergarten",
  },
];

export type NewsItem = {
  date: string;
  day: string;
  month: string;
  category: string;
  title: string;
  excerpt: string;
};

export const NEWS: NewsItem[] = [
  {
    date: "2026-10-16",
    day: "16",
    month: "Oct",
    category: "Event",
    title: "Open Day for Prospective Families",
    excerpt: "Tour our classrooms, meet our teachers and see a typical school day at Precious. All families welcome — no appointment needed.",
  },
  {
    date: "2026-11-06",
    day: "06",
    month: "Nov",
    category: "Sports",
    title: "Inter-House Sports Festival",
    excerpt: "Our four houses compete in races, relays and fun games. Parents are invited to cheer from 8:00 am on the school field.",
  },
  {
    date: "2026-12-11",
    day: "11",
    month: "Dec",
    category: "Celebration",
    title: "Christmas Carols & Nativity",
    excerpt: "An evening of carols, the Nativity play by our KG pupils and thanksgiving as we close the first term together.",
  },
  {
    date: "2026-09-22",
    day: "22",
    month: "Sep",
    category: "Academics",
    title: "New ICT Lab Opens for Primary & JHS",
    excerpt: "Pupils now enjoy weekly hands-on computing lessons in our refreshed lab, building digital skills for the future.",
  },
  {
    date: "2026-07-24",
    day: "24",
    month: "Jul",
    category: "Celebration",
    title: "KG 2 Graduation & Speech Day",
    excerpt: "We celebrated our KG 2 graduands as they stepped into Primary — a joyful morning of songs, recitals and prizes.",
  },
  {
    date: "2026-06-12",
    day: "12",
    month: "Jun",
    category: "Culture",
    title: "Cultural Day: Celebrating Ghana",
    excerpt: "Drumming, dancing, poetry and traditional dishes as pupils showcased the rich heritage of Ghana's regions.",
  },
];

export type GalleryItem = SchoolPhoto & { category: string; tall?: boolean };

export const GALLERY: GalleryItem[] = [
  { ...SCHOOL_PHOTOS.balconies, category: "Campus Life" },
  { ...SCHOOL_PHOTOS.classroom, category: "Classroom", tall: true },
  { ...SCHOOL_PHOTOS.group, category: "Community" },
  { ...SCHOOL_PHOTOS.earlyYears, category: "Facilities" },
  { ...SCHOOL_PHOTOS.pencils, category: "Classroom" },
  { ...SCHOOL_PHOTOS.ict, category: "Facilities", tall: true },
  { ...SCHOOL_PHOTOS.gathering, category: "Community" },
  { ...SCHOOL_PHOTOS.writing, category: "Classroom" },
  { ...SCHOOL_PHOTOS.tables, category: "Facilities" },
  { ...SCHOOL_PHOTOS.courtyard, category: "Campus Life" },
];

type Facility = { title: string; text: string; image?: SchoolPhoto; icon?: "book" | "sport" | "music" };

export const FACILITIES: Facility[] = [
  { title: "Bright Classrooms", text: "Airy, well-lit classrooms with age-appropriate furniture and learning displays.", image: SCHOOL_PHOTOS.writing },
  { title: "ICT Laboratory", text: "Modern computers for hands-on Computing lessons from Primary through JHS.", image: SCHOOL_PHOTOS.ict },
  { title: "Creche & Early-Years Rooms", text: "Soft, safe play spaces with nap areas designed just for our youngest learners.", image: SCHOOL_PHOTOS.earlyYears },
  { title: "Library & Reading Corner", text: "A growing collection of storybooks and references that build a love for reading.", icon: "book" },
  { title: "Sports Field", text: "Open grounds for P.E., athletics, football and our annual inter-house sports.", icon: "sport" },
  { title: "Music & Cultural Arts", text: "Drums, xylophones and creative spaces for music, dance and the arts.", icon: "music" },
];
