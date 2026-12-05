// Barat details, carried over from the original project.
// Check the times below: the original showed "12:00 PM onwards" but the schedule starts at 1:00 PM.

export const barat = {
  key: "barat",
  route: "/barat",
  theme: "barat",
  placeholder: false,

  title: "Barat",
  subtitle: "Wedding celebration",
  arabic: "بارات",

  startISO: "2026-12-25T14:00:00+05:00",
  endISO: "2026-12-25T18:00:00+05:00",
  calendarTitle: "Barat – Maira & Asad",

  inviteLine: "request the honour of your presence for their beloved daughter",

  day: "Friday",
  dateLabel: "25th December 2026",
  timeLabel: "2:00 PM onwards",

  venue: {
    name: "Fazl e Rafiq Marriage Hall",
    address: "Chak 573 E.B, Ratta Tiba Road, Machiwal",
    // mapsQuery: "Maven Events by Cakes & Bakes Lahore",
    mapsUrl: "https://www.google.com/maps/dir//Fazal+e+Rafique+Marriage+Hall,+Machiwal,+Chak+573+E.B,+Ratta+Tiba+road,+Machiwal,+Pakistan/@30.1086398,72.5416691,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x393ce780bbd7ff63:0x64eeb6c1b3ac8951!2m2!1d72.5287619!2d30.055501?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
  },

  // [time, title, description]
  flow: [
    ["2:00 PM", "Arrival of the Barat", "The groom’s procession is welcomed with rose petals."],
    ["2:30 PM", "Nikkah", "Join us in prayers for the couple’s blessed new beginning."],
    ["3:00 PM", "Lunch", "A feast served for our beloved guests."],
    ["4:00 PM", "Rukhsati", "Bid the bride farewell with prayers and love."],
  ],

  music: "/audio/barat.mp3",
};
