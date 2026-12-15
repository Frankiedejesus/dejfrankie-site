/**
 * SITE CONTENT
 * ------------------------------------------------------------------
 * All editable content lives here, separated from markup/logic.
 * Edit this file to add/remove/reorder services and projects,
 * update contact info, or change social links — no HTML editing
 * required for content changes.
 * ------------------------------------------------------------------
 */

const SITE = {
  name: "Frankie De Jesus",
  handle: "@dejfrankie",
  positioning: "Creative · Content · Culture · Entrepreneurship",
  siteUrl: "https://dejfrankie.com", // placeholder — update once domain is live
};

const CONTACT = {
  instagramHandle: "@dejfrankie",
  instagramUrl: "https://instagram.com/dejfrankie",
  phone: "732-703-8998",
  phoneHref: "tel:+17327038998",
  email: "dejfrankie@yahoo.com",
  emailHref: "mailto:dejfrankie@yahoo.com",
};

/**
 * SERVICES
 * Two aliases, each with the same sections used in the Work tab.
 * Add, remove, or reorder items to change what's offered. `includes` is
 * an optional list of specifics shown as small tags on the card.
 */
const SERVICE_GROUPS = [
  {
    slug: "dejfrankie",
    label: "DejFrankie",
    tagline: "Content, culture and what's in front of the camera.",
    items: [
      {
        title: "UGC",
        outcome: "Authentic, native-feeling content that performs like a real recommendation, not an ad.",
      },
      {
        title: "Social Dancing",
        outcome: "Content built around salsa and social dance culture: the music, the community, and what people get out of moving together.",
      },
      {
        title: "Content",
        outcome: "Short-form video and social content built around what your audience actually wants to watch, with strategy behind every post.",
      },
      {
        title: "Modeling",
        outcome: "On-camera presence for brand campaigns and visual content, from someone who also knows what happens behind the lens.",
      },
    ],
  },
  {
    slug: "dejtechs",
    label: "DejTechs",
    tagline: "Design and web work, built to look like you.",
    items: [
      {
        title: "Advertisement Design",
        outcome: "Promo graphics and short reels that look like they belong to your brand or event, not a template with your name dropped in.",
        includes: ["Flyer Design", "Reel Creation"],
      },
      {
        title: "Creator Portfolios",
        outcome: "A clean home on the web for a creator's work, bio and contact info, so brands know exactly where to look.",
      },
      {
        title: "Business Websites",
        outcome: "A clean, fast website built around your business, so people can find you and know what to do next.",
      },
    ],
  },
];

/**
 * WORK GROUPS
 * The Work dropdown, the Work page filters and the project cards all read
 * from this. Two groups, each with its own sections. Slugs are used in
 * URLs (work.html?group=dejfrankie&section=ugc) and must match the
 * `group` / `section` values on PROJECTS below.
 */
const WORK_GROUPS = [
  {
    slug: "dejfrankie",
    label: "DejFrankie",
    sections: [
      { slug: "ugc", label: "UGC" },
      { slug: "social-dancing", label: "Social Dancing" },
      { slug: "content", label: "Content" },
      { slug: "modeling", label: "Modeling" },
    ],
  },
  {
    slug: "dejtechs",
    label: "DejTechs",
    sections: [
      { slug: "advertisement-design", label: "Advertisement Design" },
      { slug: "creator-portfolios", label: "Creator Portfolios" },
      { slug: "business-websites", label: "Business Websites" },
    ],
  },
];

/**
 * MODELING PHOTOS
 * Shown as a gallery when someone opens Work > DejFrankie > Modeling.
 * To add a photo: put the full-size file in assets/images/modeling/ and a
 * ~640px-wide copy in assets/images/modeling/thumbs/, then add a line here
 * (w/h = full-size pixels, tw/th = thumbnail pixels). Always write real alt text.
 * Some photos carry the photographer's own watermark; keep it in place.
 */
const MODELING_PHOTOS = [
  { src: "assets/images/modeling/modeling-01.jpg", thumb: "assets/images/modeling/thumbs/modeling-01.jpg", w: 1438, h: 1800, tw: 640, th: 801, alt: "Studio portrait of Frankie against a black background, lit from the front in warm monochrome" },
  { src: "assets/images/modeling/modeling-02.jpg", thumb: "assets/images/modeling/thumbs/modeling-02.jpg", w: 1800, h: 1200, tw: 640, th: 427, alt: "Frankie standing with hands in his pockets in front of a white coupe in a dark parking garage, black and white" },
  { src: "assets/images/modeling/modeling-03.jpg", thumb: "assets/images/modeling/thumbs/modeling-03.jpg", w: 1200, h: 1800, tw: 640, th: 960, alt: "Frankie smiling in sunglasses and a black tee, leaning on a metal railing with palm trees behind him" },
  { src: "assets/images/modeling/modeling-04.jpg", thumb: "assets/images/modeling/thumbs/modeling-04.jpg", w: 1289, h: 1800, tw: 640, th: 894, alt: "Frankie in sunglasses and jeans leaning against a white corner wall in warm evening light" },
  { src: "assets/images/modeling/modeling-05.jpg", thumb: "assets/images/modeling/thumbs/modeling-05.jpg", w: 1321, h: 1800, tw: 640, th: 872, alt: "Frankie with arms crossed in sunglasses and a black tee, glancing sideways in front of a weathered wooden door" },
  { src: "assets/images/modeling/modeling-06.jpg", thumb: "assets/images/modeling/thumbs/modeling-06.jpg", w: 1200, h: 960, tw: 640, th: 512, alt: "Close-up black-and-white portrait of Frankie looking off to the side, arms folded in the foreground" },
  { src: "assets/images/modeling/modeling-07.jpg", thumb: "assets/images/modeling/thumbs/modeling-07.jpg", w: 1800, h: 1200, tw: 640, th: 427, alt: "Frankie standing with arms crossed beside a white coupe in a dark parking garage, black and white" },
  { src: "assets/images/modeling/modeling-08.jpg", thumb: "assets/images/modeling/thumbs/modeling-08.jpg", w: 1800, h: 1419, tw: 640, th: 504, alt: "Frankie smiling up toward the light in aviator sunglasses against a grey and white wall" },
  { src: "assets/images/modeling/modeling-09.jpg", thumb: "assets/images/modeling/thumbs/modeling-09.jpg", w: 1071, h: 1800, tw: 640, th: 1075, alt: "Frankie standing with hands in his pockets against a split grey and white wall" },
  { src: "assets/images/modeling/modeling-10.jpg", thumb: "assets/images/modeling/thumbs/modeling-10.jpg", w: 1401, h: 1800, tw: 640, th: 822, alt: "Frankie with arms crossed in sunglasses and a black tee against a black and white wall" },
  { src: "assets/images/modeling/modeling-11.jpg", thumb: "assets/images/modeling/thumbs/modeling-11.jpg", w: 1440, h: 1800, tw: 640, th: 800, alt: "Frankie leaning on a railing in sunglasses and a black tee, looking off to the side" },
  { src: "assets/images/modeling/modeling-12.jpg", thumb: "assets/images/modeling/thumbs/modeling-12.jpg", w: 1200, h: 1800, tw: 640, th: 960, alt: "Frankie with arms crossed in sunglasses, leaning against a blue wall and a wooden door" },
  { src: "assets/images/modeling/modeling-13.jpg", thumb: "assets/images/modeling/thumbs/modeling-13.jpg", w: 1200, h: 960, tw: 640, th: 512, alt: "Frankie sitting on a wooden porch with an arm across his knee, black and white" },
  { src: "assets/images/modeling/modeling-14.jpg", thumb: "assets/images/modeling/thumbs/modeling-14.jpg", w: 1800, h: 1200, tw: 640, th: 427, alt: "Frankie crouching next to a white coupe in a dark parking garage, black and white" },
  { src: "assets/images/modeling/modeling-15.jpg", thumb: "assets/images/modeling/thumbs/modeling-15.jpg", w: 1560, h: 1511, tw: 640, th: 620, alt: "Frankie in a white tee and black cargo pants, holding a hat in front of a brick wall painted with sheet music" },
  { src: "assets/images/modeling/modeling-16.jpg", thumb: "assets/images/modeling/thumbs/modeling-16.jpg", w: 789, h: 1024, tw: 640, th: 831, alt: "Frankie smiling over his shoulder in front of a barn door, black tee and jeans" },
  { src: "assets/images/modeling/modeling-17.jpg", thumb: "assets/images/modeling/thumbs/modeling-17.jpg", w: 715, h: 1024, tw: 640, th: 917, alt: "Frankie leaning against a barn door, looking off to the side in a black tee and jeans" },
  { src: "assets/images/modeling/modeling-18.jpg", thumb: "assets/images/modeling/thumbs/modeling-18.jpg", w: 1024, h: 1024, tw: 640, th: 640, alt: "Portrait of Frankie in a black tee and bead necklace against a barn door" },
  { src: "assets/images/modeling/modeling-19.jpg", thumb: "assets/images/modeling/thumbs/modeling-19.jpg", w: 400, h: 460, tw: 400, th: 460, alt: "Frankie in a black tee and bead necklace looking to the side in front of an X-braced barn door" },
  { src: "assets/images/modeling/modeling-20.jpg", thumb: "assets/images/modeling/thumbs/modeling-20.jpg", w: 371, h: 500, tw: 371, th: 500, alt: "Frankie leaning in front of an X-braced barn door, tattooed arm in view, looking off to the side" },
  { src: "assets/images/modeling/modeling-21.jpg", thumb: "assets/images/modeling/thumbs/modeling-21.jpg", w: 400, h: 490, tw: 400, th: 490, alt: "Frankie holding on to a barn door, looking at the camera over his shoulder" },
  { src: "assets/images/modeling/modeling-22.jpg", thumb: "assets/images/modeling/thumbs/modeling-22.jpg", w: 500, h: 386, tw: 500, th: 386, alt: "Side-profile portrait of Frankie in a bead necklace against a wooden barn door" },
  { src: "assets/images/modeling/modeling-23.jpg", thumb: "assets/images/modeling/thumbs/modeling-23.jpg", w: 400, h: 572, tw: 400, th: 572, alt: "Frankie with both hands on a barn door, looking back at the camera" },
  { src: "assets/images/modeling/modeling-24.jpg", thumb: "assets/images/modeling/thumbs/modeling-24.jpg", w: 400, h: 594, tw: 400, th: 594, alt: "Frankie sitting on porch steps holding a phone and looking up and away" },
  { src: "assets/images/modeling/modeling-25.jpg", thumb: "assets/images/modeling/thumbs/modeling-25.jpg", w: 400, h: 594, tw: 400, th: 594, alt: "Frankie sitting on porch steps holding a phone and looking up and away, black and white" },
  { src: "assets/images/modeling/modeling-26.jpg", thumb: "assets/images/modeling/thumbs/modeling-26.jpg", w: 400, h: 303, tw: 400, th: 303, alt: "Frankie sitting on a porch with one leg stretched out and an arm on his knee" },
  { src: "assets/images/modeling/modeling-27.jpg", thumb: "assets/images/modeling/thumbs/modeling-27.jpg", w: 720, h: 1080, tw: 640, th: 960, alt: "Frankie in a black tee and blue striped jeans, seated on a mossy concrete block beside a rusted pipe column, one hand in his pocket" },
  { src: "assets/images/modeling/modeling-28.jpg", thumb: "assets/images/modeling/thumbs/modeling-28.jpg", w: 720, h: 1080, tw: 640, th: 960, alt: "Frankie leaning against a rusted corrugated metal wall in a black tee and striped jeans, hands in his pockets, one boot propped on the wall" },
  { src: "assets/images/modeling/modeling-29.jpg", thumb: "assets/images/modeling/thumbs/modeling-29.jpg", w: 1080, h: 1620, tw: 640, th: 960, alt: "Close portrait of Frankie in a grey tee and gold rope chain, lit from the side against a dark background" },
  { src: "assets/images/modeling/modeling-30.jpg", thumb: "assets/images/modeling/thumbs/modeling-30.jpg", w: 810, h: 1080, tw: 640, th: 853, alt: "Black-and-white portrait of Frankie with arms crossed, leaning on a window frame and looking off to the side" },
  { src: "assets/images/modeling/modeling-31.jpg", thumb: "assets/images/modeling/thumbs/modeling-31.jpg", w: 720, h: 1080, tw: 640, th: 960, alt: "Black-and-white close portrait of Frankie glancing sideways past a window frame, wearing a chain necklace" },
];

/**
 * PROJECTS
 * Add a project by copying one object. `group` and `section` are slugs
 * from WORK_GROUPS. Set `placeholder: false` and add a real `link` once
 * the work is ready (only high performers for DejFrankie content).
 */
const PROJECTS = [
  {
    title: "UGC Reel 1",
    group: "dejfrankie",
    section: "ugc",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DeuiKZFBjIN/",
    // thumbnail: "assets/images/ugc/ugc-01.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from UGC reel 1",
    placeholder: false,
  },
  {
    title: "UGC Reel 2",
    group: "dejfrankie",
    section: "ugc",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/Dee7YuChpdg/",
    // thumbnail: "assets/images/ugc/ugc-02.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from UGC reel 2",
    placeholder: false,
  },
  {
    title: "UGC Reel 3",
    group: "dejfrankie",
    section: "ugc",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DbEvargu47-/",
    // thumbnail: "assets/images/ugc/ugc-03.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from UGC reel 3",
    placeholder: false,
  },
  {
    title: "Social Dancing Reel 1",
    group: "dejfrankie",
    section: "social-dancing",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DfLfK_dNHuP/",
    // thumbnail: "assets/images/dancing/dancing-01.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from social dancing reel 1",
    placeholder: false,
  },
  {
    title: "Social Dancing Reel 2",
    group: "dejfrankie",
    section: "social-dancing",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DdkhME1pgNt/",
    // thumbnail: "assets/images/dancing/dancing-02.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from social dancing reel 2",
    placeholder: false,
  },
  {
    title: "Social Dancing Reel 3",
    group: "dejfrankie",
    section: "social-dancing",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DdhjpgEhtg3/",
    // thumbnail: "assets/images/dancing/dancing-03.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from social dancing reel 3",
    placeholder: false,
  },
  {
    title: "Social Dancing Reel 4",
    group: "dejfrankie",
    section: "social-dancing",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DbEUyoDBsRP/",
    // thumbnail: "assets/images/dancing/dancing-04.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from social dancing reel 4",
    placeholder: false,
  },
  {
    title: "Social Dancing Reel 5",
    group: "dejfrankie",
    section: "social-dancing",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DawMdvtgBWr/",
    // thumbnail: "assets/images/dancing/dancing-05.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from social dancing reel 5",
    placeholder: false,
  },
  {
    title: "Social Dancing Reel 6",
    group: "dejfrankie",
    section: "social-dancing",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/Daiu4PvRYsb/",
    // thumbnail: "assets/images/dancing/dancing-06.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from social dancing reel 6",
    placeholder: false,
  },
  {
    title: "Social Dancing Reel 7",
    group: "dejfrankie",
    section: "social-dancing",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DaKNW0qp9zS/",
    // thumbnail: "assets/images/dancing/dancing-07.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from social dancing reel 7",
    placeholder: false,
  },
  {
    title: "Social Dancing Reel 8",
    group: "dejfrankie",
    section: "social-dancing",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DZSubTMx1s2/",
    // thumbnail: "assets/images/dancing/dancing-08.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from social dancing reel 8",
    placeholder: false,
  },
  {
    title: "Social Dancing Reel 9",
    group: "dejfrankie",
    section: "social-dancing",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DZAo_H8BQd1/",
    // thumbnail: "assets/images/dancing/dancing-09.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from social dancing reel 9",
    placeholder: false,
  },
  {
    title: "Social Dancing Reel 10",
    group: "dejfrankie",
    section: "social-dancing",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DZDr4E5Bqz4/",
    // thumbnail: "assets/images/dancing/dancing-10.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from social dancing reel 10",
    placeholder: false,
  },
  {
    title: "Social Dancing Reel 11",
    group: "dejfrankie",
    section: "social-dancing",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DZNfrNXQWKm/",
    // thumbnail: "assets/images/dancing/dancing-11.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from social dancing reel 11",
    placeholder: false,
  },
  {
    title: "Social Dancing Reel 12",
    group: "dejfrankie",
    section: "social-dancing",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DYchiq1gNkN/",
    // thumbnail: "assets/images/dancing/dancing-12.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from social dancing reel 12",
    placeholder: false,
  },
  {
    title: "Social Dancing Reel 13",
    group: "dejfrankie",
    section: "social-dancing",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DWjguHGAMUs/",
    // thumbnail: "assets/images/dancing/dancing-13.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from social dancing reel 13",
    placeholder: false,
  },
  {
    title: "Social Dancing Reel 14",
    group: "dejfrankie",
    section: "social-dancing",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DTGVAoUj1py/",
    // thumbnail: "assets/images/dancing/dancing-14.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from social dancing reel 14",
    placeholder: false,
  },
  {
    title: "Social Dancing Reel 15",
    group: "dejfrankie",
    section: "social-dancing",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DTLiMM8j6xb/",
    // thumbnail: "assets/images/dancing/dancing-15.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from social dancing reel 15",
    placeholder: false,
  },
  {
    title: "Social Dancing Reel 16",
    group: "dejfrankie",
    section: "social-dancing",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/dejfrankie/reel/DSi5pgEjXyZ/",
    // thumbnail: "assets/images/dancing/dancing-16.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from social dancing reel 16",
    placeholder: false,
  },
  {
    title: "Content Reel 1",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DUJCEWzDtbd/",
    // thumbnail: "assets/images/content/content-01.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 1",
    placeholder: false,
  },
  {
    title: "Content Reel 2",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/Db37fssJsFs/",
    // thumbnail: "assets/images/content/content-02.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 2",
    placeholder: false,
  },
  {
    title: "Content Reel 3",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DW1i_Hjh493/",
    // thumbnail: "assets/images/content/content-03.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 3",
    placeholder: false,
  },
  {
    title: "Content Reel 4",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DYSUs-3BL2n/",
    // thumbnail: "assets/images/content/content-04.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 4",
    placeholder: false,
  },
  {
    title: "Content Reel 5",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DOOd8LHAOFF/",
    // thumbnail: "assets/images/content/content-05.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 5",
    placeholder: false,
  },
  {
    title: "Content Reel 6",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DfFfUsKNodS/",
    // thumbnail: "assets/images/content/content-06.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 6",
    placeholder: false,
  },
  {
    title: "Content Reel 7",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DZVLDeLhqAL/",
    // thumbnail: "assets/images/content/content-07.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 7",
    placeholder: false,
  },
  {
    title: "Content Reel 8",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DXKRAHVjKhP/",
    // thumbnail: "assets/images/content/content-08.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 8",
    placeholder: false,
  },
  {
    title: "Content Reel 9",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DWhTyvkD8Wn/",
    // thumbnail: "assets/images/content/content-09.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 9",
    placeholder: false,
  },
  {
    title: "Content Reel 10",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DZOXs3WOXDQ/",
    // thumbnail: "assets/images/content/content-10.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 10",
    placeholder: false,
  },
  {
    title: "Content Reel 11",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DPbsR9gAPhB/",
    // thumbnail: "assets/images/content/content-11.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 11",
    placeholder: false,
  },
  {
    title: "Content Reel 12",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/Dai-xMnxi_f/",
    // thumbnail: "assets/images/content/content-12.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 12",
    placeholder: false,
  },
  {
    title: "Content Reel 13",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DXfE1IkDz4z/",
    // thumbnail: "assets/images/content/content-13.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 13",
    placeholder: false,
  },
  {
    title: "Content Reel 14",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DeZnRmuB_bX/",
    // thumbnail: "assets/images/content/content-14.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 14",
    placeholder: false,
  },
  {
    title: "Content Reel 15",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DOL_288gGOX/",
    // thumbnail: "assets/images/content/content-15.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 15",
    placeholder: false,
  },
  {
    title: "Content Reel 16",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DXHkd3Kpv6f/",
    // thumbnail: "assets/images/content/content-16.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 16",
    placeholder: false,
  },
  {
    title: "Content Reel 17",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DaoCI26PreF/",
    // thumbnail: "assets/images/content/content-17.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 17",
    placeholder: false,
  },
  {
    title: "Content Reel 18",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DdHX2N2s6YP/",
    // thumbnail: "assets/images/content/content-18.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 18",
    placeholder: false,
  },
  {
    title: "Content Reel 19",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DNqlpiEgwXj/",
    // thumbnail: "assets/images/content/content-19.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 19",
    placeholder: false,
  },
  {
    title: "Content Reel 20",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DbWVKmFh80i/",
    // thumbnail: "assets/images/content/content-20.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 20",
    placeholder: false,
  },
  {
    title: "Content Reel 21",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DbV5tSuJDON/",
    // thumbnail: "assets/images/content/content-21.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 21",
    placeholder: false,
  },
  {
    title: "Content Reel 22",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DZpumMog2dw/",
    // thumbnail: "assets/images/content/content-22.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 22",
    placeholder: false,
  },
  {
    title: "Content Reel 23",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DdEwSfhz7dH/",
    // thumbnail: "assets/images/content/content-23.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 23",
    placeholder: false,
  },
  {
    title: "Content Reel 24",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DeaemezglrB/",
    // thumbnail: "assets/images/content/content-24.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 24",
    placeholder: false,
  },
  {
    title: "Content Reel 25",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DaVi9-2hWpZ/",
    // thumbnail: "assets/images/content/content-25.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 25",
    placeholder: false,
  },
  {
    title: "Content Reel 26",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DfSn-45RuDH/",
    // thumbnail: "assets/images/content/content-26.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 26",
    placeholder: false,
  },
  {
    title: "Content Reel 27",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DavU99exR_f/",
    // thumbnail: "assets/images/content/content-27.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 27",
    placeholder: false,
  },
  {
    title: "Content Reel 28",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DYaLMxkSkGk/",
    // thumbnail: "assets/images/content/content-28.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 28",
    placeholder: false,
  },
  {
    title: "Content Reel 29",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DWuE2g5juwi/",
    // thumbnail: "assets/images/content/content-29.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 29",
    placeholder: false,
  },
  {
    title: "Content Reel 30",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DaI6ncigViH/",
    // thumbnail: "assets/images/content/content-30.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 30",
    placeholder: false,
  },
  {
    title: "Content Reel 31",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DVY4xVzgMz9/",
    // thumbnail: "assets/images/content/content-31.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 31",
    placeholder: false,
  },
  {
    title: "Content Reel 32",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DYvcS8pg7Qg/",
    // thumbnail: "assets/images/content/content-32.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 32",
    placeholder: false,
  },
  {
    title: "Content Reel 33",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DbGeDt2h6MH/",
    // thumbnail: "assets/images/content/content-33.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 33",
    placeholder: false,
  },
  {
    title: "Content Reel 34",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DYNJXOdg3iM/",
    // thumbnail: "assets/images/content/content-34.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 34",
    placeholder: false,
  },
  {
    title: "Content Reel 35",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/Ddj_ifXOBw4/",
    // thumbnail: "assets/images/content/content-35.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 35",
    placeholder: false,
  },
  {
    title: "Content Reel 36",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/Dalw25iBBoB/",
    // thumbnail: "assets/images/content/content-36.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 36",
    placeholder: false,
  },
  {
    title: "Content Reel 37",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DfP7703BUgX/",
    // thumbnail: "assets/images/content/content-37.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 37",
    placeholder: false,
  },
  {
    title: "Content Reel 38",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DXNN2SbjHTm/",
    // thumbnail: "assets/images/content/content-38.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 38",
    placeholder: false,
  },
  {
    title: "Content Reel 39",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/CbG0MHQFwh-/",
    // thumbnail: "assets/images/content/content-39.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 39",
    placeholder: false,
  },
  {
    title: "Content Reel 40",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/DbLnmhvBlH9/",
    // thumbnail: "assets/images/content/content-40.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 40",
    placeholder: false,
  },
  {
    title: "Content Reel 41",
    group: "dejfrankie",
    section: "content",
    description: "Watch the full reel on Instagram.",
    client: null,
    link: "https://www.instagram.com/reel/Dby-jBxBPPY/",
    // thumbnail: "assets/images/content/content-41.jpg",  // add once the cover image is saved
    thumbnailAlt: "Cover frame from content reel 41",
    placeholder: false,
  },
  {
    title: "Modeling Portfolio",
    group: "dejfrankie",
    section: "modeling",
    description: MODELING_PHOTOS.length + " photos from shoots. Tap to open the gallery.",
    client: null,
    link: "work.html?group=dejfrankie&section=modeling", // opens the gallery on this site
    internal: true,                                       // same tab, not Instagram
    thumbnail: "assets/images/modeling/thumbs/modeling-01.jpg",
    thumbnailAlt: MODELING_PHOTOS[0].alt,
    placeholder: false,
  },
  {
    title: "Project Title",
    group: "dejtechs",
    section: "advertisement-design",
    description: "Short description of the work and what it was for. Replace with a real project summary.",
    client: null,
    link: null, // add a real URL here once the work is ready
    thumbnailAlt: "Placeholder thumbnail for DejTechs: Advertisement Design",
    placeholder: true,
  },
  {
    title: "Project Title",
    group: "dejtechs",
    section: "creator-portfolios",
    description: "Short description of the work and what it was for. Replace with a real project summary.",
    client: null,
    link: null, // add a real URL here once the work is ready
    thumbnailAlt: "Placeholder thumbnail for DejTechs: Creator Portfolios",
    placeholder: true,
  },
  {
    title: "Project Title",
    group: "dejtechs",
    section: "business-websites",
    description: "Short description of the work and what it was for. Replace with a real project summary.",
    client: null,
    link: null, // add a real URL here once the work is ready
    thumbnailAlt: "Placeholder thumbnail for DejTechs: Business Websites",
    placeholder: true,
  },
];

const NAV = [
  { label: "Work", href: "work.html" },
  { label: "About", href: "about.html" },
  { label: "Services", href: "services.html" },
];


/* Intro line under "Selected work." Changes with the active filter.
 * Keys: "" (all work), "group", or "group/section". Edit the wording here. */
const WORK_INTROS = {
  "": "Portraits, dancing and short-form video, all in one place.",
  "dejfrankie": "The creator side: videos, dancing and portraits, all under my own name.",
  "dejfrankie/ugc": "UGC that feels native to the feed, made for brands that want to look like they belong there.",
  "dejfrankie/social-dancing": "No matter what, you're always going to find me on the dance floor.",
  "dejfrankie/content": "Short-form videos, commentary and stories built around what an audience actually wants to watch.",
  "dejfrankie/modeling": "Need a model? Here are some portraits and shoots I have throughout my time in the modeling scene.",
  "dejtechs": "The design side: ads, creator portfolios and websites, built under the DejTechs alias.",
  "dejtechs/advertisement-design": "Flyers, reels and ad creative made to stop the scroll and carry a clear message.",
  "dejtechs/creator-portfolios": "Portfolio sites for creators who need one clean place to send brands.",
  "dejtechs/business-websites": "Websites for businesses that need to look credible and be easy to contact."
};


/* ------------------------------------------------------------------
 * FEATURED REELS
 * Keep the Work page short. Each section shows at most this many
 * reels unless you mark specific ones with `featured: true` in
 * PROJECTS above (then only the featured ones show for that section).
 * All other links stay saved here, just hidden.
 * ------------------------------------------------------------------ */
const FEATURED_PER_SECTION = 4;
function featuredProjects(sectionSlug) {
  const all = PROJECTS.filter(p => p.group === "dejfrankie" && p.section === sectionSlug && !p.placeholder);
  const picked = all.filter(p => p.featured);
  return picked.length ? picked : all.slice(0, FEATURED_PER_SECTION);
}
