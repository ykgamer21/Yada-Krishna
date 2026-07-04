// Centralized Content Configuration for Yada Krishna Portfolio
// Edit this file to add/remove pages, change text, swap images, or update links.

window.portfolioContent = {
  // Global Header Configuration
  header: {
    logoText: "YK",
    // To use an image for the logo, set logoImage to the path (e.g. "assets/logos/my-logo.png")
    // If null, the text logo "YK" will be styled and rendered instead.
    logoImage: "assets/logos/YK-Logo.png",
    navItems: [
      { name: "Home", path: "#/" },
      { name: "Works", path: "#/works" },
      { name: "About", path: "#/about" },
      { name: "Resume", path: "https://drive.google.com/file/d/1d3CgsE36irkgQASfZw8nOvcT3dUO-WTu/view", external: true }
    ]
  },
  
  // Loader Configuration
  loader: {
    enabled: true,                                               // Set to false to disable the loading screen completely
    videoSrc: "assets/Loading Animation/Loading Animation.webm", // Path to your loader animation video
    displayDuration: 4000                                        // Time in milliseconds before the loader fades out
  },
  
  // Maintenance Page Configuration
  maintenance: {
    enabled: false,                                              // Set to true to enable the maintenance screen, false to disable
    logoImage: "assets/images/YK-Logo.png",                      // Path to your maintenance logo
    statusText: "We're crafting new visuals behind the scenes",                        // Message for typewriter animation
    copyright: "© 2026 Portfolio - Yada Krishna. All rights reserved." // Copyright text
  },
  
  // 404 Page Configuration
  notFound: {
    videoSrc: "assets/404 Animation/404 Animation.webm",         // Path to your 404 animation video
    statusText: "This Layer Doesn't Exist",                      // Message for typewriter animation
    buttonText: "Return to Home",                                // Text on the redirect button
    buttonDestination: "#/"                                      // Where the button redirects (e.g. #/ for home, #/works, etc.)
  },

  // Home Page - Hero Section
  hero: {
    // The hero image in the center (transparent PNG with "VISUAL CREATOR" and floating icons)
    image: "assets/images/Hero Section Image.webp",
    alt: "Visual Creator - Motion Design, Video Editing, 3D Artist, Sound Design"
  },

  // Home Page - Core Expertise (Horizontal Marquee)
  expertise: [
    "Motion Graphics Designer",
    "Video Editing",
    "Sound Design",
    "Color Grading",
    "3D Artist",
    "Graphic Design"
  ],

  // Home Page - Work Experience Section
  experience: [
    {
      company: "untitled",
      logo: "assets/logos/Untitled Desing Studio Logo.webp",
      role: "Motion Graphics Designer",
      employmentType: "Full Time",
      duration: "2025-Present"
    },
    {
      company: "White Thoughts & Branding",
      logo: "assets/logos/WTB Logo.webp",
      role: "Motion Graphics Designer | 3D Artist",
      employmentType: "Full Time",
      duration: "2023-25"
    },
    {
      company: "marks methods",
      logo: "assets/logos/M&M Logo.webp",
      role: "3D Artist",
      employmentType: "Internship",
      duration: "2021-23"
    }
  ],

  // Explore My Works Button (under Work Experience)
  exploreWorksButton: {
    text: "Explore My Works",
    destination: "#/works"
  },

  // Home Page - Clients Experience Slider Configuration
  clientsExperience: {
    title: "Clients Experience",
    subtitle: "Showcasing a selection of Brands And Organizations I’ve worked throughout my professional career.",
    // ID of the slide that should be displayed first by default
    defaultActiveSlideId: "slide-1",
    
    // List of slides. You can add, delete, or reorder these slides.
    slides: [
      {
        id: "slide-1",
        title: "",
        // Rows within this slide. You can add, remove, or reorder rows.
        rows:
        [
          {
            id: "slide-1-row-1",
            // Logos in this row. You can add, remove, reorder, or replace logos here.
            logos: [
              { name: "TSRTC", logo: "assets/Cilent Logos/Featured Slide 1 Logos/TSRTC Logo.webp" },
              { name: "Credai", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Credai Logo.webp" },
              { name: "Anurag University", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Anurag University Logo.webp" },
              { name: "Sneha Fresh Chicken", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Sneha Fresh Chicken Logo.webp" },
              { name: "Ameenji", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Ameenji Logo.webp" },
              { name: "Ragava", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Ragava Logo.webp" }
            ]
          },
          {
            id: "slide-1-row-2",
            logos: [
              { name: "Nirah Early Years", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Nirah Logo.webp" },
              { name: "Hare Krishna Goldern Temple", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Hare Krishna Logo.webp" },
              { name: "Prakash Arts", logo: "assets/Cilent Logos/Featured Slide 1 Logos/PrakashArts Logo.webp" },
              { name: "Taruni", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Taruni Logo.webp" },
              { name: "Lake CIty by Vasavi Group", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Lake City Logo.webp" },
              { name: "CSR Estates", logo: "assets/Cilent Logos/Featured Slide 1 Logos/CSR Estates Logo.webp" }              
            ]
          },
          {
            id: "slide-1-row-3",
            logos: [
              { name: "Prosperiti Homes", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Prosperiti Homes Logo.webp" },
              { name: "Sindhu Hospitals", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Sindhu Hospitals Logo.webp" },
              { name: "Copil", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Copil Logo.webp" },
              { name: "Johnson Grammar School", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Johnson Grammar School Logo.webp" },
              { name: "Jyothi Exports", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Jyothi Exports Logo.webp" },
              { name: "Dream Valley Group", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Dream Valley Group Logo.webp" }             
            ]
          },
          {
            id: "slide-1-row-4",
            logos: [
              { name: "Medone Hospitals", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Medone Hospitals Logo.webp" },
              { name: "Kiwo Plywood Kitchens and Wardrobes", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Kiwo Logo.webp" },
              { name: "Bonsai Housing", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Bonsai Housing Logo.webp" },
              { name: "Abhi Eggs", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Abhi Eggs Logo.webp" },
              { name: "Coromandel Future Positive", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Coromandel Logo.webp" },
              { name: "FWD Furniture & More", logo: "assets/Cilent Logos/Featured Slide 1 Logos/FWD Logo.webp" }
            ]
          },
          {
            id: "slide-1-row-5",
            logos: [
              { name: "Xemx Energy Maximized", logo: "assets/Cilent Logos/Featured Slide 1 Logos/XEMX Logo.webp" },
              { name: "Furniture World", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Furniture World Logo.webp" },
              { name: "POP Portion or Paradise", logo: "assets/Cilent Logos/Featured Slide 1 Logos/POP Potions of Paradise Logo.webp" },
              { name: "Syuti", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Syuti Logo.webp" },
              { name: "Million Plast", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Million Plast Logo.webp" },
              { name: "Ideazmeet", logo: "assets/Cilent Logos/Featured Slide 1 Logos/Ideazmeet Logo.webp" }
            ]
          }
        ]
      },
      {
        id: "slide-2",
        title: "",
        rows:
        [
          {
            id: "slide-2-row-1",
            logos: [
              { name: "Iiris by Raghava", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Iiris by Raghava Logo.webp" },
              { name: "Razr raady for the future", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Razr Logo.webp" },
              { name: "Lavian", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Lavian Logo.webp" },
              { name: "Sneha Elevators", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Sneha Elevator Logo.webp" },
              { name: "Sukhibhava Pooja oil", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Sneha Sukhibhava Logo.webp" },
              { name: "Sneha Deepam Oil", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Sneha Deepam Oil Logo.webp" }
            ]
          },
          {
            id: "slide-2-row-2",
            logos: [
              { name: "Inwhite Dental", logo: "assets/Cilent Logos/Normal Slide 2 Logos/InWhite Dental Logo.webp" },
              { name: "Vian Properties", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Vian Properties Logo.webp" },
              { name: "Grit & Flair", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Grit & Flair Logo.webp" },
              { name: "Manga Ganuga", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Mana Ganuga Logo.webp" },
              { name: "Play Panda", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Play Panda Logo.webp" },
              { name: "Hassu's", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Hassus Logo.webp" }
            ]
          },
          {
            id: "slide-2-row-3",
            logos: [
              { name: "Markup", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Markup Logo.webp" },
              { name: "MeatJoy", logo: "assets/Cilent Logos/Normal Slide 2 Logos/MeatJoy Logo.webp" },
              { name: "Square we make simple", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Square Logo.webp" },
              { name: "House of Vellala by Praballika", logo: "assets/Cilent Logos/Normal Slide 2 Logos/House of Vellala by Praballika Logo.webp" },
              { name: "Jewellery by Nikitha", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Jewellery by Nikitha Logo.webp" },
              { name: "Andoorhi", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Andoorhi Logo.webp" }
            ]
          },
          {
            id: "slide-2-row-4",
            logos: [
              { name: "2080 from the future", logo: "assets/Cilent Logos/Normal Slide 2 Logos/2080 Logo.webp" },
              { name: "Adbeets", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Adbeets Logo.webp" },
              { name: "Alpha Curve", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Alpha Curves Logo.webp" },
              { name: "DNJ", logo: "assets/Cilent Logos/Normal Slide 2 Logos/DNJ Logo.webp" },
              { name: "Ikshara Heritage Reimagined", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Ikshara Logo.webp" },
              { name: "Tyrlo", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Trylo Logo.webp" }
            ]
          },
          {
            id: "slide-2-row-5",
            logos: [
              { name: "Nudje", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Nudje ai Logo.webp" },
              { name: "Idaa Restaurant", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Idaa Restuarant Logo.webp" },
              { name: "Arugu Restaurant", logo: "assets/Cilent Logos/Normal Slide 2 Logos/Arugu Logo.webp" }
            ]
          }
        ]
      }
    ]
  },

  // Home Page - Outro (Thanks) Section
  outro: {
    image: "assets/images/Hero Section Thanks.webp",
    alt: "Thanks For Coming By!"
  },

  // Global Footer Configuration
  footer: {
    copyright: "© 2026 Portfolio - Yada Krishna. All rights reserved."
  },

  // About Page - Bio & Contacts Section
  about: {
    image: "assets/images/About Profile.png",
    title: "Hey! I'm Yada Krishna",
    paragraphs: [
     "a Motion Graphics Designer with 3+ years of experience, currently at Untitled Design Studio in Hyderabad.",
      "I started as a 3D Artist in 2021 and moved into motion graphics in 2023. Since then I've worked on logo animations, SaaS animations, social media content, video editing, and 3D artist, mostly for branding and advertising agencies.",
      "I take designs from static to motion bringing them to life with clean, precise animation. I'm always exploring new tools and techniques, and outside of design I like learning about things beyond the creative field new perspectives keep the work fresh.",
    ],
    contact: {
      email: "palabindalayadakrishna@gmail.com",
      phone: "9966120909",
      linkedin: "Yada Krishna",
      linkedinUrl: "https://in.linkedin.com/in/yada-krishna-6b590b229?trk=people_directory"
    }
  },

  // Works Page - 2-column Client Cards Grid
  works: [
    {
      id: "tsrtc",
      clientName: "TSRTC",
      description: "3D",
      image: "assets/workcards/TSRTC Workcard.webp",
      link: "#/works/tsrtc"
    },
    {
      id: "credai",
      clientName: "Credai",
      description: "Motion Graphic Designing, Video Editing, 3D, Social Media & Festival Videos",
      image: "assets/workcards/Credai Workcard.webp",
      link: "#/works/credai"
    },
    {
      id: "anurag-university",
      clientName: "Anurag University",
      description: "Motion Graphic Designing, Video Editing, Social Media & Festival Videos",
      image: "assets/workcards/Anurag University Workcard.webp",
      link: "#/works/anurag-university"
    },
    {
      id: "taruni",
      clientName: "Taruni",
      description: "Motion Graphic Designing, Video Editing, Social Media & Festival Videos",
      image: "assets/workcards/Taruni Workcard.webp",
      link: "#/works/taruni"
    },
    {
      id: "nirah",
      clientName: "Nirah",
      description: "Motion Graphic Designing, Video Editing, Social Media Videos",
      image: "assets/workcards/Nirah Workcard.webp",
      link: "#/works/nirah"
    },
    {
      id: "hare-krishna",
      clientName: "Hare Krishna",
      description: "Motion Graphic Designing, Video Editing",
      image: "assets/workcards/Hare Krishna Workcard.webp",
      link: "#/works/hare-krishna"
    },
    /*
    {
      id: "ideazmeet",
      clientName: "Ideazmeet",
      description: "Motion Graphic Designing, Video Editing, Social Media & Festival Videos",
      image: "assets/workcards/",
      link: "#/works/ideazmeet"
    },
    */
    {
      id: "kiwo",
      clientName: "Kiwo",
      description: "3D, Motion Graphic Designing, Video Editing, Social Media & Festival Videos",
      image: "assets/workcards/Kiwo Workcard.webp",
      link: "#/works/kiwo"
    },
    /*
    {
      id: "sneha-group",
      clientName: "Sneha Group",
      description: "Motion Graphic Designing, 3D, Social Media & Festival Videos & Video Editing",
      image: "assets/workcards/",
      link: "#/works/sneha-group"
    },
    */
    {
      id: "prosperiti",
      clientName: "Prosperiti",
      description: "3D",
      image: "assets/workcards/Prosperiti Workcard.webp",
      link: "#/works/prosperiti"
    },
    /*
    {
      id: "play-panda",
      clientName: "Play Panda",
      description: "3D, Motion Graphic Designing",
      image: "assets/workcards/",
      link: "#/works/play-panda"
    },
    */
    {
      id: "dream-valley-group",
      clientName: "Dream Valley Group",
      description: "3D",
      image: "assets/workcards/Dream Valley Group Workcard.webp",
      link: "#/works/dream-valley-group"
    },
    {
      id: "razer",
      clientName: "Razer",
      description: "3D",
      image: "assets/workcards/Razr Workcard.webp",
      link: "#/works/razer"
    },
    {
      id: "fwd",
      clientName: "FWD",
      description: "Motion Graphic Designing, Social Media & Festival Videos, Video Editing",
      image: "assets/workcards/FWD Workcard.webp",
      link: "#/works/fwd"
    },
    /*
    {
      id: "2080",
      clientName: "2080",
      description: "Motion Graphic Designing, Social Media Videos",
      image: "assets/workcards/",
      link: "#/works/2080"
    },
    {
      id: "xemx",
      clientName: "Xemx",
      description: "Motion Graphic Designing, Video Editing",
      image: "assets/workcards/",
      link: "#/works/xemx"
    },
    */
    {
      id: "grit-&-flair",
      clientName: "Grit & Flair",
      description: "Motion Graphic Designing & Social Media Video",
      image: "assets/workcards/Grit & Flair Workcard.webp",
      link: "#/works/grit-&-flair"
    },
    /*
    {
      id: "trylo",
      clientName: "Trylo",
      description: "Motion Graphic Designing",
      image: "assets/workcards/",
      link: "#/works/trylo"
    },
    {
      id: "adbeets",
      clientName: "Adbeets",
      description: "Motion Graphic Designing & Social Media Videos",
      image: "assets/workcards/",
      link: "#/works/adbeets"
    },
    */
    {
      id: "copil",
      clientName: "Copil",
      description: "3D",
      image: "assets/workcards/Copil Workcard.webp",
      link: "#/works/copil"
    },
    /*
    {
      id: "abhi-eggs",
      clientName: "Abhi Eggs",
      description: "Motion Graphic Designing & Video Editing",
      image: "assets/workcards/",
      link: "#/works/abhi-eggs"
    },
    {
      id: "syuti",
      clientName: "Syuti",
      description: "Motion Graphic Designing & Video Editing",
      image: "assets/workcards/",
      link: "#/works/syuti"
    },
    */
    {
      id: "csr-estates",
      clientName: "CSR Estates",
      description: "Social Media Videos Festival Videos & Video Editing",
      image: "assets/workcards/CSR Estates Workcard.webp",
      link: "#/works/csr-estates"
    },
    {
      id: "furniture-world",
      clientName: "Furniture World",
      description: "Motion Graphic Designing, Video Editing, Social Media & Festival Videos",
      image: "assets/workcards/Furniture World Workcard.webp",
      link: "#/works/furniture-world"
    },
    {
      id: "jewellery-by-nikitha",
      clientName: "Jewellery By Nikitha",
      description: "Motion Graphic Designing, Video Editing,",
      image: "assets/workcards/Jewellery by Nikitha Workcard.webp",
      link: "#/works/jewellery-by-nikitha"
    },
    {
      id: "medone-hospitals",
      clientName: "Medone Hospitals",
      description: "Motion Graphic Designing, Social Media Videos & Video Editing",
      image: "assets/workcards/Medone Hospitals Workcard.webp",
      link: "#/works/medone-hospitals"
    },
    {
      id: "sindhu-hospitals",
      clientName: "Sindhu Hospitals",
      description: "3D, Motion Graphic Designing",
      image: "assets/workcards/Sindhu Hospitals Workcard.webp",
      link: "#/works/sindhu-hospitals"
    },
    {
      id: "portions-or-paradise",
      clientName: "Portions or Paradise",
      description: "3D",
      image: "assets/workcards/Portion or Paradise Workcard.webp",
      link: "#/works/portions-or-paradise"
    },
    /*{
      id: "mana-ganuga",
      clientName: "Mana Ganuga",
      description: "3D, Motion Graphic Designing",
      image: "assets/workcards/",
      link: "#/works/mana-ganuga"
    },
    */
    {
      id: "raghava",
      clientName: "Raghava",
      description: "3D",
      image: "assets/workcards/Raghava Workcard.webp",
      link: "#/works/raghava"
    },
    {
      id: "vian-properties",
      clientName: "Vian Properties",
      description: "Motion Graphic Designing, Video Editing, Social Media & Festival Videos",
      image: "assets/workcards/Vian Properties Workcard.webp",
      link: "#/works/vian-properties"
    },
    {
      id: "andoorhi",
      clientName: "Andoorhi",
      description: "3D",
      image: "assets/workcards/Andoorhi Workcard.webp",
      link: "#/works/andoorhi"
    },
    {
      id: "million-plast",
      clientName: "Million Plast",
      description: "3D, Social Media Videos",
      image: "assets/workcards/Million Plast Workcard.webp",
      link: "#/works/million-plast"
    },
    {
      id: "lake-city",
      clientName: "Lake City by Incor",
      description: "3D",
      image: "assets/workcards/Lake City by Incor Workcard.webp",
      link: "#/works/lake-city"
    },
    {
      id: "jonshon-gammar-school",
      clientName: "Jonshon Gammar School",
      description: "3D, Motion Graphic Designing",
      image: "assets/workcards/Johnson Grammar School Workcard.webp",
      link: "#/works/jonshon-gammar-school"
    },
    {
      id: "ameenji",
      clientName: "Ameenji",
      description: "3D",
      image: "assets/workcards/Ameenji Workcard.webp",
      link: "#/works/ameenji"
    },
    {
      id: "coromandel",
      clientName: "Coromandel",
      description: "Motion Graphic Designing",
      image: "assets/workcards/Coromandel Workcard.webp",
      link: "#/works/coromandel"
    },
    /*{
      id: "arugu-restuarant",
      clientName: "Arugu Kitchen",
      description: "Motion Graphic Designing",
      image: "assets/works/Furniture World.jpg",
      link: "#/works/arugu-restuarant"
    },
    {
      id: "ikshara",
      clientName: "Ikshara",
      description: "Motion Graphic Designing",
      image: "assets/works/Furniture World.jpg",
      link: "#/works/ikshara"
    },
    {
      id: "idaa-restaurant",
      clientName: "Idaa Restaurant",
      description: "3d, Motion Graphic Designing, Social Media Videos & Video Editing",
      image: "assets/works/Furniture World.jpg",
      link: "#/works/idaa-restaurant"
    },*/
    
    

  ],

};

