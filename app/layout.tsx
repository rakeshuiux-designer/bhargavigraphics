import "./globals.css";import Link from "next/link";import Script from "next/script";import type {Metadata} from "next";
import {SITE,waLink} from "@/lib/config";
export const metadata:Metadata={metadataBase:new URL(SITE.url),title:{default:"Bhargavi Graphics | Printing & Packaging in Hyderabad",template:"%s | Bhargavi Graphics"},description:"Bulk printing, offset printing and packaging solutions in Hyderabad. Request a quotation today.",openGraph:{siteName:SITE.name,type:"website"}};
export default function L({children}:{children:React.ReactNode}){const ga=process.env.NEXT_PUBLIC_GA_ID;
const ld={"@context":"https://schema.org","@type":"LocalBusiness",name:SITE.name,url:SITE.url,address:{"@type":"PostalAddress",addressLocality:"Hyderabad",addressRegion:"Telangana",addressCountry:"IN"}};
return <html lang="en-IN"><body>
<header><div className="wrap"><Link href="/"><img src="/logo.png" alt="Bhargavi Designing & Printing logo"/></Link>
<nav><Link className="hide" href="/#services">Services</Link><Link className="hide" href="/request-a-quote">Request a Quote</Link><Link className="btn" href="/request-a-quote">GET A QUOTE</Link></nav></div></header>
<main>{children}</main>
<footer><div className="wrap"><b>Bhargavi Graphics</b> — Hyderabad, Telangana, India.<br/>{SITE.phone}{SITE.email&&` · ${SITE.email}`}</div></footer>
<a className="wa" href={waLink()} target="_blank" rel="noopener">WhatsApp</a>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/>
{ga&&<><Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive"/><Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`}</Script></>}
</body></html>}
