// Paths are relative to index.html. Add only approved, face-free photos.
export const site = {
  instagram: "https://www.instagram.com/amsterdamsewings/",
  email: "",
  logo: "assets/logo.webp",
  favicon: "assets/favicon.png",
};

export const categories = {
  sewing: "Sewing & Clothing",
  accessories: "Handmade Accessories",
  crochet: "Crochet Creations",
  gifts: "Handmade Gifts & Other Creations",
};

export const projects = [
  {
    id: "lace-up-corset", category: "sewing", title: "Lace-up corset top",
    description: "A handmade corset top in cream fabric with blue motifs and dark-blue ribbon lacing, paired with matching detachable sleeves.",
    materials: "Cream fabric with blue motifs and dark-blue ribbons.",
    photos: [],
  },
  {
    id: "detached-sleeves", category: "sewing", title: "Detachable lace-up sleeves",
    description: "Detachable sleeves made to match the lace-up corset top, with the same cream-and-blue fabric and dark-blue ribbons.",
    materials: "Cream fabric with blue motifs and dark-blue ribbons.",
    photos: [],
  },
  {
    id: "zipper-pouch", category: "accessories", title: "Quilted zipper pouch",
    description: "A handmade fabric pouch with quilted stitching and a zip closure.",
    photos: [
      { src: "assets/photos/pouch-on-wood.webp", alt: "Blue and cream quilted floral pouch with a dark zipper on a wooden surface" },
      { src: "assets/photos/pouch-four-views.webp", alt: "Four angles of the quilted pouch, including its open lining" },
      { src: "assets/photos/pouch-three-views.webp", alt: "Three views showing the blue floral and cream patterned sides of the pouch" },
      { src: "assets/photos/pouch-in-sunlight.webp", alt: "Quilted floral pouch in warm sunlight on a wooden table" },
    ],
  },
  {
    id: "corner-bookmarks", category: "accessories", title: "Fabric corner bookmarks",
    description: "Small sewn bookmarks that slip over the corner of a page.",
    photos: [],
  },
  {
    id: "mushroom-holder", category: "crochet", title: "Crochet mushroom lighter holder",
    description: "A small crocheted lighter holder shaped like a woodland mushroom.",
    photos: [],
  },
  {
    id: "fabric-turtles", category: "gifts", title: "Handmade fabric turtles",
    description: "Playful little turtles made from fabric.",
    photos: [],
  },
  {
    id: "upcycled-clothing", category: "sewing", title: "Upcycled & bohemian clothing",
    description: "A collection for experiments in upcycling and bohemian clothing.",
    photos: [
      { src: "assets/photos/patchwork-hoodie.webp", alt: "Patchwork hoodie with a pointed hood, spiral motif and front pocket" },
      { src: "assets/photos/paisley-top.webp", alt: "Close view of a sleeveless dark paisley top with a drawstring hem" },
    ],
  },
];

export const patterns = [
  {
    title: "Lace-Up Detached Sleeves — Free Sewing Pattern",
    description: "A planned sewing pattern for the detachable sleeves with ribbon lacing.",
    projectId: "detached-sleeves",
    measurements: [
      ["Upper arm", "26 cm"], ["Elbow", "24 cm"], ["Wrist", "15 cm"], ["Arm length", "38 cm"],
    ],
    notes: "The existing guide uses 4 cm total width ease and 2 cm length ease.",
    pdf: "",
  },
];
