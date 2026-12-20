export type Product = { slug: string; name: string; short: string; intro: string; uses: string[]; image?: string };

const P = (slug: string, name: string, short: string, intro: string, uses: string[], image?: string): Product => ({
  slug,
  name,
  short,
  intro,
  uses,
  image,
});

export const products: Product[] = [
  P("packaging-cardboard-bulk-printing","Packaging / Cardboard Bulk Printing","Custom packaging and cardboard box printing for products and bulk orders.","Customised packaging and cardboard box printing for brands, manufacturers, and bulk business requirements. We produce boxes and packaging to your size, material, and branding needs.",["Product packaging boxes","Cardboard & folding cartons","Custom sizes and styles","Bulk order printing"],"/products/packaging-cardboard-bulk-printing-1.png"),
  P("flute-board-printing","Flute Board Printing","Printed flute boards and corrugated packaging.","Printed flute board and corrugated packaging, plus display solutions for products.",["Corrugated packaging","Display packaging","Custom printed boards","Product displays"],"/products/flute-board-printing-1.png"),
  P("cloth-printing","Cloth Printing (T-Shirts & Cloth Flags)","Custom printing on T-shirts, cloth flags and fabric.","Printing on cloth for T-shirts, cloth flags, banners, promotional materials and other fabric applications.",["T-shirt printing","Cloth flags","Fabric banners","Promotional cloth items"],"/products/cloth-printing-1.png"),
  P("brochure-printing","Brochures / Catalogues","Bi-fold, tri-fold and multi-page brochures and catalogues.","Corporate and promotional brochures and product catalogues, printed to your specifications.",["Bi-fold and tri-fold","Multi-page brochures","Product catalogues","Marketing handouts"],"/products/brochure-printing-1.png"),
  P("flyers-pamphlets","Flyers / Pamphlets","Promotional flyers and pamphlets for marketing and events.","High-quality flyers and pamphlets for promotions, offers, events, and business marketing.",["Promotional flyers","Pamphlets","Event handouts","Business marketing prints"],"/products/flyers-pamphlets-1.png"),
  P("id-cards","ID Cards","Professional ID cards for staff, students and events.","Custom ID card printing for offices, schools, events, and organisations with clear details and professional finish.",["Employee ID cards","Student ID cards","Event/pass cards","Custom layouts"],"/products/id-cards-1.png"),
  P("bill-books","Bill Books / Voucher Books","Custom bill books and voucher books for business use.","Printed bill books, voucher books, and receipt books with your business details and numbering requirements.",["Bill books","Voucher books","Receipt books","Custom business formats"],"/products/bill-books-1.png"),
  P("letterhead-printing","Letterheads Printing","Corporate letterheads and business stationery.","Customised letterheads and office stationery for a professional look.",["Letterheads","Business stationery","Office print materials","Branded documents"],"/products/letterhead-printing-1.png"),
  P("visiting-card-printing","Visiting Cards","Corporate and premium business cards.","Single and double-sided visiting cards in different papers and finishes.",["Corporate cards","Premium cards","Paper and finish options","Double-sided cards"],"/products/visiting-card-printing-1.png"),
  P("pouches-printing","Packing Pouches Printing","Printed flexible packaging pouches.","Branded stand-up and flexible packaging pouches for your products.",["Stand-up pouches","Custom branded pouches","Product pouches","Flexible packaging"],"/products/pouches-printing-1.png"),
  P("labels-stickers-printing","Labels / Stickers","Product labels, roll labels and die-cut stickers.","Labels and stickers in custom shapes, materials and finishes for products, packaging and promotions.",["Roll labels","Die-cut stickers","Packaging labels","Promotional stickers"],"/products/labels-stickers-printing-1.png"),
  P("screen-printing","Screen Printing","Screen printing for fabric, promotional and custom items.","Screen printing services for garments, promotional materials, and custom business needs.",["Garment printing","Promotional items","Custom screen prints","Bulk orders"],"/products/screen-printing-1.png"),
  P("gift-items-printing","Gift Items Printing","Custom printed gift items for branding and promotions.","Personalised and branded gift item printing for corporate gifting, events, and promotions.",["Corporate gifts","Promotional gifts","Custom branded items","Event giveaways"],"/products/gift-items-printing-1.png"),
  P("flex-vinyl-printing","Flex & Vinyl Printing","Flex banners and vinyl prints for outdoor and indoor promotion.","Flex and vinyl printing for banners, shop branding, promotions, and events.",["Flex banners","Vinyl prints","Shop/outdoor branding","Event displays"],"/products/flex-vinyl-printing-1.png"),
  P("jute-carry-bags-printing","Jute Bags / Carry Bags Printing","Printed jute bags and carry bags for branding and packaging.","Custom printed jute bags and carry bags for shops, promotions, events, and eco-friendly branding.",["Jute bags","Carry bags","Branded bags","Promotional bags"],"/products/jute-carry-bags-printing-1.png"),
  P("hoarding-stalls-standees","Hoarding / Stalls / Standees Making","Hoardings, stalls and standees for promotions and events.","Branding and display solutions including hoardings, stall graphics, and standees for events and promotions.",["Hoardings","Stall branding","Standees","Event displays"],"/products/hoarding-stalls-standees-1.png"),
  P("key-chains-printing","Key Chains Printing","Custom printed key chains for gifts and promotions.","Custom key chain printing for branding, giveaways, and personalised gifts.",["Promotional key chains","Branded key chains","Gift key chains","Custom designs"],"/products/key-chains-printing-1.png"),
  P("report-covers-files","OP Files, X-Ray Covers, Report Covers","Printed files and covers for hospitals, clinics and offices.","Custom printed OP files, X-ray covers, report covers, and office file products for professional use.",["OP files","X-ray covers","Report covers","Office file printing"],"/products/report-covers-files-1.png"),
];

export const faqs: [string, string][] = [
  ["What is the minimum order quantity?", "Minimum quantities depend on the product and its specifications. Share the item and required quantity in your quotation request so we can confirm what is possible."],
  ["Can I provide my own design?", "Yes. You can share your own print-ready artwork with your enquiry. Graphic design assistance is also available if you need help preparing your design."],
  ["Do you offer customised sizes and materials?", "Yes. Options depend on the product. Include your preferred size, material or paper GSM, colour, and finishing requirements when requesting a quotation."],
  ["Do you provide design assistance?", "Yes. Mention the design support you need in your quotation request so the requirement can be reviewed."],
  ["How long will my printing order take?", "The production timeline depends on the product, quantity, material, finishing, and design approval. The expected timeline will be confirmed with your quotation."],
  ["Which areas do you serve?", "Bhargavi Graphics serves customers across Hyderabad, Telangana, and Andhra Pradesh."],
  ["How do payment and delivery work?", "A 50% advance is required to begin the order. The balance is payable when the printed material is ready, before dispatch. Deliveries to Andhra Pradesh and Telangana can be arranged through RTC Cargo; transport charges are payable by the customer."],
  ["How can I get a quotation?", "Use the Request a Quote form or contact Bhargavi Graphics on WhatsApp. Share the product, quantity, size, material, finishing, delivery location, and artwork if available."],
];
