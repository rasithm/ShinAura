export const collections = [
  {
    name: 'Gold',
    image: 'categories/category-gold',
    alt: 'Gold necklace',
    pieces: ['Necklaces', 'Bangles', 'Earrings'],
  },
  {
    name: 'Diamond',
    image: 'categories/category-diamond',
    alt: 'Diamond jewellery design study',
    pieces: ['Rings', 'Pendants', 'Earrings'],
  },
  {
    name: 'Polki',
    image: 'categories/category-bridal',
    alt: 'Bridal necklace inspiration',
    pieces: ['Necklaces', 'Earrings', 'Sets'],
  },
  {
    name: 'Gemstone',
    image: 'hero/hero-01-bridal-gold',
    alt: 'Red stone detailing on a gold necklace',
    pieces: ['Rings', 'Pendants', 'Necklaces'],
  },
  {
    name: 'Silver',
    image: 'categories/category-silver',
    alt: 'Silver jewellery study',
    pieces: ['Bracelets', 'Rings', 'Pendants'],
  },
  {
    name: 'Custom',
    image: 'collections/collection-custom-band',
    alt: 'Custom design inspiration',
    pieces: ['Share your idea', 'Start a design'],
  },
];
export function collectionPath(name: string) {
  return name === 'Custom' ? '/custom' : '/shop/' + name.toLowerCase();
}
