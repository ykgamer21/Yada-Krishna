// Centralized Client Pages Configuration for Yada Krishna Portfolio
// Edit this file to add/remove client detail pages.

window.portfolioContent = window.portfolioContent || {};

/*
========================================================================
CLIENT PAGE BUILDER TEMPLATES (Copy & Paste Reference)
========================================================================

HOW TO CREATE A CLIENT DETAIL PAGE IN 3 EASY STEPS:

STEP 1: Copy this Page Shell and paste it under "clientPages:" below.
        Change "your-work-id" to match the "id" of your work card.
------------------------------------------------------------------------
"your-work-id":
{
  clientName: "Client Name Here",
  clientDescription: "Short paragraph describing the client or project details.",
  role: {
    title: "My Role",
    description: "Explain your creative contributions (e.g. Video Editor, Motion Designer)."
  },
  sections: [
    // Put STEP 2 and STEP 3 blocks inside here!
  ]
},

STEP 2: Paste this Media Group inside the "sections: [...]" array above.
        - Set "aspectRatio" on the group (below "type: 'media_group'") to apply a default ratio (e.g. "16:9" | "9:16" | "4:5" | "1:1") to all items in that group.
        - OR, set "aspectRatio" inside any individual item to override the default and mix different ratios in the same row!
          (Mixed ratio items in the same row automatically adapt: they stretch to the exact same height and scale their widths proportionally to look balanced and aligned!)
        - You can add any number of items inside "items: [...]".
          * If there are up to 3 items, they lay out in a single row.
          * If there are exactly 4 items, they automatically wrap into a balanced 2x2 grid.
          * If there are 5 or more items, they wrap into rows of 3 columns.
          * On mobile viewports, all items stack vertically.
        - NOTE: 
          1. YouTube & Dailymotion automatically load their own thumbnails and custom play buttons.
          2. Instagram & Mega Cloud open in new tabs on click and show the default dark blue play button.
          3. Other inline platforms (Facebook, Vimeo, Google Drive, OneDrive, Cloudflare, direct files) load their native players directly if no custom "thumbnail" is set. If you set a custom "thumbnail", they show your cover first with the default dark blue play button.
------------------------------------------------------------------------
{
  type: "media_group",
  aspectRatio: "16:9", // (Optional: default ratio if not specified on items)
  items: [
    // IMAGE FORMAT (with individual aspect ratio):
    { type: "image", url: "assets/works/Taruni.jpg", aspectRatio: "1:1", alt: "Photo description" },
    
    // VIDEO FORMAT (Plays inline, with individual aspect ratio):
    { type: "video", url: "https://www.youtube.com/watch?v=VIDEO_ID", aspectRatio: "16:9", alt: "Video description" },
    
    // VIDEO FORMAT (Opens in new tab, with individual aspect ratio):
    { type: "video", url: "https://www.instagram.com/reel/VIDEO_ID/", aspectRatio: "9:16", alt: "Social video description" },
    
    // OPTIONAL CUSTOM COVER: Add the "thumbnail" property to any video item to show a custom cover image:
    { type: "video", url: "https://vimeo.com/VIDEO_ID", aspectRatio: "4:5", thumbnail: "assets/works/Taruni.jpg", alt: "Custom thumbnail video" }
  ]
},

STEP 3: Paste this Description Box inside "sections: [...]" to write text comments.
------------------------------------------------------------------------
{
  type: "description_box",
  title: "Section or Video Title Here",
  description: "Write details or context about the media items shown above."
}

========================================================================
*/

window.portfolioContent.clientPages = {
  "tsrtc":
  {
    clientName: "TSRTC",
    clientDescription: "TSRTC is Telangana's state-owned public transport service, providing safe, reliable, and affordable bus connectivity across cities, towns, and rural areas.",
    role:
    {
      title: "My Role",
      description: "Created detailed 3D bus models and high-quality renders for social media, branding, and print campaigns."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/TSRTC/TSRTC%20Slide1.webp", alt: "TSRTC Slide1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/TSRTC/TSRTC%20Slide2.webp", alt: "TSRTC Slide2" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/TSRTC/TSRTC%20Slide3.webp", alt: "TSRTC Slide3" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/TSRTC/TSRTC%20Slide4.webp", alt: "TSRTC Slide4" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/TSRTC/TSRTC%20Slide5.webp", alt: "TSRTC Slide5" },
        ]
      },
      {
        type: "description_box",
        title: "Bus List",
        description: "Garuda, Rajadhani, Super Luxury, Deluxe, Express, Palle Velugu, Metro Express, City Ordinary, Metro Deluxe, Pushpak Airport Liner, Electric City Bus"
      },
    ]
  },
  "credai":
  {
    clientName: "Credai",
    clientDescription: "India's leading association of private real estate developers, promoting quality, transparency, and sustainable growth in the real estate industry.",
    role:
    {
      title: "My Role",
      description: "Animated social media videos, festival campaigns, and 3D promotional animations."
    },
    sections:
    [
      {
        type: "description_box",
        title: "3D promotional videos",
        description: ""
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/ORR%203D%20Horizontal%20C1.mp4", alt: "Credai 3d video1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/M1%201920%20x%201080.mp4", alt: "Credai 3d video2" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/DCB%20C4.mp4", alt: "Credai 3d video3" },
        ]
      },
      {
        type: "description_box",
        title: "Social Media videos",
        description: ""
      },
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Credai%20Oct%20SM%20Reel1.mp4", alt: "Credai SM1" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Credai%20Hyd%20Rates%20R1.mp4", alt: "Credai SM2" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Credai%20Homebuyer%20Tips%20R1.mp4", alt: "Credai SM3" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Credai%20Sep%20Geagraphy1%20C2.mp4", alt: "Credai SM4" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Credai%20Insta_Post%20C1.mp4", aspectRatio: "1:1", alt: "Credai SM5" },

        ]
      },
      {
        type: "description_box",
        title: "Festival videos",
        description: ""
      },
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Credau%20Republic%20Day%20C4(general%20secretary).mp4", alt: "Credai Festival1" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Credai%20ShivRatri%20C1%20%5B%20High-Res%20%5D.mp4", alt: "Credai Festival2" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Credai%20Ugadi%20C1.mp4", alt: "Credai Festival3" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Credai%20Ram%20Navami%20C1.mp4", alt: "Credai Festival4" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Credai%20Eid%20C1.mp4", alt: "Credai Festival5" },

        ]
      },
      {
        type: "description_box",
        title: "Internal Meeting Presention videos",
        description: ""
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Credai%20Screen%20Slides.mp4", alt: "Credai Presentation1" },

        ]
      },
       {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Screen-2.mp4", alt: "Credai Presentation2" },

        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Screen-3.mp4", alt: "Credai Presentation3" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Screen-11.mp4", alt: "Credai Presentation4" },
          

        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Screen%201.2%20H-R.mp4", alt: "Credai Presentation5" },

        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Screen%203%20H-R.mp4", alt: "Credai Presentation6" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Credai/Screen%206%20H-R%20C2.mp4", alt: "Credai Presentation7" },

        ]
      },
    ]
  },
  "anurag-university":
  {
    clientName: "Anurag University",
    clientDescription: "A private university offering undergraduate and postgraduate programs in engineering, management, pharmacy, and other disciplines.",
    role:
    {
      title: "My Role",
      description: "Animated motion graphics, festival campaigns, and event screen visuals."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Anurag%20University/V2%20C3.mp4", alt: "AU V0" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Anurag%20University/AU%20Tedx%20A3%20Reveal%20C2%20%5B%20High-Res%20%5D.mp4", alt: "AU V1" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Anurag%20University/Tedx%2020x10%20A10%20C1%20%5B%20High-Res%20%5D.mp4", aspectRatio: "16:9", alt: "AU V2" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Anurag%20University/AU%20Tedx%20A2%20C2%20%5BHigh-Res%5D.mp4", alt: "AU V3" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Anurag%20University/AU%20Tedx%20A2%20Reveal%20C1%20%5B%20High-Res%5D.mp4", alt: "AU V4" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Anurag%20University/AU%20A5%20C5%20%5BHigh-Res%5D.mp4", alt: "AU V5" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Anurag%20University/AU%20Woman_s%20Day%20C1.mp4", alt: "AU V6" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Anurag%20University/AU%20Mother%20Day%20C2.mp4", alt: "AU V7" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Anurag%20University/AU%20Holi%20C3.mp4", alt: "AU V8" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Anurag%20University/AU%20World%20Earth%20Day%20C4%20%5BHigh-Res%5D.mp4", alt: "AU V8" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Anurag%20University/AU%20science%20C4%20%5BHigh-Res%5D.mp4", alt: "AU V9" },
        ]
      },
    ]
  },
  "taruni":
  {
    clientName: "Taruni",
    clientDescription: "An Indian women's fashion brand specializing in ethnic wear and contemporary apparel.",
    role:
    {
      title: "My Role",
      description: "Animated motion graphics, social media videos, festival campaigns, and edited promotional videos."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Taruni/Taruni%20Vizag%20Store%20C4.mp4", alt: "taruni v1" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Taruni/Taruni%20Fashion%20Show%20C1%20High%20Res.mp4", alt: "taruni v2" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Taruni/Taruni%2050k%20C6.mp4", alt: "taruni v3" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Taruni/Ramzan%20Video2.mp4", alt: "taruni v4" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Taruni/Ramzan%20Video3.mp4", alt: "taruni v5" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Taruni/Ramzan%20Video4.mp4", alt: "taruni v6" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Taruni/Taruni%20Nov%20Way2News%20C2.mp4", alt: "taruni v7" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Taruni/Taruni%20Occasion%20Wear%20C4%20High%20Res.mp4", alt: "taruni v8" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Taruni/Taruni%20Way2News%201%20C7.mp4", alt: "taruni v9" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Taruni/Taruni%20May%20SM%203%20C5%20High%20Res.mp4", alt: "taruni v10" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Taruni/Taruni%20Pongal%20C4%20M2%20(High-Res).mp4", alt: "taruni v11" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Taruni/Taruni%20Ugadi%20C2%2025.mp4", alt: "taruni v12" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Taruni/Taruni%20Diwali%20C7.mp4", alt: "taruni v13" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Taruni/Taruni%20Dhanteras4.mp4", alt: "taruni v14" },
        ]
      },
    ]
  },
  "nirah":
  {
    clientName: "Nirah",
    clientDescription: "An early childhood education institution focused on holistic learning and development for young children.",
    role: {
      title: "My Role",
      description: "Animated social media creatives, edited promotional videos, and developed festival campaign animations."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Nirah/Feb%20Walkthrough%20C4%20(high-Res).mp4", alt: "Nirah V1" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Nirah/Nirah%2030%20Sec_s%20Teaser%20Var2%20C2.mp4", alt: "Nirah V2" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Nirah/Comp%208.mp4", alt: "Nirah V3" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Nirah/Nirah%20Magnify%20C4.mp4", aspectRatio: "1:1", alt: "Nirah V4" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Nirah/Nirah%20Video%20(New%20Video%20C2).mp4", aspectRatio: "1:1", alt: "Nirah V5" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Nirah/Nirah%20Post%20Bulb%20C1.mp4", aspectRatio: "1:1", alt: "Nirah V6" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Nirah/Nirah%20Krishanstami%20C2.mp4", alt: "Nirah V7" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Nirah/Nirah%20Interactive%20Learning%20Space%20C1.mp4", alt: "Nirah V8" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Nirah/5W1H%20Question%20final.mp4", alt: "Nirah V9" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Nirah/Nirah%20Sep%20Reel%202%20C2.mp4", alt: "Nirah V10" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Nirah/Nirah%20Sep%20Insta%20Reel%20C3.mp4", alt: "Nirah V11" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Nirah/Nirah%20Bio%20Diversity%20Day%20C2%20M3.mp4", aspectRatio: "1:1", alt: "Nirah V12" },
        ]
      },
    ]
  },
  "hare-krishna":
  {
    clientName: "Hare Krishna",
    clientDescription: "A spiritual and cultural temple dedicated to Lord Krishna, welcoming devotees through worship, festivals, and community activities.",
    role: {
      title: "My Role",
      description: "Created a logo animation concept for a client pitch presentation."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "1:1",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Hare%20Krishna/Hare%20Krishna%20Logo%201.mp4", alt: "Hare Krishna Logo" }
        ]
      },
    ]
  },
  "ideazmeet":
  {
    clientName: "Ideazmeet",
    clientDescription: "A B2B manufacturing platform connecting manufacturers, suppliers, buyers, and industry professionals.",
    role: {
      title: "My Role",
      description: "2D Vector Animation and Kinetic Typography. I created the clean text animations and layout graphics."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "assets/works/Furniture World.jpg", alt: "Furniture World Sale Feature" }
        ]
      },
      {
        type: "description_box",
        title: "Promotional Motion Graphics Campaign",
        description: "Typography-focused layouts highlighting store discounts, brand alignments, and operating hours during the holiday sale season."
      }
    ]
  },
  "kiwo":
  {
    clientName: "Kiwo",
    clientDescription: "An Indian modular furniture brand specializing in premium kitchens, wardrobes, TV units, and storage solutions.",
    role: {
      title: "My Role",
      description: "Created 3D kitchen animations & Animated motion graphics, social media videos, festival campaigns, and edited promotional videos."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/K%20V%20R_1.mp4", alt: "Kiwo V1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/KIWO%20Personal%201%20C4_1.mp4", alt: "Kiwo V2" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/KIWO%20Personal%202%20C3_1.mp4", alt: "Kiwo V3" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/KIWO%20Personal%203%20C1_1.mp4", alt: "Kiwo V4" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/Kiwo%20Pentagon%20Calendar_1.mp4", alt: "Kiwo V5" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/AI%20tv%20unit_1.mp4", alt: "Kiwo V6" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/AI%20kitchenC2_1.mp4", alt: "Kiwo V7" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/AI%20crockery%20unit_1.mp4", alt: "Kiwo V8" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/Kiwo%20Fathers%20Day%20V2%20C2_1.mp4", alt: "Kiwo V9" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/KIWO%20Ugadi%20C4_1.mp4", alt: "Kiwo V10" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/KIWO%20EID%20C1_1.mp4", alt: "Kiwo V11" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/V10001_1.mp4", alt: "Kiwo V12" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/Kiwo%20May%20SM%20Outline%201%20C1_1.mp4", alt: "Kiwo V13" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/Kiwo%20May%20SM%20Outline%202%20C1_1.mp4", alt: "Kiwo V14" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/Kiwo%20Feb%20Valentine(C1)_1.mp4", aspectRatio: "1:1", alt: "Kiwo V15" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/new%20year_1.mp4", aspectRatio: "1:1", alt: "Kiwo V16" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/Frame%20Your%20Binge%20C3_1.mp4", alt: "Kiwo V17" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/Dashing%20and%20durable%20C3_1.mp4", alt: "Kiwo V18" },
           { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/Wardrobe%20Focused%202%20C3_1.mp4", alt: "Kiwo V19" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Kiwo/Wardrobe%20Focused%203%20C3_1.mp4", alt: "Kiwo V20" },
        ]
      },
    ]
  },
  "sneha-group":
  {
    clientName: "Sneha Group",
    clientDescription: "A diversified Indian conglomerate with brands across poultry, pooja oils, and engineering solutions.",
    role: {
      title: "My Role",
      description: "Created 3D animation & Animated motion graphics, social media videos, and edited promotional content across multiple Sneha Group brands."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "assets/works/Furniture World.jpg", alt: "Furniture World Sale Feature" }
        ]
      },
      {
        type: "description_box",
        title: "Promotional Motion Graphics Campaign",
        description: "Typography-focused layouts highlighting store discounts, brand alignments, and operating hours during the holiday sale season."
      }
    ]
  },
  "prosperiti":
  {
    clientName: "Prosperiti",
    clientDescription: "A non-profit public policy organization that works with governments to promote economic freedom and regulatory reforms in India.",
    role: {
      title: "My Role",
      description: "Designed and visualized a 3D exhibition stall for event branding and presentations."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Prosperiti/F5.webp", alt: "Prosperiti Img1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Prosperiti/P%20S3D%20V.mp4", alt: "Prosperiti V0" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Prosperiti/F2.webp", alt: "Prosperiti Img2" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Prosperiti/F3.webp", alt: "Prosperiti Img3" },
        ]
      },
    ]
  },
  "play-panda":
  {
    clientName: "Play Panda",
    clientDescription: "Seasonal promotional video utilizing vector animations and clean typography to highlight limited-time store offers and clearance campaigns.",
    role: {
      title: "My Role",
      description: "2D Vector Animation and Kinetic Typography. I created the clean text animations and layout graphics."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "assets/works/Furniture World.jpg", alt: "Furniture World Sale Feature" }
        ]
      },
      {
        type: "description_box",
        title: "Promotional Motion Graphics Campaign",
        description: "Typography-focused layouts highlighting store discounts, brand alignments, and operating hours during the holiday sale season."
      }
    ]
  },
  "dream-valley-group":
  {
    clientName: "Dream Valley Group",
    clientDescription: "A luxury real estate, hospitality, and lifestyle group specializing in premium residential, leisure, and golf communities.",
    role: {
      title: "My Role",
      description: "Designed and visualized a 3D exhibition stall for brand presentations and events."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Dream%20Valley%20Group/DVA%20ATA%20Stall%203D%20VIdeo%20Final.mp4", alt: "Dvg 3D Stall" }
        ]
      },
    ]
  },
  "razer":
  {
    clientName: "Razer",
    clientDescription: "An automotive accessories brand offering premium car lighting, accessories, and customization products.",
    role: {
      title: "My Role",
      description: "Created 3D product models, packaging animations, and high-quality renders for automotive accessories."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Razer/RAZR%203D%20Box%20Animation2.mp4", alt: "razer box A1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Razer/box%20s1.webp", alt: "razer box Img1" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Razer/box%20s2.webp", alt: "razer box Img2" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Razer/box%20s3.webp", alt: "razer box Img3" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Razer/curve%20S4.mp4", alt: "razer curve A1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Razer/curve%20S1.webp", alt: "razer curve Img1" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Razer/curve%20S2.webp", alt: "razer curve Img2" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Razer/curve%20S3.webp", alt: "razer curve Img3" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Razer/screen1.webp", alt: "razer Img1" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Razer/screen2.webp", alt: "razer Img2" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Razer/camera.webp", alt: "razer Img3" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Razer/p1.webp", alt: "razer Img4" },
        ]
      },
    ]
  },
   "fwd":
  {
    clientName: "FWD",
    clientDescription: "A contemporary furniture brand offering modern home furniture and interior solutions.",
    role: {
      title: "My Role",
      description: "Animated motion graphics, social media videos, digital and theatre advertisements, and edited promotional videos."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Feb%20SM%20P1%20C1.mp4", alt: "FWD SM1" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Feb%20SM%20P3%20C1.mp4", alt: "FWD SM2" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Feb%20SM%20P5%20C1.mp4", alt: "FWD SM3" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Mar%20SM%20A1%20C3.mp4", alt: "FWD SM4" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Mar%20SM%20A3%20C1.mp4", alt: "FWD SM5" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Mar%20SM%20A6%20C1.mp4", alt: "FWD SM6" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Miscount%20Offer%201920x1080.mp4", alt: "FWD Ad1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Feb%20Landing%20Page%20Animation%20C3.mp4", alt: "FWD Ad2" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20April%20Paid%20Ad.mp4", alt: "FWD Ad3" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Nov%20SM%201.mp4", alt: "FWD SM7" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Nov%20SM%204.mp4", alt: "FWD SM8" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Nov%20SM%206.mp4", alt: "FWD SM9" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Valentine%20C2.mp4", alt: "FWD SM10" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Ganesh%20Chaturthi%20C2.mp4", alt: "FWD SM11" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Diwali%20C2.mp4", alt: "FWD SM12" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20July%20SM%20A1%20C3.mp4", alt: "FWD SM13" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Aug%20SM%20A1.mp4", alt: "FWD SM14" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Aug%20SM%20A2.mp4", alt: "FWD SM15" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20March%20SM%20Video%201.mp4", aspectRatio: "1:1", alt: "FWD SM16" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Paid%20Ads%20(Exchange%20%26%20Upgrade)%20Story%20Var2%20C2.mp4", alt: "FWD SM17" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Sep%2048hr%20Delhivery.mp4", alt: "FWD SM18" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20May%20SM%20Product%201%20C3.mp4", alt: "FWD SM19" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20May%20SM%20Product%203%20C3.mp4", alt: "FWD SM20" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20May%20SM%20Product%204%20C3.mp4", alt: "FWD SM21" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Dec%20SM%20P1.mp4", alt: "FWD SM22" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Dec%20SM%20P6.mp4", alt: "FWD SM23" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Dec%20SM%20P7.mp4", alt: "FWD SM24" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Aug%20SM%20P4.mp4", alt: "FWD SM25" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20Aug%20SM%20P3.mp4", alt: "FWD SM26" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20July%20SM%20A5%20C1.mp4", alt: "FWD SM27" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/FWD/FWD%20July%20SM%20P1%20C5.mp4", alt: "FWD SM28" },
        ]
      },
      {
        type: "description_box",
        title: "Promotional Motion Graphics Campaign",
        description: "Typography-focused layouts highlighting store discounts, brand alignments, and operating hours during the holiday sale season."
      }
    ]
  },
   "2080":
  {
    clientName: "2080",
    clientDescription: "Seasonal promotional video utilizing vector animations and clean typography to highlight limited-time store offers and clearance campaigns.",
    role: {
      title: "My Role",
      description: "2D Vector Animation and Kinetic Typography. I created the clean text animations and layout graphics."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "assets/works/Furniture World.jpg", alt: "Furniture World Sale Feature" }
        ]
      },
      {
        type: "description_box",
        title: "Promotional Motion Graphics Campaign",
        description: "Typography-focused layouts highlighting store discounts, brand alignments, and operating hours during the holiday sale season."
      }
    ]
  },
   "xemx":
  {
    clientName: "Xemx",
    clientDescription: "Seasonal promotional video utilizing vector animations and clean typography to highlight limited-time store offers and clearance campaigns.",
    role: {
      title: "My Role",
      description: "2D Vector Animation and Kinetic Typography. I created the clean text animations and layout graphics."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "assets/works/Furniture World.jpg", alt: "Furniture World Sale Feature" }
        ]
      },
      {
        type: "description_box",
        title: "Promotional Motion Graphics Campaign",
        description: "Typography-focused layouts highlighting store discounts, brand alignments, and operating hours during the holiday sale season."
      }
    ]
  },
   "grit-&-flair":
  {
    clientName: "Grit & Flair",
    clientDescription: "A premium interior design and home décor brand specializing in bespoke residential and commercial spaces.",
    role: {
      title: "My Role",
      description: "Animated motion graphics, social media videos, and festival campaign content for digital marketing."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "1:1",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Grit%20%26%20Flair/video%201%20C7.mp4", alt: "Grit & Flair V1" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Grit%20%26%20Flair/video%202%20C5%20M2.mp4", alt: "Grit & Flair V2" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "1:1",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Grit%20%26%20Flair/G%26F%20Step%20towards%20your%20truth%20C4.mp4", alt: "Grit & Flair V3" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Grit%20%26%20Flair/G%26F%20Don_t%20Sweat%20it%20C5.mp4", alt: "Grit & Flair V4" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Grit%20%26%20Flair/G%26F%20women_s%20day%20(C3)%201080x1920%20(C1).mp4", aspectRatio: "9:16", alt: "Grit & Flair V5" },
        ]
      },
    ]
  },
   "trylo":
  {
    clientName: "Trylo",
    clientDescription: "Seasonal promotional video utilizing vector animations and clean typography to highlight limited-time store offers and clearance campaigns.",
    role: {
      title: "My Role",
      description: "Created 3D product models, packaging visualizations, and product animations."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "assets/works/Furniture World.jpg", alt: "Furniture World Sale Feature" }
        ]
      },
      {
        type: "description_box",
        title: "Promotional Motion Graphics Campaign",
        description: "Typography-focused layouts highlighting store discounts, brand alignments, and operating hours during the holiday sale season."
      }
    ]
  },
   "adbeets":
  {
    clientName: "Adbeets",
    clientDescription: "Seasonal promotional video utilizing vector animations and clean typography to highlight limited-time store offers and clearance campaigns.",
    role: {
      title: "My Role",
      description: "2D Vector Animation and Kinetic Typography. I created the clean text animations and layout graphics."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "assets/works/Furniture World.jpg", alt: "Furniture World Sale Feature" }
        ]
      },
      {
        type: "description_box",
        title: "Promotional Motion Graphics Campaign",
        description: "Typography-focused layouts highlighting store discounts, brand alignments, and operating hours during the holiday sale season."
      }
    ]
  },
   "copil":
  {
    clientName: "Copil",
    clientDescription: "A premium baby skincare brand offering botanical-based, dermatologist-tested skincare products.",
    role: {
      title: "My Role",
      description: "Created 3D product models, packaging visualizations, and product animations."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Copil/Copil%20Baby.mp4", alt: "Copil V0" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Copil/v0001-0180%20(Compress).mp4", alt: "Copil V1" },
        ]
      },
    ]
  },
   "abhi eggs":
  {
    clientName: "Abhi Eggs",
    clientDescription: "Seasonal promotional video utilizing vector animations and clean typography to highlight limited-time store offers and clearance campaigns.",
    role: {
      title: "My Role",
      description: "2D Vector Animation and Kinetic Typography. I created the clean text animations and layout graphics."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "assets/works/Furniture World.jpg", alt: "Furniture World Sale Feature" }
        ]
      },
      {
        type: "description_box",
        title: "Promotional Motion Graphics Campaign",
        description: "Typography-focused layouts highlighting store discounts, brand alignments, and operating hours during the holiday sale season."
      }
    ]
  },
   "syuti":
  {
    clientName: "Syuti",
    clientDescription: "Seasonal promotional video utilizing vector animations and clean typography to highlight limited-time store offers and clearance campaigns.",
    role: {
      title: "My Role",
      description: "2D Vector Animation and Kinetic Typography. I created the clean text animations and layout graphics."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "assets/works/Furniture World.jpg", alt: "Furniture World Sale Feature" }
        ]
      },
      {
        type: "description_box",
        title: "Promotional Motion Graphics Campaign",
        description: "Typography-focused layouts highlighting store discounts, brand alignments, and operating hours during the holiday sale season."
      }
    ]
  },
   "csr-estates":
  {
    clientName: "CSR Estates",
    clientDescription: "A real estate developer specializing in residential plots, villas, and premium property developments.",
    role: {
      title: "My Role",
      description: "Created a logo animation concept for client branding and pitch presentations."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/CSR/CSR%20Logo%20Animation%201%20C1.mp4", alt: "CSR Logo" }
        ]
      },
    ]
  },
   "furniture-world":
  {
    clientName: "Furniture World",
    clientDescription: "A furniture retailer offering modern home and office furniture, décor, and interior solutions.",
    role: {
      title: "My Role",
      description: "Animated motion graphics, social media videos, digital and theatre advertisements, festival campaigns, and edited promotional videos."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/1%20FW%20Aug%20SM%20A2_1.mp4", alt: "Furniture World SM1" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/2%20FW%20Aug%20SM%20A3_1.mp4", alt: "Furniture World SM2" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/3%20FW%20Aug%20SM%20A4_1.mp4", alt: "Furniture World SM3" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/4%20FW%20Ad%20Cut%207_1.mp4", alt: "Furniture World Theater1" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/5%201920%20x%201080%20Mp4_1.mp4", alt: "Furniture World Theater2" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/6%20FW%20July%20SM%20P3%20C2_1.mp4", alt: "Furniture World SM4" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/7%20FW%20July%20SM%20P2%20C2_1.mp4", alt: "Furniture World SM5" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/8%20FW%20July%20SM%20P1%20C4%20M2_1.mp4", alt: "Furniture World SM6" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/9%20FW%20June%20SM%2050_%20Off%201%20C1_1.mp4", alt: "Furniture World SM7" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/10%20FW%20July%20SM%20A4%20C1_1.mp4", alt: "Furniture World SM8" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/11%20FW%20Clearance%20Sale%20C2_1.mp4", alt: "Furniture World SM9" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/12%20FW%20Sep%20P1_1.mp4", alt: "Furniture World SM10" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/13%20FW%20Sep%20P2_1.mp4", alt: "Furniture World SM11" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/14%20FW%20Sep%20P6_1.mp4", alt: "Furniture World SM12" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/15%20Dec%20SM%201_1.mp4", alt: "Furniture World SM13" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/16%20Dec%20SM%202_1.mp4", alt: "Furniture World SM14" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/17%20Dec%20SM%203_1.mp4", alt: "Furniture World SM15" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/18%20FW%20May%20SM%20Product%201_1.mp4", alt: "Furniture World SM16" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/19%20FW%20Reel%201%20C1_1.mp4", alt: "Furniture World SM17" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/20%20FW%20July%20SM%20A2%20C1_1.mp4", alt: "Furniture World SM18" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/21%20FW%20June%20SM%20Product%201_1.mp4", alt: "Furniture World SM19" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/22%20FW%20June%20SM%20Product%202_1.mp4", alt: "Furniture World SM20" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/23%20FW%20June%20SM%20Product%203_1.mp4", alt: "Furniture World SM21" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/24%20FW%20Aug%20SM%20P2_1.mp4", alt: "Furniture World SM22" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/25%20FW%20Aug%20SM%20P3_1.mp4", alt: "Furniture World SM23" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/26%20FW%20Aug%20SM%20P4_1.mp4", alt: "Furniture World SM24" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/27%20FW%20Christmas%20Var1%20C3_1.mp4", alt: "Furniture World SM25" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/28%20FW%20Dussehra_1.mp4", alt: "Furniture World SM26" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Furniture%20world/29%20FW%20Eid%20C3_1.mp4", alt: "Furniture World SM27" },
        ]
      },
    ]
  },
   "jewellery-by-nikitha":
  {
    clientName: "Jewellery By Nikitha",
    clientDescription: "A luxury jewelry brand offering handcrafted gold, diamond, and bridal jewelry collections.",
    role: {
      title: "My Role",
      description: "Animated motion graphics and edited promotional videos for digital campaigns."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Jewellery%20by%20Nikitha/1%20JBN%20LightWeight%20Var3%20C2_1.mp4", alt: "Jewellery By Nikitha V1" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Jewellery%20by%20Nikitha/2%20JBN%20LightWeight%20C2%20Var1_1.mp4", alt: "Jewellery By Nikitha V2" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Jewellery%20by%20Nikitha/3%20JBN%20LightWeight%20Var4%20C1_1.mp4", alt: "Jewellery By Nikitha V3" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Jewellery%20by%20Nikitha/4%20JBN%20VD%20C2%20(High-Res)_1.mp4", alt: "Jewellery By Nikitha V4" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Jewellery%20by%20Nikitha/5%20JBN%20galentine_s%20day%20C1%20(High-Res)_1.mp4", alt: "Jewellery By Nikitha V5" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Jewellery%20by%20Nikitha/6%20JBN%20Last%20Minute%20Gift%20C1%20(High-Res)_1.mp4", alt: "Jewellery By Nikitha V6" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Jewellery%20by%20Nikitha/7%20JBN%20Store%20Ambiance%20C3%20%5BHigh-Res%5D_1.mp4", alt: "Jewellery By Nikitha V7" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Jewellery%20by%20Nikitha/8%20JBN%20LightWeight%20Var6%20C4%20%5B%20High-Res%20%5D_1.mp4", alt: "Jewellery By Nikitha V8" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Jewellery%20by%20Nikitha/9%20JBN%20Promise%20day%20C1%20(High-Res)_1.mp4", alt: "Jewellery By Nikitha V9" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Jewellery%20by%20Nikitha/10%20VBN%20Valentine%20Day%20C2%20(%20High-Res)_1.mp4", alt: "Jewellery By Nikitha V10" },
        ]
      },
    ]
  },
   "medone-hospitals":
  {
    clientName: "Medone Hospitals",
    clientDescription: "A healthcare institution providing multi-specialty medical services, diagnostics, and patient care.",
    role: {
      title: "My Role",
      description: "Animated motion graphics, social media campaigns, theatre advertisements, and video editing."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Medone%20Hospitals/0%20MedOne%20TheaterAd%20C2_1.mp4", alt: "Medone V1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Medone%20Hospitals/1%20Slide%20V2%20C4_1.mp4", alt: "Medone V2" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Medone%20Hospitals/2%20Theatre%20Sllides%20V2%2020%20Sec_s%20male%20C3_1.mp4", alt: "Medone V3" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Medone%20Hospitals/3%2090Sec%20Slide%20C3(%20some%20added%20and%20copy%20changed)_1.mp4", alt: "Medone V4" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Medone%20Hospitals/4%20MedOne%20Theatre%20Sllides%2025%20Sec_s%20C3%20Verticial%20C6_1.mp4", aspectRatio: "9:16", alt: "Medone V5" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Medone%20Hospitals/5%20Dr.R.Swathi_1.mp4", alt: "Medone V6" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Medone%20Hospitals/6%20Dr.Thakur%20Abhijeet%20Singh_1.mp4", alt: "Medone V7" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Medone%20Hospitals/7%20MedOne%20Feb%20SM%2024x7%20Ready%20C3_1.mp4", aspectRatio: "9:16", alt: "Medone V8" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Medone%20Hospitals/8%20MedOne%20Feb%20SM%20Valentine_s%20Day%20C2_1.mp4", aspectRatio: "9:16", alt: "Medone V9" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Medone%20Hospitals/9%20MedOne%20Feb%20SM%20World%20Cancer%20Day%20C3_1.mp4", aspectRatio: "9:16", alt: "Medone V10" },
        ]
      },
    ]
  },
   "sindhu-hospitals":
  {
    clientName: "Sindhu Hospitals",
    clientDescription: "A healthcare institution providing multi-specialty medical services and patient care.",
    role: {
      title: "My Role",
      description: "Created a 3D gift box concept model for presentation and designed lower-third graphics for video content."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Sindhu%20Hospitals/1%20V%20C2_1.mp4", alt: "Sindhu Hospitals V1" }
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Sindhu%20Hospitals/2%203d%20Box1.webp", alt: "Sindhu Hospitals Img1" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Sindhu%20Hospitals/3%203d%20Box2.webp", alt: "Sindhu Hospitals Img2" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Sindhu%20Hospitals/4%203d%20Box3.webp", alt: "Sindhu Hospitals Img3" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Sindhu%20Hospitals/5%20Color%202%20V%20C1_1.mp4", alt: "Sindhu Hospitals V2" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Sindhu%20Hospitals/6%20Color%203%20V%20C1_1.mp4", alt: "Sindhu Hospitals V3" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Sindhu%20Hospitals/7%20Sinshu%20Hospital%20LT%20A2%20C1_1.mp4", aspectRatio: "1:1", alt: "Sindhu Hospitals V4" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Sindhu%20Hospitals/8%20Sinshu%20Hospital%20LT%20A3%20C1_1.mp4", alt: "Sindhu Hospitals V5" },
        ]
      },
    ]
  },
   "portions-or-paradise":
  {
    clientName: "Portions or Paradise",
    clientDescription: "A science-backed skin and hair care brand focused on evidence-based formulations and luxury wellness products.",
    role: {
      title: "My Role",
      description: "Created 3D product models, packaging design visualizations, high-quality renders, and product animation videos."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Portions%20or%20Paradise/1%2001%20Video.mp4", alt: "POP V1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Portions%20or%20Paradise/2%2002.webp", alt: "POP Img1" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Portions%20or%20Paradise/3%20N%20P.webp", alt: "POP Img2" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Portions%20or%20Paradise/4%20editing_1.mp4", alt: "POP V2" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Portions%20or%20Paradise/5%20E%20L.mp4", alt: "POP V3" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Portions%20or%20Paradise/6%20pop%20products_viseo_1.mp4", alt: "POP V4" },
        ]
      },
    ]
  },
   "mana-ganuga":
  {
    clientName: "Mana Ganuga",
    clientDescription: "Seasonal promotional video utilizing vector animations and clean typography to highlight limited-time store offers and clearance campaigns.",
    role: {
      title: "My Role",
      description: "2D Vector Animation and Kinetic Typography. I created the clean text animations and layout graphics."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "assets/works/Furniture World.jpg", alt: "Furniture World Sale Feature" }
        ]
      },
      {
        type: "description_box",
        title: "Promotional Motion Graphics Campaign",
        description: "Typography-focused layouts highlighting store discounts, brand alignments, and operating hours during the holiday sale season."
      }
    ]
  },
   "raghava":
  {
    clientName: "Capital 45 & Iiris by Raghava",
    clientDescription: "Premium residential real estate projects by Raghava Developers offering modern luxury living spaces.",
    role: {
      title: "My Role",
      description: "Created 3D construction barrier wall visuals for marketing for Capital 45, and designed a 3D conceptual gift box model for VIP guests for Iiris."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Raghava/Capital%20Wall%201.webp", alt: "Captial 45 Img1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Raghava/Capital%20Wall%202.webp", alt: "Captial 45 Img2" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Raghava/Capital%20Wall%203.webp", alt: "Captial 45 Img3" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Raghava/Capital%20Wall%204.webp", alt: "Captial 45 Img4" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Raghava/Capital%20Wall%205.webp", alt: "Captial 45 Img5" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Raghava/Capital%20Wall%206.webp", alt: "Captial 45 Img6" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Raghava/iris%201.webp", alt: "Iris Img1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Raghava/iris%202.webp", alt: "Iris Img2" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Raghava/iris%203.webp", alt: "Iris Img3" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Raghava/iris%204.webp", alt: "Iris Img4" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Raghava/iris%205.webp", alt: "Iris Img5" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Raghava/iris%206.webp", alt: "Iris Img6" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Raghava/iris%207.webp", alt: "Iris Img7" },
        ]
      },
    ]
  },
   "vian-properties":
  {
    clientName: "Vian Properties",
    clientDescription: "A real estate company developing residential and commercial property projects with modern infrastructure and lifestyle-focused communities.",
    role: {
      title: "My Role",
      description: "Animated motion graphics, festival campaign videos, social media content, video editing, and logo animations for multiple property projects."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Vian%20Properties/1%20Vian%20Event%20C5_1.mp4", alt: "Vian V1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Vian%20Properties/2%20Vian%20Mira%20Logo%20Animation%20C3%20High-Res_1.mp4", alt: "Vian V2" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Vian%20Properties/3%20Vian%20Valley%20C2%20High-Res_1.mp4", alt: "Vian V3" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Vian%20Properties/4%20Vian%20Ugadi%20Pic's%20C1_1.mp4", alt: "Vian V4" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Vian%20Properties/5%20Vian%20Ambedkar%20Jayanti%20C1%20%5BHigh-Res%5D_1.mp4", alt: "Vian V5" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Vian%20Properties/6%20WTB%20Ugadi%20C4_1.mp4", alt: "Vian V6" },
        ]
      },
    ]
  },
   "andoorhi":
  {
    clientName: "Andoorhi",
    clientDescription: "A yoga and wellness institute focused on self-exploration, inner balance, and holistic well-being through traditional yoga practices.",
    role: {
      title: "My Role",
      description: "Created 3D product models, high-quality renders, and product animation videos for visual branding."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Andoorhi/Andoorhi%203D%20Product%20Showcase.mp4", alt: "andoorhi V1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Andoorhi/ahi-12.jpg", alt: "Furniture World Sale Feature" },
        ]
      },
    ]
  },
   "million-plast":
  {
    clientName: "Million Plast",
    clientDescription: "A manufacturing company specializing in PVC solutions and plastic-based industrial products.",
    role: {
      title: "My Role",
      description: "Created 3D product models, high-quality renders, and product animation videos."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Million%20Plast/1%20Million%20Plast%20all.webp", alt: "Million Plast Img1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Million%20Plast/2%20Million%20Plast%20all.webp", alt: "Million Plast Img2" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Million%20Plast/3%20Million%20Plast%20all.webp", alt: "Million Plast Img3" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Million%20Plast/4%20JB.mp4", alt: "Million Plast V1" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Million%20Plast/5%20FJ.mp4", alt: "Million Plast V2" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Million%20Plast/6%20djb%20final.mp4", alt: "Million Plast V3" },
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Million%20Plast/7%20T%20V.mp4", alt: "Million Plast V4" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Million%20Plast/8%20MP1.webp", alt: "Million Plast Img4" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Million%20Plast/9%20MP2.webp", alt: "Million Plast Img5" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Million%20Plast/10%20MP3.webp", alt: "Million Plast Img6" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Million%20Plast/11%20MP4.webp", alt: "Million Plast Img7" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Million%20Plast/12%20MP5.webp", alt: "Million Plast Img8" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Million%20Plast/13%20MP6.webp", alt: "Million Plast Img9" },
        ]
      },
    ]
  },
   "lake-city":
  {
    clientName: "Lake City by Incor",
    clientDescription: "large-scale real estate township project offering modern residential apartments with extensive amenities and lakefront living in Hyderabad.",
    role: {
      title: "My Role",
      description: "Created 3D models for digital campaign visuals and produced animation videos."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Lake%20City/Lake%20City%20p0.webp", alt: "Lake City 1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "1:1",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Lake%20City/Amb%20V.mp4", alt: "Lake City 2" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Lake%20City/Lake%20City%20p1.webp", alt: "Lake City 3" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Lake%20City/Lake%20City%20p2.webp", alt: "Lake City 4" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Lake%20City/Lake%20City%20p3.webp", alt: "Lake City 5" },
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Lake%20City/Lake%20City%20p4.webp", alt: "Lake City 6" },
        ]
      },
    ]
  },
   "jonshon-gammar-school":
  {
    clientName: "Jonshon Gammar School",
    clientDescription: "An ICSE-affiliated educational institution in Hyderabad focused on holistic learning, academic excellence, and co-curricular development.",
    role: {
      title: "My Role",
      description: "Animated motion graphics for website content, 3D product models, packaging box visuals, and animation videos showcasing the product experience for kids learning and development."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Johnson%20Grammar%20School/JGS%20V1.mp4", alt: "JGS V1" }
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Johnson%20Grammar%20School/JGS%20V2.mp4", alt: "JGS V2" }
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Johnson%20Grammar%20School/M%20V1_1.mp4", alt: "JGS V3" }
        ]
      },
    ]
  },
   "ameenji":
  {
    clientName: "Ameenji",
    clientDescription: "A leading manufacturer of engineered rubber products for infrastructure, railway, and industrial applications.",
    role: {
      title: "My Role",
      description: "Created 3D product models, high-quality renders for pitching presentations."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Ameenji/ameenji%201.webp", alt: "Ameenji 1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Ameenji/ameenji%202.webp", alt: "Ameenji 2" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Ameenji/ameenji%203.webp", alt: "Ameenji 3" },
        ]
      },
    ]
  },
   "coromandel":
  {
    clientName: "Coromandel",
    clientDescription: "A leading agri-solutions company providing fertilizers, crop protection products, and farming solutions to support agricultural productivity in India.",
    role: {
      title: "My Role",
      description: "Created motion graphics video focused on product awareness and benefits for farmers, highlighting effectiveness and agricultural value."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Coramandel/Coramandel%20Nano%20DAP%20C9_1.mp4", alt: "Coramandel V1" },
        ]
      },
      {
        type: "media_group",
        aspectRatio: "9:16",
        items:
        [
          { type: "video", url: "https://pub-b39429eb77fd432e88a703c94a77981e.r2.dev/Coramandel/Coromandel%20Nano%20DAP%20(realistic)%20C7_1.mp4", alt: "Coramandel V2" },
        ]
      },
    ]
  },
   "arugu-restuarant":
  {
    clientName: "Arugu Kitchen",
    clientDescription: "Seasonal promotional video utilizing vector animations and clean typography to highlight limited-time store offers and clearance campaigns.",
    role: {
      title: "My Role",
      description: "2D Vector Animation and Kinetic Typography. I created the clean text animations and layout graphics."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "assets/works/Furniture World.jpg", alt: "Furniture World Sale Feature" }
        ]
      },
      {
        type: "description_box",
        title: "Promotional Motion Graphics Campaign",
        description: "Typography-focused layouts highlighting store discounts, brand alignments, and operating hours during the holiday sale season."
      }
    ]
  },
   "ikshara":
  {
    clientName: "Ikshara",
    clientDescription: "Seasonal promotional video utilizing vector animations and clean typography to highlight limited-time store offers and clearance campaigns.",
    role: {
      title: "My Role",
      description: "2D Vector Animation and Kinetic Typography. I created the clean text animations and layout graphics."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "assets/works/Furniture World.jpg", alt: "Furniture World Sale Feature" }
        ]
      },
      {
        type: "description_box",
        title: "Promotional Motion Graphics Campaign",
        description: "Typography-focused layouts highlighting store discounts, brand alignments, and operating hours during the holiday sale season."
      }
    ]
  },
   "idaa-restuarant":
  {
    clientName: "Idaa Restaurant",
    clientDescription: "Seasonal promotional video utilizing vector animations and clean typography to highlight limited-time store offers and clearance campaigns.",
    role: {
      title: "My Role",
      description: "2D Vector Animation and Kinetic Typography. I created the clean text animations and layout graphics."
    },
    sections:
    [
      {
        type: "media_group",
        aspectRatio: "16:9",
        items:
        [
          { type: "image", url: "assets/works/Furniture World.jpg", alt: "Furniture World Sale Feature" }
        ]
      },
      {
        type: "description_box",
        title: "Promotional Motion Graphics Campaign",
        description: "Typography-focused layouts highlighting store discounts, brand alignments, and operating hours during the holiday sale season."
      }
    ]
  },
};
