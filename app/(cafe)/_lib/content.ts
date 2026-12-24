// Shared copy for every Kestle concept. Kestle, Fennick Row, Saltmarsh and
// Harlowe are invented. Anything marked `placeholder` must be swapped before
// this reads as a real business.

export const OWNER_NAME = "[my name]"; // placeholder
export const PORTFOLIO_URL = "#"; // placeholder: link to [mysite].com

export const cafe = {
  name: "Kestle",
  street: "Fennick Row",
  area: "Saltmarsh, Harlowe",
  address: "2 Fennick Row, Saltmarsh, Harlowe", // invented
  phone: "(555) 014-2290", // invented, not a real line
  phoneHref: "tel:+15550142290",
  // No maps link: the address is invented, so a "Get directions" button
  // would lead nowhere. The hero button scrolls to the drawn map instead.
  directionsHref: "",
  opens: "6:30",
  stop: "Fennick Row stop, routes 14 and 22, right across the road",
  // One line of wayfinding, matching the drawn map.
  directions: "From the Fennick Row stop (routes 14 and 22), cross at the crosswalk. We're on the corner of Tollgate Lane, next to the clinic.",
  crossStreet: "Tollgate Lane", // invented, like the rest
};

export const nav = [
  { href: "#menu", label: "Menu" },
  { href: "#morning", label: "When to come" },
  { href: "#visit", label: "Hours & directions" },
];

export const menu = [
  {
    name: "Filter coffee",
    note: "Refills are $1.50 for as long as you're sitting down",
    price: "3.00",
  },
  { name: "Flat white", note: "Double shot, whole or oat", price: "4.20" },
  {
    name: "Depot tea",
    note: "Strong black tea, milk, two sugars unless you say otherwise",
    price: "2.50",
  },
  {
    name: "Cardamom bun",
    note: "Out at 7:15, usually gone by 10",
    price: "4.00",
  },
  {
    name: "Egg roll",
    note: "Soft scrambled egg and chives on milk bread",
    price: "6.50",
  },
  {
    name: "Soup and bread",
    note: "From noon. Today's soup goes up on the board",
    price: "7.50",
  },
];

export const morning = [
  { time: "6:30", text: "Doors open. The filter's already brewed for the depot crew." },
  { time: "7:15", text: "Cardamom buns come out. Ask for one from the middle of the tray." },
  { time: "8:45", text: "School run. Strollers fit by the window, and we'll move a stool." },
  { time: "10:00", text: "The buns are usually gone by now. Sorry." },
  { time: "12:00", text: "Soup's on. Today's is written up on the board." },
  { time: "2:45", text: "Last orders. We close at 3." },
];

export const space = {
  title: "Fourteen stools and a window bench",
  body:
    "One long oak counter, the bench in the front window and the green tiles the tram company put up in 1931. The day's specials go up on the old departure board on the back wall.",
};

export const story = {
  title: "It used to sell tram tickets",
  body: [
    "The trams stopped running down Fennick Row in 1974. The office became a key cutter's, then sat empty for six years.",
    "We took the lease in 2021, scraped forty years of paint off the tiles and kept the departure board, mostly because it was too heavy to move. Marta Reyes bakes from 5 every morning. Joel Brandt runs the counter.",
  ],
};

// All three are placeholders until there are real reviews.
export const regulars = [
  {
    quote: "I'm on the 6:40 out of the depot. My tea's poured before I'm through the door.",
    who: "Dee, bus driver",
  },
  {
    quote: "After a night shift it's the only thing open that isn't a vending machine.",
    who: "Sam, nurse at the clinic next door",
  },
  {
    quote: "My dog gets the corner of my bun. Don't tell them.",
    who: "Priya, lives on Fennick Row",
  },
];

export const beforeYouCome = [
  { label: "Dogs", text: "Welcome inside. There's a water bowl by the door." },
  { label: "Access", text: "Step-free entrance on the Fennick Row side, and a step-free toilet." },
  { label: "Paying", text: "Card or cash." },
  { label: "Laptops", text: "The window bench is laptop-free on weekends." },
  { label: "Booking", text: "No reservations. Fourteen stools and the bench, first come, first served." },
];

// open/close are minutes after midnight, café time; weekdays use getDay()
// numbering (0 = Sunday). The display strings stay as written.
export const hours = [
  { days: "Monday to Friday", time: "6:30 – 3:00", on: [1, 2, 3, 4, 5], open: 6 * 60 + 30, close: 15 * 60 },
  { days: "Saturday", time: "7:30 – 3:00", on: [6], open: 7 * 60 + 30, close: 15 * 60 },
  { days: "Sunday", time: "8:00 – 1:00", on: [0], open: 8 * 60, close: 13 * 60 },
];

// The café's own clock, so "Open now" is right wherever the visitor is.
// (Invented town; any US Eastern-time city would do.)
export const CAFE_TIME_ZONE = "America/New_York";
