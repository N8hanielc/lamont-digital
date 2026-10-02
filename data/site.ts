/*
  SITE SETTINGS
  -------------
  Most of the text you'll want to change lives in the /data folder.
  Edit the values below and every page updates automatically.
*/

export const site = {
  name: "Lamont Digital",
  url: "https://lamontdigital.com", // ← change to your real domain
  email: "nathaniel.coates@lamont-digital.com", // ← make sure this inbox exists before launch
  location: "United States (Remote Friendly)",

  // Paste your booking link here (Calendly, Cal.com, TidyCal...).
  // Leave it empty ("") and the "Book a Call" link will open an email instead.
  bookingUrl: "",

  /*
    CONTACT FORM
    Leave empty ("") and the form opens the visitor's email app with their
    message pre-filled (works with zero setup).

    To receive submissions directly instead, create a free form at
    https://formspree.io (or https://web3forms.com), then paste the
    endpoint URL here, e.g. "https://formspree.io/f/abcdwxyz".
  */
  formEndpoint: "",

  // Replace "#" with your real profile URLs. Delete any you don't use.
  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "https://www.instagram.com/lamontsolutions/" },
    { label: "X", href: "#" },
    { label: "YouTube", href: "#" },
  ],
};

/*
  PROOF STRIP (under the home page hero)
  Only put things here you can back up. When you have real numbers,
  swap them in — e.g. { value: "25+", label: "Projects launched" }.
*/
export const proofPoints = [
  { value: "Custom", label: "Every build designed from scratch" },
  { value: "End-to-end", label: "Strategy, design, build & launch" },
  { value: "AI-ready", label: "Automation where it earns its place" },
  { value: "Remote", label: "Working with businesses across the U.S." },
];
