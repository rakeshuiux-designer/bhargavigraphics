import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { products, faqs } from "@/lib/products";
import QuoteForm from "@/components/QuoteForm";
import { waLink, SITE } from "@/lib/config";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
type Props = { params: Promise<{ slug: string }> };

const relatedServiceSlugs: Record<string, string[]> = {
  "packaging-cardboard-bulk-printing": ["flute-board-printing", "pouches-printing", "labels-stickers-printing"],
  "flute-board-printing": ["packaging-cardboard-bulk-printing", "hoarding-stalls-standees", "pouches-printing"],
  "cloth-printing": ["screen-printing", "gift-items-printing", "jute-carry-bags-printing"],
  "brochure-printing": ["flyers-pamphlets", "visiting-card-printing", "letterhead-printing"],
  "flyers-pamphlets": ["brochure-printing", "visiting-card-printing", "hoarding-stalls-standees"],
  "id-cards": ["letterhead-printing", "bill-books", "visiting-card-printing"],
  "bill-books": ["letterhead-printing", "visiting-card-printing", "report-covers-files"],
  "letterhead-printing": ["bill-books", "visiting-card-printing", "brochure-printing"],
  "visiting-card-printing": ["letterhead-printing", "brochure-printing", "flyers-pamphlets"],
  "pouches-printing": ["packaging-cardboard-bulk-printing", "labels-stickers-printing", "flute-board-printing"],
  "labels-stickers-printing": ["pouches-printing", "packaging-cardboard-bulk-printing", "flute-board-printing"],
  "screen-printing": ["cloth-printing", "gift-items-printing", "jute-carry-bags-printing"],
  "gift-items-printing": ["key-chains-printing", "cloth-printing", "jute-carry-bags-printing"],
  "flex-vinyl-printing": ["hoarding-stalls-standees", "flute-board-printing", "flyers-pamphlets"],
  "jute-carry-bags-printing": ["gift-items-printing", "screen-printing", "cloth-printing"],
  "hoarding-stalls-standees": ["flex-vinyl-printing", "flute-board-printing", "flyers-pamphlets"],
  "key-chains-printing": ["gift-items-printing", "visiting-card-printing", "jute-carry-bags-printing"],
  "report-covers-files": ["bill-books", "letterhead-printing", "brochure-printing"],
};

const titleBySlug: Record<string, string> = {
  "packaging-cardboard-bulk-printing": "Cardboard Packaging Printing Hyderabad",
  "flute-board-printing": "Flute Board Printing Hyderabad",
  "cloth-printing": "T-Shirt & Cloth Printing Hyderabad",
  "brochure-printing": "Brochure & Catalogue Printing Hyderabad",
  "flyers-pamphlets": "Flyer & Pamphlet Printing Hyderabad",
  "id-cards": "ID Card Printing Hyderabad",
  "bill-books": "Bill & Voucher Book Printing Hyderabad",
  "letterhead-printing": "Letterhead Printing Hyderabad",
  "visiting-card-printing": "Visiting Card Printing Hyderabad",
  "pouches-printing": "Printed Packaging Pouches Hyderabad",
  "labels-stickers-printing": "Label & Sticker Printing Hyderabad",
  "screen-printing": "Screen Printing Hyderabad",
  "gift-items-printing": "Promotional Gift Printing Hyderabad",
  "flex-vinyl-printing": "Flex & Vinyl Printing Hyderabad",
  "jute-carry-bags-printing": "Jute & Carry Bag Printing Hyderabad",
  "hoarding-stalls-standees": "Hoardings & Standees Hyderabad",
  "key-chains-printing": "Custom Keychain Printing Hyderabad",
  "report-covers-files": "OP Files & Report Covers Hyderabad",
};

const descriptionBySlug: Record<string, string> = {
  "packaging-cardboard-bulk-printing": "Custom cardboard boxes and product packaging for business orders. Request a tailored quote from Bhargavi Graphics.",
  "flute-board-printing": "Printed flute boards and corrugated display packaging. Share your size and quantity for a quote.",
  "cloth-printing": "Custom T-shirt, cloth flag and fabric printing for businesses and events. Request a printing quote.",
  "brochure-printing": "Bi-fold, tri-fold and multi-page brochure and catalogue printing. Request a custom quote.",
  "flyers-pamphlets": "Promotional flyer and pamphlet printing for businesses, campaigns and events. Request a quote.",
  "id-cards": "Custom ID card printing for offices, schools and organisations. Share your requirements for a quote.",
  "bill-books": "Custom bill books, voucher books and receipt books for businesses. Request a printing quote.",
  "letterhead-printing": "Branded letterhead and office stationery printing for businesses. Request a custom quote.",
  "visiting-card-printing": "Business and visiting card printing with paper and finish options. Request a quote.",
  "pouches-printing": "Custom printed flexible packaging pouches for products. Share specifications for a quote.",
  "labels-stickers-printing": "Product labels, roll labels and die-cut sticker printing. Request a custom quote.",
  "screen-printing": "Screen printing for garments, fabric and promotional items. Share your quantity and design for a quote.",
  "gift-items-printing": "Custom printed promotional and corporate gift items. Ask Bhargavi Graphics for a tailored quote.",
  "flex-vinyl-printing": "Flex banner and vinyl printing for business promotion, shops and events. Request a quote.",
  "jute-carry-bags-printing": "Custom printed jute and carry bags for shops, events and branding. Request a quote.",
  "hoarding-stalls-standees": "Hoarding graphics, stall branding and promotional standees for events. Request a quote.",
  "key-chains-printing": "Custom printed keychains for promotional gifts and events. Share your quantity for a quote.",
  "report-covers-files": "OP files, X-ray covers and report cover printing for clinics and businesses. Request a quote.",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  const title = titleBySlug[slug] || `${p.name} Printing Hyderabad`;
  const description = descriptionBySlug[slug] || `${p.short} Request a custom printing quotation from ${SITE.name} in Hyderabad.`;
  return {
    title,
    description,
    alternates: { canonical: `/${p.slug}` },
    openGraph: {
      title: `${title} | ${SITE.name}`,
      description,
      url: `${SITE.url}/${p.slug}`,
      images: [{ url: p.image || `/products/${p.slug}-1.svg`, width: 1200, height: 900, alt: p.name }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE.name}`, description, images: [p.image || `/products/${p.slug}-1.svg`] },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const related = (relatedServiceSlugs[p.slug] || [])
    .map((slug) => products.find((x) => x.slug === slug))
    .filter((item): item is (typeof products)[number] => Boolean(item));

  return (
    <div className="sec">
      <div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / <Link href="/#services">Services</Link> / {p.name}</div>
        <div className="page-hero">
          <div>
            <p className="eyebrow">Service in Hyderabad · Telangana · Andhra Pradesh</p>
            <h1>{p.name} in Hyderabad</h1>
            <p className="lead">{p.intro}</p>
            <div className="row">
              <a className="btn" href="#quote-form">Request a Quote</a>
              <a className="btn g" href={waLink(p.name)} target="_blank" rel="noopener noreferrer">WhatsApp about this</a>
            </div>
            <div className="hero-points">
              <span>Custom sizes and specifications</span>
              <span>Quantity-based quotations</span>
              <span>Serving Telangana &amp; Andhra Pradesh</span>
            </div>
          </div>
        </div>

        <div className="grid gallery">
          {(p.image ? [p.image, `/products/${p.slug}-2.svg`, `/products/${p.slug}-3.svg`] : [1,2,3].map((i)=>`/products/${p.slug}-${i}.svg`)).map((src, idx) => (
            <div className="card media" key={src+idx}>
              <img src={src} alt={`${p.name} example ${idx + 1}`} loading={idx === 0 ? "eager" : "lazy"} width="1200" height="900" />
            </div>
          ))}
        </div>

        <div className="split section-block">
          <div className="card content-card">
            <h2>What we print</h2>
            <ul className="checklist">
              {p.uses.map((u) => <li key={u}>{u}</li>)}
            </ul>
            <p className="muted small">Need a custom size, material, or finish? Mention it in your quotation request.</p>
          </div>
          <div className="card content-card">
            <h2>Quotation and order details</h2>
            <ul className="detail-list">
              <li><strong>Quantity:</strong> Confirmed according to the selected product and specifications</li>
              <li><strong>Materials and finish:</strong> Share your preferred material, paper GSM, and finishing requirements</li>
              <li><strong>Design:</strong> Share your own artwork or ask about design assistance</li>
              <li><strong>Delivery:</strong> Serving Hyderabad, Telangana, and Andhra Pradesh; transport charges may apply</li>
              <li><strong>Payment:</strong> 50% advance; balance before dispatch</li>
            </ul>
          </div>
        </div>

        <div style={{ margin: "40px 0" }} id="quote-form">
          <QuoteForm product={p.name} />
        </div>

        <div className="section-block">
          <h2>FAQs</h2>
          <div className="faq-list">
            {faqs.map(([q, a]) => (
              <details key={q} className="card faq-item">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="section-block">
          <h2>Related services</h2>
          <div className="grid services-grid">
            {related.map((r) => (
              <Link className="card service-card" key={r.slug} href={`/${r.slug}`}>
                <div className="media">
                  <img src={r.image || `/products/${r.slug}-1.svg`} alt={`${r.name} sample`} loading="lazy" width="1200" height="900" />
                </div>
                <div className="card-body">
                  <h3>{r.name}</h3>
                  <p>{r.short}</p>
                  <span className="link-arrow">Explore service &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
