export type Product = { slug: string; name: string; short: string; intro: string; uses: string[] };

const P = (slug: string, name: string, short: string, intro: string, uses: string[]): Product => ({
  slug,
  name,
  short,
  intro,
  uses,
});

export const products: Product[] = [
  P("package-printing","Package Printing","Customised printed packaging for products and brands.","Printed product packaging, custom folding cartons and retail packaging, produced to your artwork, size and finishing needs.",["Folding cartons","Retail packaging","Branded product boxes","Finishing options on request"]),
  P("cardboard-box-printing","Cardboard Product Boxes","Custom printed cardboard boxes in many styles.","Printed cardboard and folding carton boxes for product packaging, in standard and custom shapes.",["Folding carton boxes","Retail cartons","Custom-shaped boxes","Multiple box designs"]),
  P("pharmaceutical-carton-printing","Pharmaceutical Carton Boxes","Printed medicine cartons and healthcare packaging.","Custom printed folding cartons for medicine and healthcare brands, in sizes and styles to suit your product. Artwork and regulatory content are supplied and approved by you.",["Medicine cartons","Healthcare packaging","Various carton sizes","Customised printing options"]),
  P("flute-board-printing","Flute Board Printing","Printed flute boards and corrugated packaging.","Printed flute board and corrugated packaging, plus display solutions for products.",["Corrugated packaging","Display packaging","Custom printed boards","Product displays"]),
  P("cloth-printing","Cloth Printing (T-Shirts & Cloth Flags)","Custom printing on cloth, T-shirts and cloth flags.","Printing on cloth for T-shirts, cloth flags, banners, promotional materials and other fabric applications.",["T-shirt printing","Cloth flags","Fabric banners","Promotional cloth items"]),
  P("labels-stickers-printing","Labels & Stickers","Product labels, roll labels and die-cut stickers.","Labels and stickers in custom shapes, materials and finishes for products, packaging and promotions.",["Roll labels","Die-cut stickers","Packaging labels","Promotional stickers"]),
  P("pouches-printing","Pouches Printing","Printed flexible packaging pouches.","Branded stand-up and flexible packaging pouches for your products.",["Stand-up pouches","Custom branded pouches","Product pouches"]),
  P("brochure-printing","Brochures / Catalogues","Bi-fold, tri-fold and multi-page brochures and catalogues.","Corporate and promotional brochures and product catalogues, printed to your specifications.",["Bi-fold and tri-fold","Multi-page brochures","Product catalogues"]),
  P("visiting-card-printing","Visiting Cards","Corporate and premium business cards.","Single and double-sided visiting cards in different papers and finishes.",["Corporate cards","Premium cards","Paper and finish options"]),
  P("letterhead-printing","Letterheads Printing","Corporate letterheads and business stationery.","Customised letterheads and office stationery for a professional look.",["Letterheads","Business stationery"]),
  P("single-colour-printing","Single Colour Printing","Single-colour commercial printing jobs.","Single-colour printing for forms, stationery, packaging and more.",["Forms and stationery","Packaging","Commercial jobs"]),
  P("multi-colour-printing","Multi Colour Printing","Full-colour CMYK commercial printing.","Full-colour printing for packaging, brochures and promotional materials.",["CMYK printing","Packaging","Brochures","Promotional materials"]),
];

export const moreServices = [
  "Flyers / Pamphlets",
  "ID Cards",
  "Bill Books / Voucher Books",
  "Screen Printing",
  "Gift Items Printing",
  "Flex & Vinyl Printing",
  "Jute Bags / Carry Bags Printing",
  "Hoarding / Stalls / Standees Making",
  "Key Chains Printing",
  "OP Files, X-Ray Covers, Report Covers",
];

export const faqs: [string, string][] = [
  ["What is the minimum order quantity?", "Minimum order quantity is 500 pieces per item (may vary by product/specification). Share your requirement and we will confirm the exact MOQ."],
  ["Can I provide my own design?", "Yes. You can upload your own artwork/design with your enquiry. We also provide graphic design support if you need help."],
  ["Do you offer customised sizes?", "Yes. Custom sizes and specifications are available based on your product and packaging needs."],
  ["Do you provide design assistance?", "Yes. Our team can assist with graphic design and print-ready artwork. Mention your requirement in the form."],
  ["What is the typical turnaround time?", "Typical turnaround time is around 3 days after design approval and order confirmation (depends on quantity and job type)."],
  ["Which areas do you deliver to?", "We serve Hyderabad, across Telangana, and Andhra Pradesh."],
  ["How can I get a quotation and pay?", "Submit the quotation form or message us on WhatsApp with your specs. Quotations are shared based on requirements. Payment is accepted mainly via Bank Transfer / UPI."],
];
