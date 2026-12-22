import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, Sparkles, Briefcase, GraduationCap, Mail, MapPin } from "lucide-react";

const products = [
  { icon: FileText, title: "Reports, made simpler", description: "Create internship, project and thesis reports with guided forms, chapter-wise writing and document downloads.", to: "/generate", label: "Explore reports" },
  { icon: Sparkles, title: "Tools for your next step", description: "Work on your resume, statement of purpose, study notes and interview preparation in one place.", to: "/ai-tools", label: "Explore AI tools" },
  { icon: Briefcase, title: "Opportunities across India", description: "Discover government and private jobs with eligibility details and links to official application websites.", to: "/jobs", label: "Explore jobs" },
  { icon: GraduationCap, title: "A guided career journey", description: "Follow the six-step Career Program, develop skills and track your verified referral progress.", to: "/career-program", label: "Explore Career Program" },
];

const SmartlioTechnologies = () => (
  <Layout>
    <Seo
      title="SmartLio Technologies | Technology for Students & Careers"
      description="Explore SmartLio Technologies and Smartlio's student-focused products: report generation, AI career tools, job discovery and a guided Career Program."
      path="/smartlio-technologies"
      jsonLd={{ "@context": "https://schema.org", "@type": "Organization", name: "SmartLio Technologies", url: "https://smartlio.in/smartlio-technologies", email: "info@smartlio.in", address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" } }}
    />
    <div className="container mx-auto max-w-6xl px-4 py-6 md:py-10">
      <section className="relative overflow-hidden rounded-3xl bg-secondary px-6 py-12 text-secondary-foreground md:px-12 md:py-20">
        <div aria-hidden="true" className="absolute -right-24 -top-24 h-96 w-96 rounded-full border-[48px] border-primary/30" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-foreground/75">Built for Bharat. Designed for possibility.</p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">SmartLio<br />Technologies</h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-secondary-foreground/85">Making technology useful for the next generation of students and job-seekers.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90"><Link to="/ai-tools">Discover Smartlio <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
              <Button asChild variant="outline" className="border-secondary-foreground/40 bg-transparent text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground"><a href="mailto:info@smartlio.in">Get in touch</a></Button>
            </div>
          </div>
          <div className="rounded-2xl border border-secondary-foreground/20 bg-secondary-foreground/5 p-6 md:p-8">
            <div className="inline-flex rounded-lg bg-white p-3"><img src="/smartlio_logo.png" alt="Smartlio" width="170" height="48" className="h-10 w-auto" /></div>
            <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-secondary-foreground/70">Our student platform</p>
            <h2 className="mt-2 text-2xl font-semibold">One place. Your next chapter.</h2>
            <p className="mt-4 text-sm leading-relaxed text-secondary-foreground/80">From an internship report to a job interview, Smartlio brings practical tools and career opportunities together.</p>
            <Link to="/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold hover:underline">Visit Smartlio <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16" aria-labelledby="products-heading">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">What you can explore</p>
        <h2 id="products-heading" className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Practical technology. Real next steps.</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">Explore the products and features already available on Smartlio, built around everyday student and career needs.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {products.map(({ icon: Icon, title, description, to, label }) => (
            <article key={to} className="flex flex-col rounded-2xl border bg-card p-6 md:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-6 w-6" /></div>
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
              <Link to={to} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">{label}<ArrowRight className="h-4 w-4" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-col justify-between gap-6 rounded-2xl border bg-primary/5 p-6 md:flex-row md:items-center md:p-10">
        <div><h2 className="text-2xl font-bold">Let’s start a conversation.</h2><p className="mt-3 text-muted-foreground">Questions about Smartlio or its products? Get in touch.</p><p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="h-4 w-4" /> Bengaluru, India</p></div>
        <a href="mailto:info@smartlio.in" className="inline-flex items-center gap-2 break-all font-semibold text-primary hover:underline"><Mail className="h-5 w-5 shrink-0" />info@smartlio.in</a>
      </section>
    </div>
  </Layout>
);

export default SmartlioTechnologies;