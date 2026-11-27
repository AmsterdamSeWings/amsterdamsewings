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
    photos: [],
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
    photos: [],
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
