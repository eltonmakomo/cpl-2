import {describe,it,expect} from 'vitest';
import {categories,pages} from '../lib/cpl-content';
describe('CPL content preservation',()=>{
 it('keeps all eight original packaging categories with their source text and product images',()=>{
  const original=['snack-food','soaps-and-detergents','dairy-products','frozen-foods','sauce-soups-and-condiments','confectionary','teas-and-coffees','other'];
  expect(categories.map(c=>c.slug)).toEqual(original);
  for(const slug of original){const p=pages.find(p=>p.slug===slug);expect(p?.paragraphs.length).toBeGreaterThan(0);expect(p?.images.length).toBeGreaterThan(0);}
 });
 it('does not include a Management page or its navigation text',()=>{
  expect(pages.some(p=>p.slug.includes('management'))).toBe(false);
  expect(pages.flatMap(p=>p.paragraphs).some(p=>p==='Management Team')).toBe(false);
 });
});
