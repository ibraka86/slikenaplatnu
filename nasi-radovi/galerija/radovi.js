/* Radovi u galeriji - jedan spisak za /nasi-radovi/ i za dugme "Dizajn" u editoru (/kreiraj-sliku/).
   Svaki rad ima galerija/<slug>/full, thumb, mockup i mockup-thumb/<nn>.jpg.
   Mockupe pravi tools/ambijenti/napravi_mockupe.py. */
window.GALERIJA = [
  { slug: 'bosna-i-hercegovina', label: 'Bosna i Hercegovina' },
  { slug: 'pejzazi', label: 'Pejzaži' },
  { slug: 'portreti', label: 'Portreti' },
  { slug: 'zivotinje', label: 'Životinje' },
  { slug: 'cvijece', label: 'Cvijeće' },
  { slug: 'arhitektura', label: 'Arhitektura' },
  { slug: 'bosanski-cilim', label: 'Bosanski Ćilim' },
  { slug: 'apstrakcija', label: 'Apstrakcija i Mramor' },
  { slug: 'nebo-i-mjesec', label: 'Nebo i Mjesec' },
  { slug: 'retro-i-pop', label: 'Retro i Pop Art' },
];

window.MOCKUPI = {
  'pejzazi': [1, 2, 4, 5, 6, 7, 8, 9, 11, 12, 14, 15, 16, 18, 20, 21, 22, 24, 27, 28, 29, 32, 33, 34, 35, 36, 37, 38, 39],
  'portreti': [1, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46],
  'zivotinje': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39],
  'cvijece': [2, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16],
  'arhitektura': [1, 2, 3, 4, 5, 6, 7, 8],
  'bosanski-cilim': [1, 2, 4, 5, 6, 7, 9, 10, 11, 13],
  'apstrakcija': [1, 3, 4, 5, 7, 9, 11, 12, 14, 15, 16, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41],
  'bosna-i-hercegovina': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
  'nebo-i-mjesec': [1, 2, 3, 4, 5, 6],
  'retro-i-pop': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22],
};
