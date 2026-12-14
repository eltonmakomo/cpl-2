import pages from './cpl-content.json';
import images from './cpl-images.json';
export { pages, images };
export const categories = [
  { slug: 'snack-food', title: 'Snack & food', description: 'Freshness in every bite. Impact on every shelf.' },
  { slug: 'soaps-and-detergents', title: 'Soaps & detergents', description: 'Strong protection for everyday essentials.' },
  { slug: 'dairy-products', title: 'Dairy products', description: 'Keeping quality fresh, from farm to fridge.' },
  { slug: 'frozen-foods', title: 'Frozen foods', description: 'Built to perform, even at the lowest temperatures.' },
  { slug: 'sauce-soups-and-condiments', title: 'Soups, sauces & condiments', description: 'Packaging that preserves every bit of flavour.' },
  { slug: 'confectionary', title: 'Confectionary', description: 'A little sweetness. A lasting impression.' },
  { slug: 'teas-and-coffees', title: 'Tea & coffee', description: 'Protecting aroma, freshness and your signature blend.' },
  { slug: 'other', title: 'Other packaging', description: 'Versatile solutions for your unique requirements.' },
];
export const pageHead = (title: string, description = 'Zimbabwean expertise. World-class flexible packaging. Discover CPL’s products, people and capabilities.') => ({ meta: [
  { title: `${title} | CPL — The Packaging People` }, { name: 'description', content: description },
  { property: 'og:title', content: `${title} | CPL` }, { property: 'og:description', content: description },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
] });
