import {products} from "@/lib/products";import {SITE} from "@/lib/config";
export default function s(){return["","request-a-quote",...products.map(p=>p.slug)].map(u=>({url:`${SITE.url}/${u}`}))}
