import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, Landmark, CheckCircle2, FileText, CreditCard, ArrowRight } from "lucide-react";

type Faq = { q: string; a: string };

const sections: { id: string; title: string; icon: typeof Landmark; items: Faq[] }[] = [
  {
    id: "ai-tools",
    title: "AI tools and reports",
    icon: FileText,
    items: [
      { q: "What can I create with Smartlio?", a: "Create internship, project and thesis reports, resumes, cover letters, SOPs and study materials, and practise mock interviews with AI feedback." },
      { q: "Should I verify AI-generated content?", a: "Yes. Review generated content against your real experience and institution requirements before using it. Note: This is AI-generated updates. Please verify details from official government websites before applying." },
    ],
  },
  {
    id: "jobs",
    title: "Government and private jobs",
    icon: Landmark,
    items: [
      { q: "How do I find jobs for my state?", a: "Open Jobs, choose your state, and filter by government or private jobs. Search by a job title such as clerk or developer." },
      { q: "How do I apply for a job?", a: "Check the listing requirements, prepare the requested documents and use the employer or official application website. Smartlio does not submit applications or guarantee selection." },
      { q: "How can I avoid job scams?", a: "Verify the employer and application website. Never share an OTP or bank password, and avoid anyone promising guaranteed selection in exchange for payment." },
    ],
  },
  {
    id: "payment",
    title: "Plans, payment and refunds",
    icon: CreditCard,
    items: [
      {
        q: "Is Smartlio free to use?",
        a: "Browsing and searching jobs is free. Every AI tool also includes one free generation so you can try it. Pro unlocks full job details and higher AI usage limits.",
      },
      {
        q: "What does Pro cost?",
        a: "Pro is ₹83.25 per month, billed annually as ₹999 for one year. After activating Pro, you can buy a ₹499 top-up for extra AI generations.",
      },
      {
        q: "How do I pay, and is it secure?",
        a: "Payments are handled by Razorpay, which supports UPI, cards, net banking and wallets. Smartlio never sees or stores your card or UPI credentials, and Pro access is unlocked automatically the moment the payment is verified.",
      },
      {
        q: "When does my subscription expire and how do I renew?",
        a: "Pro runs for one year from the date of payment. Your expiry date is shown on the Subscription and Dashboard pages, and you can renew early — the remaining days are added on top of the new year.",
      },
      {
        q: "Can I get a refund?",
        a: "Refunds are governed by our Refund Policy. If a payment was deducted but Pro was not activated, contact us with the payment reference and we will resolve or refund it.",
      },
    ],
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: sections.flatMap((s) =>
      s.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    ),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://smartlio.in/" },
      { "@type": "ListItem", position: 2, name: "FAQ", item: "https://smartlio.in/faq" },
    ],
  },
];

const Faq = () => (
  <Layout>
    <Seo
      title="Smartlio FAQ: AI Tools, Jobs & Payment"
      description="Answers about Smartlio AI tools, reports, government and private job discovery, Pro pricing at ₹83.25/month and secure Razorpay payments."
      path="/faq"
      keywords="AI tools FAQ, job search India, internship reports, Smartlio pricing, Smartlio refund"
      jsonLd={jsonLd}
    />

    <section className="border-b bg-gradient-to-b from-primary/5 via-background to-background">
      <div className="container mx-auto px-4 py-10 md:py-14 max-w-3xl">
        <span className="inline-flex items-center gap-2 text-xs font-semibold rounded-md bg-primary/10 text-primary px-3 py-1">
          <HelpCircle className="h-3.5 w-3.5" /> Help centre
        </span>
        <h1 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">
          Frequently asked questions
        </h1>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          Answers about AI tools, reports, jobs, plans and payments.
        </p>
        <nav className="mt-5 flex flex-wrap gap-2">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-xs font-medium rounded-md border px-3 py-1.5 hover:bg-muted transition-colors"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </div>
    </section>

    <div className="container mx-auto px-4 py-8 md:py-12 max-w-3xl space-y-10">
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="scroll-mt-24">
          <h2 className="flex items-center gap-2 text-xl md:text-2xl font-bold tracking-tight mb-4">
            <s.icon className="h-5 w-5 text-primary" /> {s.title}
          </h2>
          <Accordion type="single" collapsible className="rounded-md border divide-y">
            {s.items.map((f, i) => (
              <AccordionItem key={i} value={`${s.id}-${i}`} className="border-0 px-4">
                <AccordionTrigger className="text-left text-sm md:text-base font-semibold py-4">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-base leading-relaxed text-muted-foreground pb-4">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      ))}

      <Card className="bg-muted/40">
        <CardContent className="p-6 text-center space-y-3">
          <h2 className="text-lg md:text-xl font-bold">Still have a question?</h2>
          <p className="text-sm text-muted-foreground">
            Write to us and we will get back to you, usually within one working day.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <Button asChild>
              <Link to="/contact-us">
                Contact us <ArrowRight className="h-4 w-4 ml-1.5" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/subscription">See Pro pricing</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  </Layout>
);

export default Faq;
