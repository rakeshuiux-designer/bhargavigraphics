export const SITE={name:"Bhargavi Graphics",url:process.env.NEXT_PUBLIC_SITE_URL||"https://wedobulkprinting.in",
wa:process.env.NEXT_PUBLIC_WHATSAPP||"",phone:process.env.NEXT_PUBLIC_PHONE||"",email:process.env.NEXT_PUBLIC_EMAIL||""};
export const waLink=(p?:string)=>`https://wa.me/${SITE.wa}?text=${encodeURIComponent(p?`Hello Bhargavi Graphics, I am interested in your ${p} printing services. Please share the details.`:"Hello Bhargavi Graphics, I would like to enquire about your printing services.")}`;
