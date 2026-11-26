import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { IdeaCard } from "@/components/ideas/idea-card";
import { FuturisticHero } from "@/components/site/futuristic-hero";
import { ServiceCard } from "@/components/site/service-card";
import { getLatestBusinessIdeas, getServices } from "@/lib/content";

export default async function HomePage() {
  const [services, ideas] = await Promise.all([getServices(), getLatestBusinessIdeas(3)]);
  const featuredServices = services.filter((item) => item.is_featured).slice(0, 4);
  return (
    <>
      <section className="home-hero"><div className="hero-grid" aria-hidden="true" /><div className="container home-hero-layout"><div className="home-hero-copy"><span className="kicker">Software Product and Innovation Studio</span><h1>Real problems. Intelligent software. Meaningful impact.</h1><p>Infinity Aura Technologies discovers real-world business challenges, develops innovative software products, and helps organizations operate smarter through technology.</p><div className="hero-actions"><Link className="button button-primary" href="/products">Explore Our Products <ArrowRight size={17} /></Link><Link className="button button-secondary" href="/problems/submit">Submit a Business Problem</Link></div><div className="hero-trust"><span><Check size={15} /> Workflow research</span><span><Check size={15} /> Product validation</span><span><Check size={15} /> Software delivery</span></div></div><FuturisticHero /></div><div className="container capability-row"><span>Discover</span><i /><span>Validate</span><i /><span>Prototype</span><i /><span>Pilot</span><i /><span>Build</span></div></section>
      <section className="section ideas-home-section"><div className="container"><div className="section-heading"><div><span className="section-label">Innovation Lab</span><h2>Explore the opportunities we are researching.</h2></div><Link className="text-link" href="/ideas">Explore all ideas <ArrowRight size={16} /></Link></div>{ideas.length ? <div className="idea-grid">{ideas.map((idea, index) => <IdeaCard key={idea.id} idea={idea} priority={index === 0} />)}</div> : <div className="empty-state"><h2>New opportunities are on the way.</h2><p>The first practical business ideas are being prepared for the community.</p><Link className="button button-secondary" href="/account/signup">Create your account</Link></div>}</div></section>
      <section className="section intro-section section-soft"><div className="container intro-grid"><span className="section-label">Why Infinity Aura</span><div><h2>From operational problems to practical software.</h2><p>We study how organizations work, test demand with the people affected, and build software around a measurable outcome.</p><Link className="text-link" href="/about">Learn about Infinity Aura <ArrowRight size={16} /></Link></div></div></section>
      <section className="section"><div className="container"><div className="section-heading"><div><span className="section-label">Technology Services</span><h2>When an idea needs the right technology.</h2></div><Link className="text-link" href="/services">View all services <ArrowRight size={16} /></Link></div><div className="service-grid">{featuredServices.map((service) => <ServiceCard key={service.id} href={`/services/${service.slug}`} iconKey={service.icon_key} title={service.title} summary={service.summary} />)}</div></div></section>
      <section className="section"><div className="container simple-cta"><div><span className="section-label">Start a conversation</span><h2>Need software for your organization?</h2><p>Tell us what you are trying to achieve. We will help define a clear, practical way forward.</p></div><Link className="button button-primary" href="/contact">Request a quote <ArrowRight size={17} /></Link></div></section>
    </>
  );
}
