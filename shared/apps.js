// Everything Raufan has made, in the order muhraufan.com lists it.
// The lines are the ones on muhraufan.com. To add one: copy an entry and put its icon in shared/icons/.
//   kind:   where it runs, as printed on the sticker
//   status: "Soon" or "Beta", or leave it out
//   shape:  "square" for an app icon (it gets a rounded white rim), "free" for a cut-out shape
window.APPS = [
  {
    id: "daytoday", name: "Day to Day", kind: "iOS",
    line: "A journal with only two tenses.",
    icon: "shared/icons/daytoday.png", shape: "square", zoom: 1.09,
    links: [
      { label: "daytoday.muhraufan.com", href: "https://daytoday.muhraufan.com" },
      { label: "App Store", href: "https://apps.apple.com/app/id6843531792" },
    ],
  },
  {
    id: "horizon", name: "Horizon", kind: "iOS",
    line: "Prayer times in the sky you’re under.",
    icon: "shared/icons/horizon.png", shape: "square",
    links: [
      { label: "horizon.muhraufan.com", href: "https://horizon.muhraufan.com" },
      { label: "App Store", href: "https://apps.apple.com/app/horizon-prayer-times-qibla/id6830726379" },
    ],
  },
  {
    id: "clacky", name: "Clacky", kind: "iOS", status: "Soon",
    line: "Your iPhone keyboard as the buttons of computers past.",
    icon: "shared/icons/clacky.png", shape: "square",
    links: [{ label: "clacky.muhraufan.com", href: "https://clacky.muhraufan.com" }],
  },
  {
    id: "robodust", name: "RoboDust", kind: "macOS",
    line: "A robot vacuum for your Mac desktop.",
    icon: "shared/icons/robodust.png", shape: "square",
    links: [{ label: "robodust.muhraufan.com", href: "https://robodust.muhraufan.com" }],
  },
  {
    id: "mine", name: "Mine", kind: "macOS", status: "Beta",
    line: "A browser for the Mac.",
    icon: "shared/icons/mine.png", shape: "square",
    links: [{ label: "minebrowser.com", href: "https://www.minebrowser.com" }],
  },
  {
    id: "arsip", name: "arsip", kind: "macOS · iOS",
    line: "Paperwork organizer.",
    icon: "shared/icons/arsip.png", shape: "square",
    links: [{ label: "arsip.app", href: "https://arsip.app" }],
  },
  {
    id: "risokit", name: "Riso Kit", kind: "Web",
    line: "A browser-based halftone gradient toolkit.",
    icon: "shared/icons/risokit.svg", shape: "square",
    links: [{ label: "risokit.dev", href: "https://risokit.dev" }],
  },
  {
    id: "transit", name: "Transit Map", kind: "Web",
    line: "Cartography with uncommon care.",
    icon: "shared/icons/transit.svg", shape: "square",
    links: [{ label: "Open the map", href: "https://muhraufan.com/lab/tokyo-transit-map.html" }],
  },
  {
    id: "twp", name: "The Weekend Project", kind: "Guide",
    line: "Design your first app with your own taste, and build it with AI.",
    icon: "shared/icons/twp.png", shape: "free",
    links: [{ label: "theweekendproject.club", href: "https://theweekendproject.club" }],
  },
];

// The one who made them: a bonus sticker in the pack, with a few words about him on its card.
// The picture is his portrait from muhraufan.com, cut out of its yellow square by tools/cutout.sh.
window.ME = {
  id: "me", name: "Raufan", kind: "Designer", place: "Tokyo",
  line: "I\u2019m a product designer in Tokyo. I\u2019ve spent twelve years designing apps for other people, and these days I also build my own, for the love of the game.",
  icon: "shared/icons/raufan.png", shape: "free",
  links: [{ label: "muhraufan.com", href: "https://muhraufan.com" }],
};

window.linksHTML = (app) =>
  app.links
    .map((l) => `<a href="${l.href}" target="_blank" rel="noopener">${l.label}${icon("arrow-up-right")}</a>`)
    .join("");
