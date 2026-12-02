export const categories = {
  sewing: "Naaiwerk en kleding",
  accessories: "Handgemaakte accessoires",
  crochet: "Haakwerk",
  gifts: "Handgemaakte cadeaus en andere creaties",
};

const corsetMaterials = "Crèmekleurige stof met blauwe motieven en donkerblauwe linten.";

export const projectText = {
  "lace-up-corset": {
    title: "Korsettop met vetersluiting",
    description: "Een handgemaakte korsettop van crèmekleurige stof met blauwe motieven en een sluiting van donkerblauw lint, gecombineerd met bijpassende losse mouwen.",
    materials: corsetMaterials,
    alt: ["Voorkant van de crème met blauwe korsettop met donkerblauwe vetersluiting", "Achterkant van de korsettop met blauwe motieven en crèmekleurige schouderbandjes"],
  },
  "detached-sleeves": {
    title: "Losse mouwen met vetersluiting",
    description: "Losse mouwen die bij de korsettop passen, gemaakt van dezelfde crème met blauwe stof en afgewerkt met donkerblauwe linten.",
    materials: corsetMaterials,
    alt: ["Bijpassende crème met blauwe mouwen met lintsluitingen langs de armen", "Zij- en achterkant van de losse mouwen met donkerblauwe strikken"],
  },
  "zipper-pouch": {
    title: "Gewatteerd etui met rits",
    description: "Een handgemaakt stoffen etui met doorgestikte naden en een ritssluiting.",
    alt: ["Blauw met crèmekleurig bloemenetui met een donkere rits op hout", "Het gewatteerde etui vanuit vier hoeken, met zicht op de voering", "Drie aanzichten van het etui met blauwe bloemen en crèmekleurige motieven", "Gewatteerd bloemenetui op een houten tafel in warm zonlicht"],
  },
  "corner-bookmarks": {
    title: "Stoffen hoekboekenleggers",
    description: "Kleine genaaide boekenleggers die je over het hoekje van een bladzijde schuift.",
    alt: ["Blauwe stoffen hoekboekenlegger met een bordeauxrode flap met motief op hout", "Bordeauxrode stoffen boekenlegger om de bovenhoek van een oud boek"],
  },
  "mushroom-holder": {
    title: "Gehaakt paddenstoelenhoesje voor een aansteker",
    description: "Een klein gehaakt aanstekerhoesje in de vorm van een bospaddenstoel.",
    alt: ["Mintgroene gehaakte paddenstoel met roze stippen aan een tak", "Gehaakt paddenstoelenhoesje naast twee handgemaakte stoffen schildpadden"],
  },
  "fabric-turtles": {
    title: "Handgemaakte stoffen schildpadden",
    description: "Speelse kleine schildpadden van stof.",
    alt: ["Twee stoffen schildpadden op een boomstam met mos", "Geruite stoffen schildpad met blauwe pootjes en knoopogen", "Twee stoffen schildpadden en een gehaakte paddenstoel op hout"],
  },
  "upcycled-clothing": {
    title: "Geüpcyclede en bohemian kleding",
    description: "Een verzameling experimenten met upcycling en bohemian kleding.",
    alt: ["Patchworkhoodie met een puntcapuchon, spiraalmotief en voorzak", "Donkere mouwloze top met paisleymotief en een koord in de zoom", "Gelaagde jurk met een zwart en crèmekleurig motief in een zonnige tuin", "Zwarte bohemiantop met geborduurde rode bies en mouwen met motief"],
  },
};

export const patternText = {
  "detached-sleeves": {
    title: "Losse mouwen met vetersluiting — gratis naaipatroon",
    description: "Een naaipatroon in ontwikkeling voor losse mouwen met een lintsluiting.",
    measurementLabels: ["Bovenarm", "Elleboog", "Pols", "Armlengte"],
    notes: "De bestaande handleiding gaat uit van 4 cm extra ruimte in de breedte en 2 cm in de lengte.",
  },
};

export const ui = {
  photo: "Projectfoto volgt",
  overview: "Overzichtsfoto volgt",
  detail: "Detailfoto volgt",
  inquiry: "Stel een vraag over dit project",
  instagram: "Stel een vraag via Instagram",
  materials: "Materialen",
  process: "Over het maakproces",
  all: "Alle creaties",
  shown: count => `${count} ${count === 1 ? "creatie zichtbaar" : "creaties zichtbaar"}.`,
  download: "Download de pdf",
  pending: "De pdf volgt nadat het patroon is getest en gecontroleerd",
  patternPhoto: "Voorbeeldfoto van het patroon volgt",
  emailCopy: "Heb je een vraag over een creatie of een idee voor een samenwerking? Stuur me een e-mail of een bericht op Instagram.",
};
