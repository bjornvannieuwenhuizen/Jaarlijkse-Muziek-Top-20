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
      youtube: "https://youtu.be/z5e-Fud8Nxs?si=ssl-5NTmIkwRfDQf", start: "1:56", end: "4:14",
      lyrics: `[00:17.67]I'm trying to speak to myself
[00:21.98]But the universe can tell
[00:27.28]I cry for help when nobody's around
[00:36.80]But I gotta feel it
[00:38.83]Keep bringing me down to Earth
[00:41.27]And bury me in the dirt
[00:43.96]Tangle me in the roots beneath the ground
[00:47.86]I don't care why you left me here
[00:56.41]I just wanna believe
[00:59.74]When life took a bite out of me
[01:04.62]I built myself again
[01:09.67]The space that was left still bleeds
[01:13.91]Don't you see?
[01:16.25]I just wanna believe
[01:26.98]I looked at the peak as I fell
[01:31.23]It was infinitely now
[01:36.59]Behind the cloud
[01:41.45]The stars were fading out
[01:46.06]But I gotta feel it
[01:48.01]Keep bringing me down to Earth
[01:50.58]And bury me in the dirt
[01:53.17]Tangle me in the roots beneath the ground
[01:57.09]I don't care why you left me here
[02:05.71]I just wanna believe
[02:08.90]When life took a bite out of me
[02:13.92]I built myself again
[02:18.89]The space that was left still bleeds
[02:23.16]Don't you see?
[02:25.52]I just wanna believe
[02:27.13]'Cause fate doesn't know how to please
[02:33.45]And there's poison in regret
[02:38.60]It's taken a bite out of me
[02:42.92]Don't you see?
[02:45.34]I just wanna believe
[02:49.91]So tell me I'm more than a machine
[02:55.54]Despair
[03:10.52]I just wanna believe
[03:13.87]When life took a bite out of me
[03:18.71]I built myself again
[03:23.63]The space that was left still bleeds
[03:28.02]Don't you see?
[03:30.43]I just wanna believe
[03:31.81]'Cause fate doesn't know how to please (how to please)
[03:38.24]And there's poison in regret (in regret)
[03:43.58]It's taken a bite out of me (out of me)
[03:47.80]Don't you see? (Don't you see?)
[03:50.38]I just wanna believe (I just wanna believe)
[03:54.38](Wanna believe) but I gotta feel it (gotta feel it)
[03:59.75]Keep bringing me down to Earth
[04:02.24]And bury me in the dirt
[04:04.19]'Cause if I don't feel it
[04:07.74]And I don't feel it
[04:09.91]I just wanna believe`
    },
    // { ...volgend nummer... },
  ],
  honorable: [
    // { ...honorable mention... },
  ],
};
