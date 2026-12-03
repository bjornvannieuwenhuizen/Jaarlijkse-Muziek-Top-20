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
      title: "Titel", artist: "Artiest",
      youtube: "https://youtu.be/XXXXXXXXXXX", start: "0:30", end: "1:30",
      lyrics: `[00:10.00] Eerste regel
[00:14.50] Tweede regel`
    },
    // { ...volgend nummer... },
  ],
  honorable: [
    // { ...honorable mention... },
  ],
};
