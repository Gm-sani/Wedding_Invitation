// Shared wedding details. Edit this file for names, parents and wording used on every page.
// Anything in [square brackets] is a placeholder waiting for real information.

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const wedding = {
  siteUrl, // set NEXT_PUBLIC_SITE_URL in your host so link previews use your real domain

  bride: { first: "Maira", full: "Maira Murtaza", parents: "Mr. & Mrs.  Naeem Murtaza" },
  groom: { first: "Asad", full: "Asad Hussain", parents: "[Groom's parents' names]" },

  couple: { short: "Maira & Asad", initials: ["M", "A"] },

  bismillahMeaning: "In the name of Allah, the most Gracious and the most Merciful",

  invitationMessage:
    "With the blessings of Allah and our families, we joyfully invite you to celebrate the wedding of Maira and Asad. Please join us for both functions.",
  invitesBothHeading: "You are invited to both celebrations",

  blessing: "May Allah bless them with love, mercy and a lifetime of togetherness.",
  thanks: "Your presence and prayers will make these days complete.",

  // Link-preview text (WhatsApp, iMessage, etc.) and the pre-filled WhatsApp share message
  shareDescription: "You are invited to the Mehndi and Barat of Maira & Asad. Open the invitation for dates, times and venues.",
  shareText: "You are warmly invited to the Mehndi and Barat of Maira & Asad. Open the invitation:",
};
