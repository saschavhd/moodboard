/*
 * Inhoud van de pagina "Buitenkant".
 *
 * LET OP: deze site is publiek (GitHub Pages). Geen locatie, offertes,
 * leveranciersprijzen of andere privégegevens in dit bestand zetten.
 *
 * Dit is het enige bestand dat je moet aanpassen om de pagina uit te breiden.
 * Foto's staan in de bestaande mappen (01-buitenkant/<domein>/fotos/...);
 * paden zijn relatief ten opzichte van de root van de site.
 *
 * status: "beslist" | "shortlist" | "richting" | "open"
 */
window.STAGE = {
  id: "buitenkant",
  nummer: "01",
  titel: "Buitenkant",
  intro:
    "Look en materialen voor de buitenschil van onze nieuwbouw (open bebouwing). " +
    "Prijs-kwaliteit over de hele levensduur weegt het zwaarst; esthetiek beslist tussen gelijkwaardige opties. " +
    "Onderhoudsvrije materialen hebben de voorkeur.",
  bijgewerkt: "2026-11-21",

  domeinen: [
    {
      id: "gevel",
      titel: "Gevel",
      status: "beslist",
      beslissing: "Volledig gevelsteen, zonder accentmateriaal.",
      motivatie:
        "Beste levensduurkost en onderhoudsvrij. Hout en crepi vallen af als hoofdmateriaal omwille van onderhoud.",
      nogTeKiezen: ["Type steen", "Formaat", "Kleur", "Voegkleur"],
      groepen: [
        {
          titel: "Shortlist Vandersanden: genuanceerd",
          opties: [
            {
              naam: "Avondrood",
              fotos: [
                { src: "01-buitenkant/gevel/fotos/vandersanden/avondrood-woning.jpg", bijschrift: "Referentiewoning" },
                { src: "01-buitenkant/gevel/fotos/vandersanden/avondrood-textuur.jpg", bijschrift: "Textuur" },
              ],
            },
            {
              naam: "Gala",
              fotos: [
                { src: "01-buitenkant/gevel/fotos/vandersanden/gala-woning.jpg", bijschrift: "Referentiewoning" },
                { src: "01-buitenkant/gevel/fotos/vandersanden/gala-textuur.jpg", bijschrift: "Textuur" },
              ],
            },
            {
              naam: "Oud Brabant",
              fotos: [
                { src: "01-buitenkant/gevel/fotos/vandersanden/oud-brabant-woning.jpg", bijschrift: "Referentiewoning" },
                { src: "01-buitenkant/gevel/fotos/vandersanden/oud-brabant-textuur.jpg", bijschrift: "Textuur" },
              ],
            },
          ],
        },
        {
          titel: "Shortlist Vandersanden: egaal rood",
          opties: [
            {
              naam: "Prado",
              fotos: [
                { src: "01-buitenkant/gevel/fotos/vandersanden/prado-woning.jpg", bijschrift: "Referentiewoning" },
                { src: "01-buitenkant/gevel/fotos/vandersanden/prado-textuur.jpg", bijschrift: "Textuur" },
              ],
            },
            {
              naam: "Bardo",
              fotos: [
                { src: "01-buitenkant/gevel/fotos/vandersanden/bardo-textuur.jpg", bijschrift: "Textuur" },
              ],
            },
            {
              naam: "Pirrouet Striking Red",
              fotos: [
                { src: "01-buitenkant/gevel/fotos/vandersanden/pirrouet-striking-red-textuur.jpg", bijschrift: "Textuur" },
              ],
            },
          ],
        },
      ],
    },

    {
      id: "dak",
      titel: "Dak",
      status: "open",
      beslissing: "Plat dak of puntdak: beide sporen blijven open.",
      motivatie: "Werkhypothese per spoor, nog zonder beelden.",
      sporen: [
        { titel: "Puntdak", tekst: "Keramische dakpannen: duurder dan beton, maar langere levensduur en houden hun kleur beter. Alternatief: natuurleien of zink." },
        { titel: "Plat dak", tekst: "EPDM: laagste kost per gebruiksjaar en onderhoudsarm." },
      ],
      nogTeKiezen: ["Dakvorm", "Bedekking", "Dakranden / kroonlijst"],
      groepen: [],
    },

    {
      id: "ramen-deuren",
      titel: "Ramen & buitendeuren",
      status: "richting",
      beslissing: "PVC voor de gewone ramen, aluminium voor de grote schuiframen.",
      motivatie:
        "PVC op prijs; aluminium is sterker en slanker voor grote glaspartijen. PVC en alu in dezelfde kleur en look laten uitvoeren.",
      nogTeKiezen: ["Kleur profielen", "Beglazing", "Type per raam (vast / draaikiep / schuif)"],
      groepen: [],
    },

    {
      id: "regenwater",
      titel: "Regenwaterafvoer",
      status: "open",
      beslissing: "",
      motivatie: "Goten en afvoerpijpen (zink, alu, pvc), zichtbaar of verborgen.",
      nogTeKiezen: ["Materiaal", "Zichtbaar of verborgen"],
      groepen: [],
    },

    {
      id: "zonwering",
      titel: "Zonwering",
      status: "open",
      beslissing: "",
      motivatie: "Screens, overstekken, luifels (gelinkt aan oververhitting bij veel glas).",
      nogTeKiezen: ["Type zonwering"],
      groepen: [],
    },

    {
      id: "poort",
      titel: "Garage- of carportpoort",
      status: "open",
      beslissing: "",
      motivatie: "",
      nogTeKiezen: ["Type poort", "Materiaal en kleur"],
      groepen: [],
    },

    {
      id: "buitenaanleg",
      titel: "Buitenaanleg",
      status: "open",
      beslissing: "",
      motivatie: "Later in fase 1: oprit, terras, afsluiting, verlichting.",
      nogTeKiezen: ["Oprit", "Terras", "Afsluiting", "Verlichting"],
      groepen: [],
    },
  ],
};
