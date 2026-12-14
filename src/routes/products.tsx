import {createFileRoute} from '@tanstack/react-router';
import {pageHead} from '../lib/cpl-content';
import {ProductCards,QuoteBanner} from '../components/site';
import {PageIntro} from '../components/page-intro';
import printLaminate from '../assets/print-laminate.webp.asset.json';
export const Route=createFileRoute('/products')({head:()=>pageHead('Our packaging solutions'),component:Products});
function Products(){return <main><PageIntro eyebrow="OUR PACKAGING SOLUTIONS" title={<>A perfect fit.<br/><span>For every product.</span></>} description="High-performance flexible packaging for food, household essentials and everything in between. Explore our complete range." actionLabel="Explore products" image={printLaminate} imageAlt="CPL’s printing and laminating process for flexible packaging" imageWidth={1200} imageHeight={900}/><section id="page-content" className="container page-content"><ProductCards/></section><QuoteBanner/></main>}
