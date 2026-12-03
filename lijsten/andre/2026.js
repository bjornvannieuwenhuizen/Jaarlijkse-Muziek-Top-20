// Kopieer dit bestand naar lijsten/<naam>/<jaar>.js  (bv. lijsten/anneke/2026.js)
// - Mapnaam = naam zonder accenten, kleine letters (André -> andre).
// - Staat het jaar nog niet in YEARS (bovenaan index.html)? Voeg het daar toe.
//
// songs:     je top 20, nummer 1 EERST (max. 20). De slideshow telt zelf af.
// honorable: max. 5 honorable mentions; die komen eerst.
// Velden per nummer:
//   title, artist, youtube (volledige link), start / end ("1:05" of seconden)
//   album  (optioneel) albumnaam, helpt bij het kiezen van de juiste hoes
//   cover  (optioneel) bv. "covers/anneke/naam.jpg"; anders zoekt de pagina zelf
//   lyrics tekst, of regels met tijdstempel [0:32] (maak ze met sync-modus: toets S)
export default {
  songs: [
    {
      title: "Machine", artist: "Architects",
      youtube: "https://youtu.be/z5e-Fud8Nxs?si=ssl-5NTmIkwRfDQf", start: "1:56", end: "4:14", offset: "-3,4"
    },
    // { ...volgend nummer... },
  ],
  honorable: [
    // { ...honorable mention... },
  ],
};
