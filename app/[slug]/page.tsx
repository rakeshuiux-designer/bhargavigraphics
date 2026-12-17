import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { products, faqs } from "@/lib/products";
import QuoteForm from "@/components/QuoteForm";
import { waLink, SITE } from "@/lib/config";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.name} in Hyderabad`;
  const description = `${p.short} Customised printing by ${SITE.name} in Hyderabad. Serving Telangana and Andhra Pradesh. Request a quotation.`;
  return {
    title,
    description,
    alternates: { canonical: `/${p.slug}` },
    openGraph: {
      title: `${title} | ${SITE.name}`,
      description,
      url: `${SITE.url}/${p.slug}`,
      images: [{ url: p.image || `/products/${p.slug}-1.svg`, width: 1200, height: 900, alt: `${p.name}` }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE.name}`, description, images: [p.image || `/products/${p.slug}-1.svg`] },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const related = products.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <div className="sec">
      <div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / <Link href="/#services">Services</Link> / {p.name}</div>
        <div className="page-hero">
          <div>
            <p className="eyebrow">Service</p>
            <h1>{p.name} in Hyderabad</h1>
            <p className="lead">{p.intro}</p>
            <div className="row">
              <a className="btn" href="#quote-form">Request a Quote</a>
              <a className="btn g" href={waLink(p.name)} target="_blank" rel="noopener noreferrer">WhatsApp about this</a>
            </div>
            <div className="hero-points">
              <span>MOQ: 500+ pieces</span>
              <span>Typical turnaround: 3 days</span>
              <span>Custom sizes available</span>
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
            <h2>Good to know</h2>
            <ul className="detail-list">
              <li><strong>Minimum order:</strong> 500 pieces per item (may vary by spec)</li>
              <li><strong>Turnaround:</strong> Around 3 days after approval &amp; confirmation</li>
              <li><strong>Design:</strong> Share your own artwork or ask for design assistance</li>
              <li><strong>Delivery:</strong> Hyderabad, Telangana, and Andhra Pradesh</li>
              <li><strong>Payment:</strong> Bank Transfer / UPI</li>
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
