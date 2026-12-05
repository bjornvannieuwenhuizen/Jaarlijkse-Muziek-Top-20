// Kopieer dit bestand naar albums/<naam>/<jaar>.js  (bv. albums/anneke/2026.js)
// - Mapnaam = naam zonder accenten, kleine letters (André -> andre).
// - Staat het jaar nog niet in YEARS (bovenaan index.html)? Voeg het daar toe.
//
// albums:    je top 20 albums, nummer 1 EERST (max. 20). De slideshow telt zelf af.
// honorable: max. 5 honorable mentions; die komen eerst.
//
// ---- Manier 1 (makkelijkst): YouTube Music-albumlijst ----
//   youtube  YouTube Music -> zoek het album -> Delen -> plak de link (bevat "list=OLAK5uy_...")
//   Zonder verdere instellingen speelt de pagina 3 nummers, gespreid over het album,
//   elk 20 seconden vanaf 0:30 in het nummer. Alle nummers van het album staan in beeld
//   en het nummer dat speelt licht op.
//   tracks   (optioneel) kies zelf de nummers: [2, 5, 9]
//            of met eigen startpunt/einde: [{ track: 2, start: "1:10" }, { track: 5 }, 9]
//
// ---- Manier 2: video van het hele album (of losse video's) ----
//   youtube  link naar de video; clips = de fragmenten:
//     { title: "Naam", track: 3, start: "4:10", end: "4:35", youtube: "(optioneel eigen link)" }
//     (track = nummer in de lijst, zodat het goede nummer oplicht)
//
// Overig per album (optioneel):
//   cover      bestandspad of link; anders zoekt de pagina de hoes via iTunes
//   tracklist  eigen lijst met nummertitels, ["Eerste", "Tweede", ...],
//              als iTunes het album niet vindt of een andere uitgave pakt
export default {
  albums: [
    {
      title: "Albumtitel", artist: "Artiest",
      youtube: "https://music.youtube.com/playlist?list=OLAK5uy_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
      tracks: [2, 5, { track: 9, start: "1:10" }],
    },
    // { ...volgend album... },
  ]
};
