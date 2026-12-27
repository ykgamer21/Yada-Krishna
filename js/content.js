// ============ YOUR WEBSITE CONTENT ============
// Text, pictures and links for the site. Projects are in projects.js.
//
// STEPS
//  1. Save a backup copy of this file.
//  2. Find the section: each one says which PAGE it belongs to.
//  3. Change only what is inside the "quotes".
//  4. Keep every comma, quote and bracket. A missing one can blank the page.
//  5. Pictures: put them in the assets/images folder ("assets/images/name.png", capitals matter)
//     or paste a full Cloudflare link.
//  6. Save, open the site and check. Then upload to GitHub.
//
// Lines starting with // are notes. The website ignores them.

const SITE = {
  // ----- ALL PAGES: your own font files (optional). "" uses Inter from Google Fonts.
  //       Example: ["700","assets/fonts/Inter-Bold.ttf"]  (number = weight)
  fonts: [ ["300","assets/fonts/Inter Font.ttf"], ["400","assets/fonts/Inter Font.ttf"], ["500","assets/fonts/Inter Font.ttf"], ["600","assets/fonts/Inter Font.ttf"], ["700","assets/fonts/Inter Font.ttf"] ],

  // ----- ALL PAGES: loading screen (first visit and refresh).
  //       on: true shows it, false hides it. media: image/video link, or "" to show text.
  //       seconds: extra time it stays after the page has loaded.
  loader: { size:"220px", background:"", on:true, media:"assets/Loading/Loading Animation.webm", text:"", seconds:4 },

  // ----- 404 PAGE (404.html): shown for a wrong address.
  //       on: false sends the visitor to Home instead.
  notFound: { background:"", on:true, media:"assets/404/404 Animations.webm", title:"", message:"This page doesn’t exist.", button:"Back to Home" },

  // ----- ALL PAGES: section headings and button labels.
  text: { selected:"Selected Work", software:"Core Software", expertise:"Core Expertise", experience:"Work Experience",
    brands:"Brands I’ve Worked With", brandsNote:"I’ve worked throughout my professional career.",
    viewMore:"View more", works:"Works", back:"Back to works", role:"My Role", gallery:"Selected Works" },

  // ----- ALL PAGES: logo in the top bar.
  logo: "assets/Website Logo/YK logo.webp",

  // ----- ALL PAGES: top bar links, as ["Name","page"].
  nav: [["Home","index.html"],["Works","works.html"],["About","about.html"],],

  // ----- ALL PAGES: Resume button. File name or link. "" removes the button.
  resume: "https://drive.google.com/file/d/1HIQPBX8xlPM9NGDn7x04mQhjIvP6loZ0/view?usp=drive_link",

  // ----- HOME, first screen: the two big words.
  hero: ["MOTION","DESIGNER"],

  // ----- HOME, first screen: icons in the small toolbar.
  toolbar: ["assets/Tool Bar/Tool Bar Home Icon.png","assets/Tool Bar/Tool Bar Selection Icon.png","assets/Tool Bar/Tool Bar Move Icon.png","assets/Tool Bar/Tool Bar Zoom Icon.png","assets/Tool Bar/Tool Bar Rotate Icon.png","assets/Tool Bar/Tool Bar Camera Icon.png","assets/Tool Bar/Tool Bar Select move Icon.png","assets/Tool Bar/Tool Bar Text Icon.png","assets/Tool Bar/Tool Bar Pentool Icon.png","assets/Tool Bar/Tool Bar Puppet Icon.png",],


  // ----- HOME, Core Software: icons.
  software: ["assets/Software Icons/Adobe Audition Icon.png","assets/Software Icons/After Effects Icon.png","assets/Software Icons/Blender Icon.png","assets/Software Icons/DaVinci Resolve Icon.png","assets/Software Icons/Illustrator Icon.png","assets/Software Icons/Photoshop Icon.png","assets/Software Icons/Premiere Pro Icon.png","assets/Software Icons/Substance Painter Icon.png",],

  // ----- HOME, Core Expertise: scrolling words.
  expertise: ["Motion Graphics Designer","Video Editing","Sound Design","Color Grading","3D Artist","Graphic Design"],

  // ----- HOME, Work Experience: one line per job.
  experience: [
    { logo:"assets/Work Experience/Untitled Desing Studio Logo.webp", name:"Untitled", role:"Motion Graphics Designer", type:"Full Time", years:"2025-Present" },
    { logo:"assets/Work Experience/WTB Logo.webp", name:"White Thoughts", role:"Motion Graphics Designer | 3D Artist", type:"Full Time", years:"2023-2025" },
    { logo:"assets/Work Experience/M&M Logo.webp", name:"Marks & Methods", role:"3D Artist", type:"Internship", years:"2021-2023" },
  ],

  // ----- HOME, Brands: top row, as ["logo","name"].
  brandsRow1: [["assets/Cilent Logos/Row1/TSRTC Logo.webp","TSRTC"],["assets/Cilent Logos/Row1/Credai Logo.webp","Credai"],["assets/Cilent Logos/Row1/Anurag University Logo.webp","Anurag University"],["assets/Cilent Logos/Row1/Sneha Fresh Chicken Logo.webp","Sneha Fresh Chicken"],
    ["assets/Cilent Logos/Row1/Ameenji Logo.webp","Ameenji"],["assets/Cilent Logos/Row1/Ragava Logo.webp","Ragava"],["assets/Cilent Logos/Row1/Nirah Logo.webp","Nirah"],["assets/Cilent Logos/Row1/Hare Krishna Logo.webp","Hare Krishna"],
    ["assets/Cilent Logos/Row1/PrakashArts Logo.webp","PrakashArts"],["assets/Cilent Logos/Row1/Taruni Logo.webp","Taruni"],["assets/Cilent Logos/Row1/Lake City Logo.webp","Lake City"],["assets/Cilent Logos/Row1/CSR Estates Logo.webp","CSR Estates"],
    ["assets/Cilent Logos/Row1/Prosperiti Homes Logo.webp","Prosperiti Homes"],["assets/Cilent Logos/Row1/Sindhu Hospitals Logo.webp","Sindhu Hospitals"],["assets/Cilent Logos/Row1/Copil Logo.webp","Copil"],["assets/Cilent Logos/Row1/Johnson Grammar School Logo.webp","Johnson Grammar School"],
    ["assets/Cilent Logos/Row1/Jyothi Exports Logo.webp","Jyothi Exports"],["assets/Cilent Logos/Row1/Dream Valley Group Logo.webp","Dream Valley Group"],["assets/Cilent Logos/Row1/Medone Hospitals Logo.webp","Medone Hospitals"],["assets/Cilent Logos/Row1/Kiwo Logo.webp","Kiwo"],
    ["assets/Cilent Logos/Row1/Bonsai Housing Logo.webp","Bonsai Housing"],["assets/Cilent Logos/Row1/Abhi Eggs Logo.webp","Abhi Eggs"],["assets/Cilent Logos/Row1/Coromandel Logo.webp","Coromandel"],["assets/Cilent Logos/Row1/FWD Logo.webp","FWD"],
    ["assets/Cilent Logos/Row1/XEMX Logo.webp","XEMX"],["assets/Cilent Logos/Row1/Furniture World Logo.webp","Furniture World"],["assets/Cilent Logos/Row1/POP Potions of Paradise Logo.webp","POP Potions of Paradise"],["assets/Cilent Logos/Row1/Syuti Logo.webp","Syuti"],
    ["assets/Cilent Logos/Row1/Million Plast Logo.webp","Million Plast"],["assets/Cilent Logos/Row1/Ideazmeet Logo.webp","Ideazmeet"],],

  // ----- HOME, Brands: bottom row (scrolls the other way).
  brandsRow2: [["assets/Cilent Logos/Row2/Iiris by Raghava Logo.webp","Iiris by Raghava"],["assets/Cilent Logos/Row2/Razr Logo.webp","Razr"],["assets/Cilent Logos/Row2/Lavian Logo.webp","Lavian"],["assets/Cilent Logos/Row2/Sneha Elevator Logo.webp","Sneha Elevator"],
    ["assets/Cilent Logos/Row2/Sukhibhava Logo.webp","Sukhibhava"],["assets/Cilent Logos/Row2/Sneha Deepam Oil Logo.webp","Sneha Deepam Oil"],["assets/Cilent Logos/Row2/InWhite Dental Logo.webp","InWhite Dental"],["assets/Cilent Logos/Row2/Vian Properties Logo.webp","Vian Properties"],
    ["assets/Cilent Logos/Row2/Grit & Flair Logo.webp","Grit & Flair"],["assets/Cilent Logos/Row2/Mana Ganuga Logo.webp","Mana Ganuga"],["assets/Cilent Logos/Row2/Play Panda Logo.webp","Play Panda"],["assets/Cilent Logos/Row2/Hassus Logo.webp","Hassus"],
    ["assets/Cilent Logos/Row2/Markup Logo.webp","Markup"],["assets/Cilent Logos/Row2/MeatJoy Logo.webp","MeatJoy"],["assets/Cilent Logos/Row2/Square Logo.webp","Square"],["assets/Cilent Logos/Row2/House of Vellala by Praballika Logo.webp","House of Vellala by Praballika"],
    ["assets/Cilent Logos/Row2/Jewellery by Nikitha Logo.webp","Jewellery by Nikitha"],["assets/Cilent Logos/Row2/Andoorhi Logo.webp","Andoorhi"],["assets/Cilent Logos/Row2/2080 Logo.webp","2080"],["assets/Cilent Logos/Row2/Adbeets Logo.webp","Adbeets"],
    ["assets/Cilent Logos/Row2/Alpha Curves Logo.webp","Alpha Curves"],["assets/Cilent Logos/Row2/DNJ Logo.webp","DNJ"],["assets/Cilent Logos/Row2/Ikshara Logo.webp","Ikshara"],["assets/Cilent Logos/Row2/Trylo Logo.webp","Trylo"],
    ["assets/Cilent Logos/Row2/Nudje ai Logo.webp","Nudje ai"],["assets/Cilent Logos/Row2/Idaa Restuarant Logo.webp","Idaa Restuarant"],["assets/Cilent Logos/Row2/Arugu Logo.webp","Arugu"],],

  // ----- ABOUT page: headline, bio, numbers, contacts, social icons, photo.
  //       headline is dark text, highlight is the blue part after it.
  about: {
    headline:"I'm Yada Krishna, a motion designer bringing", highlight:"designs to life through motion.",
    bio:"I started as a 3D Artist in 2021 and moved into motion graphics in 2023. Since then, I've worked across logo animations, SaaS animations, social media content, video editing, and 3D, mainly for branding and advertising agencies. Currently working at Untitled Design Studio in Hyderabad.",
    stats:[["3+","Years of experience"],["80+","Brand Experiences"]],
    email:"palabindalayadakrishna@gmail.com", phone:"9966120909",
    socials:[["Instagram","assets/Social Media/Instagram Icon.webp","https://www.instagram.com/yadakrishna21/"],["LinkedIn","assets/Social Media/Linkedin Icon.webp","https://www.google.com/goto?url=CAESZAHEIkXXzbmfiptgWTKUjs6H8BDEJbL4bmBvn0XsV-uaEn1Mzqa1I_2irtJOlBI39n9u8quqLD5m0DKUejkel3QSSFMMZhsEBHqTJf6ArNAFQP7zj4wZvMoLNN3P3_mUySOA-8Y"]],
    photo:"assets/About/YK Photo.png"
  },

  // ----- ALL PAGES, footer: big name.
  footerName: "YADA KRISHNA",

  // ----- ALL PAGES, footer: copyright line.
  copyright: "© 2026 — PALABINDALA YADA KRISHNA All Rights Reserved.",

  // ----- ALL PAGES, footer: location.
  city: "Hyderabad, India."
};
