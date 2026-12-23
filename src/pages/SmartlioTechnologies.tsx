import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { ArrowRight, Network, Globe, Smartphone, LayoutDashboard, Check, Mail, MapPin } from "lucide-react";

const services = [
  { icon: Network, title: "MLM apps & referral platforms", description: "Custom member networks, referral tracking, configurable compensation rules and clear commission statements — designed around your business model." },
  { icon: LayoutDashboard, title: "Member & admin dashboards", description: "Give members a clear view of their network, orders and earnings, with role-based controls and reporting for your team." },
  { icon: Globe, title: "Website design & development", description: "Business websites, product landing pages and customer portals with clear messaging and layouts that work across phones and desktops." },
  { icon: Smartphone, title: "Mobile app development", description: "Plan Android and iPhone experiences for members and customers, from onboarding and product discovery to account management." },
];

const mlmFeatures = ["Member registration & referral IDs", "Network and genealogy views", "Business-specific commission rules", "Product orders & payment integration", "Commission statements & payout requests", "Admin controls & activity reports"];
const enquiryUrl = "mailto:info@smartlio.in?subject=MLM%20app%20development%20enquiry";

const SmartlioTechnologies = () => (
  <Layout>
    <Seo
      title="MLM App & Website Development | SmartLio Technologies"
      description="SmartLio Technologies offers custom MLM app development, referral platforms, business websites and mobile app design. Discuss your project with our Bengaluru team."
      path="/smartlio-technologies"
      jsonLd={{ "@context": "https://schema.org", "@type": "Organization", name: "SmartLio Technologies", url: "https://smartlio.in/smartlio-technologies", email: "info@smartlio.in", address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" } }}
    />
    <div className="container mx-auto max-w-6xl px-4 py-6 md:py-10">
      <section className="relative overflow-hidden rounded-3xl bg-secondary px-6 py-12 text-secondary-foreground md:px-12 md:py-20">
        <div aria-hidden="true" className="absolute -right-24 -top-24 h-96 w-96 rounded-full border-[48px] border-primary/30" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-foreground/75">Website & app development · Bengaluru, India</p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Your MLM business.<br /><span className="text-accent">A smarter digital platform.</span></h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-secondary-foreground/85">SmartLio Technologies designs websites and apps for your business, with a focus on MLM platforms, member networks and referral management.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90"><a href={enquiryUrl}>Discuss your MLM app <ArrowRight className="ml-2 h-4 w-4" /></a></Button>
              <Button asChild variant="outline" className="border-secondary-foreground/40 bg-transparent text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground"><a href="#services">Explore our services</a></Button>
            </div>
          </div>
          <div className="rounded-2xl border border-secondary-foreground/20 bg-secondary-foreground/5 p-6 md:p-8">
            <div className="inline-flex rounded-lg bg-white p-3"><img src="/smartlio_logo.png" alt="Smartlio" width="170" height="48" className="h-10 w-auto" /></div>
            <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-secondary-foreground/70">Our focus</p>
            <h2 className="mt-2 text-2xl font-semibold">Your network. One connected experience.</h2>
            <p className="mt-4 text-sm leading-relaxed text-secondary-foreground/80">Connect your members, products and operations with a platform designed around your approved business rules.</p>
            <div className="mt-6 flex flex-wrap gap-2">{["MLM apps", "Websites", "Mobile apps"].map(label => <span key={label} className="rounded-full border border-secondary-foreground/25 px-3 py-1 text-xs font-medium">{label}</span>)}</div>
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 py-12 md:py-16" aria-labelledby="services-heading">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">What we design & develop</p>
        <h2 id="services-heading" className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Built around your business.</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">From your public website to your member app, bring your business experience together. Scope, integrations and delivery are agreed after reviewing your requirements.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {services.map(({ icon: Icon, title, description }) => (
            <article key={title} className="flex flex-col rounded-2xl border bg-card p-6 md:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-6 w-6" /></div>
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
              
            </article>
          ))}
        </div>
      </section>

      <section className="mb-12 grid gap-8 rounded-2xl border bg-card p-6 md:p-10 lg:grid-cols-2" aria-labelledby="mlm-heading">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">MLM app development</p>
          <h2 id="mlm-heading" className="mt-3 text-3xl font-bold tracking-tight">A clear view of every member and every transaction.</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">Choose the capabilities your business needs. We can scope a custom platform for your network structure, product sales and transparent commission management.</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Commission rules should support lawful product or service sales, not recruitment-only payouts. Legal and regulatory review remains your business’s responsibility; no income or compliance guarantees are made.</p>
        </div>
        <ul className="grid content-center gap-4">
          {mlmFeatures.map(feature => <li key={feature} className="flex items-center gap-3 rounded-xl bg-primary/5 p-3 text-sm font-medium"><Check className="h-5 w-5 shrink-0 text-primary" />{feature}</li>)}
        </ul>
      </section>

      <section className="pb-12" aria-labelledby="process-heading">
        <h2 id="process-heading" className="text-3xl font-bold tracking-tight">From idea to launch.</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[{ title: "Understand your business", text: "Share your audience, network model, platform needs and must-have features." }, { title: "Agree the design & scope", text: "Review the user journey, commission rules, integrations, timeline and project quote." }, { title: "Develop, test & launch", text: "Plan development, acceptance checks and launch support around the agreed scope." }].map((step, i) => <div key={step.title} className="rounded-2xl border p-6"><p className="text-sm font-bold text-primary">0{i + 1}</p><h3 className="mt-3 text-lg font-semibold">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p></div>)}
        </div>
      </section>

      <section className="flex flex-col justify-between gap-6 rounded-2xl border bg-primary/5 p-6 md:flex-row md:items-center md:p-10">
        <div><h2 className="text-2xl font-bold">Have an MLM app or website in mind?</h2><p className="mt-3 text-muted-foreground">Tell us about your business and the platform you want to create.</p><p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="h-4 w-4" /> Bengaluru, India</p></div>
        <a href={enquiryUrl} className="inline-flex items-center gap-2 break-all font-semibold text-primary hover:underline"><Mail className="h-5 w-5 shrink-0" />info@smartlio.in</a>
      </section>
      <p className="mt-8 text-center text-sm text-muted-foreground">Looking for our student and career platform? <Link to="/" className="font-semibold text-primary hover:underline">Explore Smartlio</Link></p>
    </div>
  </Layout>
);

export default SmartlioTechnologies;