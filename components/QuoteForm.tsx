"use client";
import {useState} from "react";
import {products} from "@/lib/products";
export default function QuoteForm({product}:{product?:string}){
const [st,setSt]=useState<"idle"|"loading"|"ok"|"err">("idle");const [msg,setMsg]=useState("");
async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();if(st==="loading")return;
const fd=new FormData(e.currentTarget);const f=fd.get("file") as File;
if(f&&f.size>5*1024*1024){setSt("err");setMsg("File must be under 5 MB.");return}
if(!product&&!fd.getAll("products").length){setSt("err");setMsg("Please select at least one product.");return}
setSt("loading");
try{const r=await fetch("/api/quote",{method:"POST",body:fd});const j=await r.json();
if(!r.ok)throw new Error(j.error||"Failed");setSt("ok")}catch(x:any){setSt("err");setMsg(x.message||"Something went wrong. Please try WhatsApp.")}}
if(st==="ok")return <div className="card"><h3>Thank you!</h3><p>Your quotation request has been received. Our team will contact you shortly.</p></div>;
return <form onSubmit={submit} className="card form" id="quote">
<h2>Request a Quotation</h2><p>Tell us your printing requirements. Share your specifications and our team will get in touch with you.</p>
<input type="text" name="website" tabIndex={-1} autoComplete="off" style={{display:"none"}}/>
<label>Full Name *<input name="name" required/></label>
<label>Company / Business Name<input name="company"/></label>
<label>Mobile Number *<input name="mobile" required pattern="[6-9][0-9]{9}" inputMode="numeric" title="10-digit Indian mobile number"/></label>
<label>WhatsApp Number<input name="whatsapp" inputMode="numeric"/></label>
<label>Email Address *<input name="email" type="email" required/></label>
{product?<label>Product<input name="products" value={product} readOnly/></label>:
<fieldset><legend>Products *</legend>{products.map(p=><label key={p.slug} className="chk"><input type="checkbox" name="products" value={p.name}/> {p.name}</label>)}</fieldset>}
<label>Required Quantity *<input name="quantity" required/></label>
<label>Product Size / Dimensions<input name="size"/></label>
<label>Paper / Material<input name="material"/></label>
<label>Colour Requirements<input name="colour"/></label>
<label>Finishing Requirements<input name="finishing"/></label>
<label>Delivery Location *<input name="location" required/></label>
<label>Additional Instructions<textarea name="notes" rows={4}/></label>
<label>Upload Design / Reference (PDF, JPG, PNG, AI, CDR; max 5 MB)<input type="file" name="file" accept=".pdf,.jpg,.jpeg,.png,.ai,.cdr"/></label>
{st==="err"&&<p role="alert" className="err">{msg}</p>}
<button className="btn" disabled={st==="loading"}>{st==="loading"?"SUBMITTING…":"SUBMIT QUOTATION REQUEST"}</button></form>}
