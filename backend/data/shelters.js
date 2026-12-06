// Photo helpers
const dog = (w, h, id) => `https://place.dog/${w}/${h}?id=${id}`;
const cat = (w, h, id) => `https://cataas.com/cat/${id}?width=${w}&height=${h}`;
const ph = (w, h, text) => `https://placehold.co/${w}x${h}/EDE6D6/123C36?text=${encodeURIComponent(text)}&font=montserrat`;

const shelters = [
  {
    id: "kathmandu-animal-rescue",
    name: "Kathmandu Animal Rescue",
    location: "Kathmandu",
    verified: true,
    dogsAvailable: 24,
    catsAvailable: 14,
    successfulAdoptions: 380,
    description: "Nepal's longest-running rescue, focused on street dog and cat rehabilitation.",
    coverImage: ph(900, 300, "Kathmandu Animal Rescue"),
    logo: ph(160, 160, "KAR")
  },
  {
    id: "lalitpur-street-paws",
    name: "Lalitpur Street Paws",
    location: "Lalitpur",
    verified: true,
    dogsAvailable: 10,
    catsAvailable: 12,
    successfulAdoptions: 210,
    description: "A volunteer-run rescue focused on rehoming pets from Patan's older neighborhoods.",
    coverImage: ph(900, 300, "Lalitpur Street Paws"),
    logo: ph(160, 160, "LSP")
  },
  {
    id: "bhaktapur-second-chance",
    name: "Bhaktapur Second Chance",
    location: "Bhaktapur",
    verified: true,
    dogsAvailable: 9,
    catsAvailable: 7,
    successfulAdoptions: 145,
    description: "A small, dedicated shelter matching pets with families across the Bhaktapur valley.",
    coverImage: ph(900, 300, "Bhaktapur Second Chance"),
    logo: ph(160, 160, "BSC")
  },
  {
    id: "kirtipur-paws-foundation",
    name: "Kirtipur Paws Foundation",
    location: "Kathmandu Valley",
    verified: true,
    dogsAvailable: 17,
    catsAvailable: 5,
    successfulAdoptions: 98,
    description: "A foster-network rescue placing dogs and cats from the hills around Kirtipur.",
    coverImage: ph(900, 300, "Kirtipur Paws Foundation"),
    logo: ph(160, 160, "KPF")
  },
  {
    id: "patan-cat-sanctuary",
    name: "Patan Cat Sanctuary",
    location: "Lalitpur",
    verified: true,
    dogsAvailable: 0,
    catsAvailable: 26,
    successfulAdoptions: 260,
    description: "A cats-only sanctuary caring for and rehoming rescued and abandoned cats from Patan.",
    coverImage: ph(900, 300, "Patan Cat Sanctuary"),
    logo: ph(160, 160, "PCS")
  }
];

export default shelters;
