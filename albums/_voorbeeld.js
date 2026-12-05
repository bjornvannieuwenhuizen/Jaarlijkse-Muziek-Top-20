// Kopieer dit bestand naar albums/<naam>/<jaar>.js  (bv. albums/anneke/2026.js)
// - Mapnaam = naam zonder accenten, kleine letters (André -> andre).
// - Staat het jaar nog niet in YEARS (bovenaan index.html)? Voeg het daar toe.
//
// albums:    je top 20 albums, nummer 1 EERST (max. 20). De slideshow telt zelf af.
// honorable: max. 5 honorable mentions; die komen eerst.
// Velden per album:
//   title, artist
//   cover    (optioneel) bestandspad of link; anders zoekt de pagina de hoes via iTunes
//   youtube  (optioneel) 1 video van het hele album. Wordt gebruikt voor fragmenten
//            zonder eigen link, zodat je alleen starttijden hoeft op te geven.
//   clips    de fragmenten die achter elkaar spelen (2 a 3 is genoeg):
//     title    naam van het nummer (staat naast de hoes)
//     youtube  (optioneel) eigen link voor dit fragment
//     start    "1:05" of seconden
//     end      (optioneel) standaard 20 seconden na start
export default {
  albums: [
    {
      title: "Albumtitel", artist: "Artiest",
      youtube: "https://youtu.be/XXXXXXXXXXX",
      clips: [
        { title: "Eerste nummer", start: "0:30" },
        { title: "Tweede nummer", start: "4:10", end: "4:35" },
        { title: "Derde nummer", youtube: "https://youtu.be/YYYYYYYYYYY", start: "0:45" },
      ],
    },
    // { ...volgend album... },
  ],
  honorable: [
    // { ...honorable mention... },
  ],
};
