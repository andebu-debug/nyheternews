// ======= HER STYRER DU APPEN =======
// Vil du legge til eller fjerne en avis? Endre listen under.
// feed = avisens RSS-adresse (kan være flere), domain = nettadressen (brukes til logo og sikkerhet).

export const APP = {
  name: "Nyheter",
  tagline: "Siste åpne nyheter fra Norge, Sverige og verden",
  tagline_sv: "Senaste öppna nyheterna från Norge, Sverige och världen",
  tagline_en: "Latest open news from Norway, Sweden and the world",
  emoji: "🌍",
  accent: "#c8102e",
};

export const SECTIONS = [
  {
    key: "norge", label: "Norge", emoji: "🇳🇴", lang: "no",
    sources: [
      { id: "vg", name: "VG", domain: "vg.no", color: "#d6001c", feed: "https://www.vg.no/rss/feed", paywall: true },
      { id: "dagbladet", name: "Dagbladet", domain: "dagbladet.no", color: "#e2001a", feed: "https://www.dagbladet.no/?lab_viewport=rss", paywall: true },
      { id: "nrk", name: "NRK", domain: "nrk.no", color: "#0b0b0b", feed: ["https://www.nrk.no/toppsaker.rss", "https://www.nrk.no/nyheter/siste.rss"] },
      { id: "tv2", name: "TV 2", domain: "tv2.no", color: "#2b2b90", feed: ["https://www.tv2.no/rss/nyheter", "https://www.tv2.no/rss"] },
      { id: "nettavisen", name: "Nettavisen", domain: "nettavisen.no", color: "#e4002b", feed: "https://www.nettavisen.no/service/rich-rss", paywall: true },
      { id: "aftenposten", name: "Aftenposten", domain: "aftenposten.no", color: "#1a1a1a", feed: "https://www.aftenposten.no/rss", paywall: true },
      { id: "e24", name: "E24", domain: "e24.no", color: "#e30613", feed: "https://e24.no/rss2/", paywall: true },
      { id: "dagsavisen", name: "Dagsavisen", domain: "dagsavisen.no", color: "#c00", feed: "https://www.dagsavisen.no/rss", paywall: true },
      { id: "sb", name: "Sandefjords Blad", domain: "sb.no", color: "#00558c", feed: ["https://www.sb.no/rss", "https://www.sb.no/service/rss"], paywall: true },
      { id: "tb", name: "Tønsbergs Blad", domain: "tb.no", color: "#00468b", feed: ["https://www.tb.no/rss", "https://www.tb.no/service/rss"], paywall: true },
    ],
  },
  {
    key: "sverige", label: "Sverige", emoji: "🇸🇪", lang: "sv",
    sources: [
      { id: "aftonbladet", name: "Aftonbladet", domain: "aftonbladet.se", color: "#e3000b", feed: ["https://rss.aftonbladet.se/rss2/small/pages/sections/senastenytt/", "https://rss.aftonbladet.se/rss2/small/pages/sections/aftonbladet/"], paywall: true },
      { id: "expressen", name: "Expressen", domain: "expressen.se", color: "#e2001a", feed: ["https://feeds.expressen.se/nyheter/", "https://feeds.expressen.se/senastenytt/"], paywall: true },
      { id: "svt", name: "SVT Nyheter", domain: "svt.se", color: "#1b1b1b", feed: "https://www.svt.se/nyheter/rss.xml" },
      { id: "sr", name: "Sveriges Radio Ekot", domain: "sverigesradio.se", color: "#2a6ebb", feed: "https://api.sr.se/api/rss/program/83" },
      { id: "dn", name: "Dagens Nyheter", domain: "dn.se", color: "#1a1a1a", feed: "https://www.dn.se/rss/", paywall: true },
      { id: "svd", name: "Svenska Dagbladet", domain: "svd.se", color: "#1c3f6e", feed: "https://www.svd.se/feed/articles.rss", paywall: true },
      { id: "gp", name: "Göteborgs-Posten", domain: "gp.se", color: "#003a70", feed: "https://www.gp.se/rss", paywall: true },
      { id: "sydsvenskan", name: "Sydsvenskan", domain: "sydsvenskan.se", color: "#0a4a8a", feed: "https://www.sydsvenskan.se/rss.xml", paywall: true },
      { id: "kkuriren", name: "Katrineholms-Kuriren", domain: "kkuriren.se", color: "#c8102e", feed: ["https://kkuriren.se/rss", "https://www.kkuriren.se/rss", "https://kkuriren.se/feed"], paywall: true },
      { id: "omni", name: "Nyheter", domain: "omni.se", color: "#111", feed: "https://omni.se/rss" },
    ],
  },
  {
    key: "verden", label: "Verden", emoji: "🌍", lang: "en",
    sources: [
      { id: "bbc", name: "BBC News", domain: "bbc.co.uk", color: "#b80000", feed: "https://feeds.bbci.co.uk/news/world/rss.xml" },
      { id: "guardian", name: "The Guardian", domain: "theguardian.com", color: "#052962", feed: "https://www.theguardian.com/world/rss" },
      { id: "aljazeera", name: "Al Jazeera", domain: "aljazeera.com", color: "#fa9000", feed: "https://www.aljazeera.com/xml/rss/all.xml" },
      { id: "sky", name: "Sky News", domain: "skynews.com", color: "#c4002b", feed: "https://feeds.skynews.com/feeds/rss/world.xml" },
      { id: "npr", name: "NPR", domain: "npr.org", color: "#1a1a1a", feed: "https://feeds.npr.org/1004/rss.xml" },
      { id: "dw", name: "Deutsche Welle", domain: "dw.com", color: "#05b2fc", feed: "https://rss.dw.com/rdf/rss-en-world" },
      { id: "france24", name: "France 24", domain: "france24.com", color: "#00a3e0", feed: "https://www.france24.com/en/rss" },
      { id: "independent", name: "The Independent", domain: "independent.co.uk", color: "#e2001a", feed: "https://www.independent.co.uk/news/world/rss" },
      { id: "abc", name: "ABC News", domain: "abcnews.go.com", color: "#000", feed: "https://abcnews.go.com/abcnews/internationalheadlines" },
      { id: "nyt", name: "New York Times", domain: "nytimes.com", color: "#111", feed: "https://rss.nytimes.com/services/xml/rss/nyt/World.xml", paywall: true },
    ],
  },
];
