import Link from "next/link";
import { createPublicClient } from "@/lib/supabase/public";
import { ArrowRight, Check } from "lucide-react";
import { IdeaCard } from "@/components/ideas/idea-card";
import { FuturisticHero } from "@/components/site/futuristic-hero";
import { ServiceCard } from "@/components/site/service-card";
import { getLatestBusinessIdeas, getServices } from "@/lib/content";

export default async function HomePage() {
  const [services, ideas] = await Promise.all([getServices(), getLatestBusinessIdeas(3)]);
  const db = createPublicClient();
  const [settings, products, cases] = await Promise.all([
    db.from("studio_home").select("headline,introduction").eq("id", true).single(),
    db.from("products").select("slug,name,stage").eq("published", true).order("name").limit(3),
    db.from("studio_publications").select("id,title,outcome").eq("kind","case-study").eq("published",true).limit(3),
  ]);
  if (settings.error || products.error || cases.error) throw new Error("Could not load studio homepage.");
  const featuredServices = services.filter((item) => item.is_featured).slice(0, 4);
  return (
    <>
      <section className="home-hero"><div className="hero-grid" aria-hidden="true" /><div className="container home-hero-layout"><div className="home-hero-copy"><span className="kicker">Software Product and Innovation Studio</span><h1>{settings.data.headline}</h1><p>{settings.data.introduction}</p><div className="hero-actions"><Link className="button button-primary" href="/products">Explore Our Products <ArrowRight size={17} /></Link><Link className="button button-secondary" href="/problems/submit">Submit a Business Problem</Link></div><div className="hero-trust"><span><Check size={15} /> Workflow research</span><span><Check size={15} /> Product validation</span><span><Check size={15} /> Software delivery</span></div></div><FuturisticHero /></div><div className="container capability-row"><span>Discover</span><i /><span>Validate</span><i /><span>Prototype</span><i /><span>Pilot</span><i /><span>Build</span></div></section>
      <section className="section container"><h2>Software products</h2>
        {products.data.length ? products.data.map(product => <p key={product.slug}><Link href={`/products/${product.slug}`}>{product.name}</Link> · {product.stage}</p>) : <p>Explore our research while our first products are being developed.</p>}
        <Link className="text-link" href="/products">Browse products</Link>
      </section>
      <section className="section container"><h2>Business Problem Hub</h2><p>Share a workflow that slows your team down or help validate a challenge we are researching.</p>
        <Link className="text-link" href="/problems">Explore reviewed problems</Link>
      </section>
      <section className="section container"><h2>Case studies</h2>
        {cases.data.map(study => <article key={study.id}><h3>{study.title}</h3><p>{study.outcome}</p></article>)}
        <Link className="text-link" href="/case-studies">View case studies</Link>
      </section>
      <section className="section ideas-home-section"><div className="container"><div className="section-heading"><div><span className="section-label">Innovation Lab</span><h2>Explore the opportunities we are researching.</h2></div><Link className="text-link" href="/ideas">Explore all ideas <ArrowRight size={16} /></Link></div>{ideas.length ? <div className="idea-grid">{ideas.map((idea, index) => <IdeaCard key={idea.id} idea={idea} priority={index === 0} />)}</div> : <div className="empty-state"><h2>New opportunities are on the way.</h2><p>The first practical business ideas are being prepared for the community.</p><Link className="button button-secondary" href="/account/signup">Create your account</Link></div>}</div></section>
      <section className="section intro-section section-soft"><div className="container intro-grid"><span className="section-label">Why Infinity Aura</span><div><h2>From operational problems to practical software.</h2><p>We study how organizations work, test demand with the people affected, and build software around a measurable outcome.</p><Link className="text-link" href="/about">Learn about Infinity Aura <ArrowRight size={16} /></Link></div></div></section>
      <section className="section"><div className="container"><div className="section-heading"><div><span className="section-label">Technology Services</span><h2>When an idea needs the right technology.</h2></div><Link className="text-link" href="/services">View all services <ArrowRight size={16} /></Link></div><div className="service-grid">{featuredServices.map((service) => <ServiceCard key={service.id} href={`/services/${service.slug}`} iconKey={service.icon_key} title={service.title} summary={service.summary} />)}</div></div></section>
      <section className="section"><div className="container simple-cta"><div><span className="section-label">Start a conversation</span><h2>Need software for your organization?</h2><p>Tell us what you are trying to achieve. We will help define a clear, practical way forward.</p></div><Link className="button button-primary" href="/contact">Request a quote <ArrowRight size={17} /></Link></div></section>
    </>
  );
}
