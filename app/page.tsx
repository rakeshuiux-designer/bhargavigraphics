import Link from "next/link";import {products} from "@/lib/products";import {waLink} from "@/lib/config";
export default function Home(){return <>
<section className="hero"><div className="wrap"><h1>Professional Printing & Packaging Solutions for Growing Businesses.</h1>
<p style={{maxWidth:620}}>From premium product packaging to commercial offset printing, Bhargavi Graphics delivers customised printing solutions for businesses, manufacturers and brands.</p>
<div className="row"><Link className="btn" href="/request-a-quote">REQUEST A QUOTE</Link><Link className="btn o" href="#services">EXPLORE OUR SERVICES</Link><a className="btn g" href={waLink()}>WhatsApp</a></div></div></section>
<section className="sec" id="services"><div className="wrap"><h2>Our Printing Services</h2><div className="grid">
{products.map(p=><Link key={p.slug} href={`/${p.slug}`} className="card"><div className="ph">Mockup: replace /public/products/{p.slug}-1.webp</div><h3>{p.name}</h3><p>{p.short}</p><b style={{color:"var(--orange)"}}>Explore More →</b></Link>)}</div></div></section>
<section className="sec alt"><div className="wrap"><h2>Why Choose Bhargavi Graphics?</h2><div className="grid">
{["Multiple printing solutions","Customised printing options","Bulk order enquiries welcome","Professional design support","Customised packaging"].map(t=><div className="card" key={t}><h3>{t}</h3></div>)}</div></div></section>
<section className="sec"><div className="wrap"><h2>Have a Printing Requirement?</h2><p>Tell us what you need. Our team will help you with the right printing solution.</p><Link className="btn" href="/request-a-quote">Request a Quote</Link></div></section></>}
