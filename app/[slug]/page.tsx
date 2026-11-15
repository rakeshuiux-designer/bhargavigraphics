import {notFound} from "next/navigation";import Link from "next/link";import type {Metadata} from "next";
import {products,faqs} from "@/lib/products";import QuoteForm from "@/components/QuoteForm";import {waLink,SITE} from "@/lib/config";
export const dynamicParams=false;
export const generateStaticParams=()=>products.map(p=>({slug:p.slug}));
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
const {slug}=await params;const p=products.find(x=>x.slug===slug);if(!p)return{};
return{title:`${p.name} in Hyderabad`,description:`${p.short} Request a quotation from Bhargavi Graphics, Hyderabad.`,alternates:{canonical:`${SITE.url}/${p.slug}`}}}
export default async function Page({params}:Props){
const {slug}=await params;const p=products.find(x=>x.slug===slug);if(!p)notFound();
const related=products.filter(x=>x.slug!==p.slug).slice(0,3);
return <div className="sec"><div className="wrap">
<div className="crumb"><Link href="/">Home</Link> / {p.name}</div>
<h1>{p.name} in Hyderabad</h1><p>{p.intro}</p>
<div className="grid">{[1,2,3].map(i=><div className="ph" key={i}>Illustrative mockup: replace /public/products/{p.slug}-{i}.webp</div>)}</div>
<h2>What we print</h2><ul>{p.uses.map(u=><li key={u}>{u}</li>)}</ul>
<a className="btn g" href={waLink(p.name)}>WhatsApp about {p.name}</a>
<div style={{margin:"40px 0"}}><QuoteForm product={p.name}/></div>
<h2>FAQs</h2>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
<h2>Related services</h2><div className="grid">{related.map(r=><Link className="card" key={r.slug} href={`/${r.slug}`}><h3>{r.name}</h3><p>{r.short}</p></Link>)}</div>
</div></div>}
