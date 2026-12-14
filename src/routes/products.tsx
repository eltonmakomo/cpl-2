import {createFileRoute} from '@tanstack/react-router';
import {pageHead} from '../lib/cpl-content';
import {ProductCards,QuoteBanner} from '../components/site';
export const Route=createFileRoute('/products')({head:()=>pageHead('Our packaging solutions'),component:Products});
function Products(){return <main><section className="page-intro"><div className="container"><span className="eyebrow">OUR PACKAGING SOLUTIONS</span><h1>A perfect fit.<br/><span>For every product.</span></h1><p>High-performance flexible packaging for food, household essentials and everything in between. Explore our complete range.</p></div></section><section className="container page-content"><ProductCards/></section><QuoteBanner/></main>}
