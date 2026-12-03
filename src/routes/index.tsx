import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import logo from "@/assets/auto-dumas-logo.jpeg.asset.json";
import exterior from "@/assets/oficina-exterior.jpeg.asset.json";
import interior1 from "@/assets/oficina-interior-1.jpeg.asset.json";
import interior2 from "@/assets/oficina-interior-2.jpeg.asset.json";
import equipa from "@/assets/equipa-nova.jpeg.asset.json";
import pintura from "@/assets/servicos.jpeg.asset.json";
import reboque1 from "@/assets/reboque-1.jpeg.asset.json";
import reboque2 from "@/assets/reboque-2.jpeg.asset.json";
import reboque3 from "@/assets/reboque-3.jpeg.asset.json";
import trabalho from "@/assets/trabalho-pickup.jpeg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Auto Dumas Moçambique — Oficina Mecânica, Pintura e Reboque 24h | Maputo" },
      { name: "description", content: "Oficina Auto Dumas em Maputo, Moçambique. Serviços de mecânica geral, bate-chapa, pintura profissional, diagnóstico, eletricidade auto e reboque 24h. Instalações próprias e equipa experiente. Ligue: 86 70 70 812" },
      { name: "keywords", content: "oficina mecânica maputo, auto dumas, reboque moçambique, pintura auto maputo, mecânica geral, bate-chapa maputo, diagnóstico auto, eletricidade automóvel, oficina 24 horas, serviço reboque maputo, reparação automóvel moçambique" },
      { name: "author", content: "Auto Dumas, SU, LDA" },
      { name: "robots", content: "index, follow" },
      { name: "googlebot", content: "index, follow" },
      { name: "google-site-verification", content: "google84b64b3b7db848ad" },
      { name: "language", content: "pt-PT" },
      { name: "geo.region", content: "MZ-MPM" },
      { name: "geo.placename", content: "Maputo" },
      { name: "geo.position", content: "-25.969559;32.573380" },
      { name: "ICBM", content: "-25.969559, 32.573380" },
      
      // Open Graph
      { property: "og:title", content: "Auto Dumas Moçambique — Oficina Mecânica, Pintura e Reboque 24h" },
      { property: "og:description", content: "Oficina auto em Maputo com instalações próprias: mecânica, pintura, diagnóstico, eletricidade e reboque 24h. Ligue: 86 70 70 812" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://autodumas.vercel.app" },
      { property: "og:locale", content: "pt_PT" },
      { property: "og:site_name", content: "Auto Dumas, SU, LDA" },
      { property: "og:image", content: "https://autodumas.vercel.app/oficina-exterior.jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      
      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Auto Dumas Moçambique — Oficina Mecânica, Pintura e Reboque" },
      { name: "twitter:description", content: "Oficina auto em Maputo: mecânica, pintura, diagnóstico e reboque 24h. Tel: 86 70 70 812" },
      { name: "twitter:image", content: "https://autodumas.vercel.app/oficina-exterior.jpeg" },
    ],
  }),
  component: Index,
});

const PHONE = "86 70 70 812";
const PHONE_HREF = "tel:+258867070812";
const WA = "258867070812";
const EMAIL = "autodumas1@gmail.com";
const waLink = (msg: string) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

function WaIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4.9 2.9.8 3.4.7.5-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm0-21.6A11.8 11.8 0 0 0 1.9 17.9L.2 24l6.3-1.7A11.8 11.8 0 1 0 12 .2z" />
    </svg>
  );
}

function usePublicServices() {
  const { data } = useQuery({
    queryKey: ["public-services"],
    queryFn: async () => {
      const { data, error } = await supabase.from("services").select("id,name,description,price,image_url").eq("active", true).order("sort_order");
      if (error) throw error;
      return data;
    },
  });
  return data && data.length ? data : servicos.map((s, i) => ({ id: String(i), name: s.t, description: s.d, price: null, image_url: null }));
}

function MensagemForm() {
  const [ok, setOk] = useState(false);
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const nome = String(f.get("nome"));
    const telefone = String(f.get("telefone"));
    const mensagem = String(f.get("mensagem"));
    
    const msg = `Olá Auto Dumas!\n\nNome: ${nome}\nTelefone: ${telefone}\n\nMensagem:\n${mensagem}`;
    window.open(waLink(msg), "_blank", "noopener");
    
    form.reset();
    setOk(true);
    
    // Registar no banco de dados em background
    void supabase.from("requests").insert({ 
      kind: "mensagem", 
      name: nome, 
      phone: telefone, 
      notes: mensagem 
    });
  };
  const field = "w-full rounded-sm border border-ink-foreground/20 bg-transparent px-3 py-2 text-sm";
  return (
    <form onSubmit={onSubmit} className="grid gap-2">
      <h3 className="font-display text-xl font-bold uppercase text-secondary">Enviar mensagem</h3>
      <input required name="nome" aria-label="O seu nome" placeholder="Nome" className={field} />
      <input required name="telefone" aria-label="O seu telefone" placeholder="Telefone" className={field} />
      <textarea required name="mensagem" aria-label="Mensagem" placeholder="Mensagem" rows={3} className={field} />
      <button className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-4 py-2 font-display font-bold uppercase text-primary-foreground">
        <WaIcon /> Enviar
      </button>
      {ok && <p className="text-sm opacity-80">O WhatsApp foi aberto. Envie a mensagem!</p>}
    </form>
  );
}

function Agendamento() {
  const services = usePublicServices();
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) ?? "").trim();
    const msg = `Olá Auto Dumas, gostaria de agendar um serviço.\nNome: ${g("nome")}\nTelefone: ${g("telefone")}\nViatura: ${g("viatura")}\nServiço: ${g("servico")}\nData preferida: ${g("data")}\nObservações: ${g("obs") || "-"}`;
    const w = window.open(waLink(msg), "_blank", "noopener");
    void w;
    setSent(true);
    void supabase.from("requests").insert({
      kind: g("servico") === "Reboque" ? "reboque" : "agendamento",
      name: g("nome"), phone: g("telefone"), vehicle: g("viatura"), service: g("servico"),
      preferred_date: g("data") || null, notes: g("obs") || null,
    }).then(({ error }) => { if (error) toast.error("O pedido não ficou registado. Contacte-nos pelo telefone."); });
  };
  const field = "w-full rounded-sm border border-input bg-background px-3 py-2.5 outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20";
  const today = new Date().toISOString().slice(0, 10);
  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-sm bg-card p-6 text-card-foreground shadow-xl md:grid-cols-2 md:p-8">
      <label className="grid gap-1 text-sm font-medium">Nome<input required name="nome" className={field} /></label>
      <label className="grid gap-1 text-sm font-medium">Telefone<input required name="telefone" type="tel" className={field} /></label>
      <label className="grid gap-1 text-sm font-medium">Viatura (marca e modelo)<input required name="viatura" className={field} /></label>
      <label className="grid gap-1 text-sm font-medium">Serviço
        <select required name="servico" className={field} defaultValue="">
          <option value="" disabled>Escolha um serviço</option>
          {[...services.map((x) => x.name), "Outro"].map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <label className="grid gap-1 text-sm font-medium">Data preferida<input required name="data" type="date" min={today} className={field} /></label>
      <label className="grid gap-1 text-sm font-medium md:row-span-2">Observações<textarea name="obs" rows={4} className={field} /></label>
      <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 font-display text-lg font-bold uppercase text-primary-foreground hover:bg-primary/90">
        <WaIcon /> Enviar pedido
      </button>
      {sent && <p className="text-sm text-muted-foreground md:col-span-2">O WhatsApp abriu com o seu pedido. Envie a mensagem e confirmaremos a data consigo.</p>}
    </form>
  );
}

const nav = [
  ["Oficina", "#oficina"],
  ["Equipa", "#equipa"],
  ["Serviços", "#servicos"],
  ["Reboque", "#reboque"],
  ["Trabalhos", "#trabalhos"],
  ["Agendar", "#agendar"],
  ["Contacto", "#contacto"],
];

const servicos = [
  { t: "Mecânica geral", d: "Motor, suspensão, travões e manutenção periódica." },
  { t: "Bate-chapa e pintura", d: "Cabine de pintura própria e reparação de carroçaria." },
  { t: "Diagnóstico", d: "Leitura de avarias e verificação completa da viatura." },
  { t: "Eletricidade auto", d: "Sistemas elétricos, iluminação e baterias." },
];

function Img({ a, alt, className = "" }: { a: { url: string }; alt: string; className?: string }) {
  return <img src={a.url} alt={alt} loading="lazy" className={`h-full w-full object-cover ${className}`} />;
}

function Title({ k, t }: { k: string; t: string }) {
  return (
    <div className="mb-10">
      <p className="font-display text-sm font-bold uppercase tracking-[0.25em] text-primary">{k}</p>
      <h2 className="mt-2 font-display text-4xl font-extrabold uppercase md:text-5xl">{t}</h2>
      <div className="mt-4 h-1 w-16 bg-secondary" />
    </div>
  );
}

function Index() {
  const services = usePublicServices();
  const [open, setOpen] = useState(false);
  
  // JSON-LD Structured Data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    "name": "Auto Dumas, SU, LDA",
    "image": "https://autodumas.vercel.app/oficina-exterior.jpeg",
    "description": "Oficina auto em Maputo com instalações próprias: mecânica geral, bate-chapa, pintura, diagnóstico, eletricidade e reboque 24h.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Maputo",
      "addressCountry": "MZ"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -25.969559,
      "longitude": 32.573380
    },
    "telephone": "+258867070812",
    "email": "autodumas1@gmail.com",
    "url": "https://autodumas.vercel.app",
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "17:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "08:00",
        "closes": "13:00"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Serviços Auto Dumas",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Mecânica Geral",
            "description": "Motor, suspensão, travões e manutenção periódica"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Bate-chapa e Pintura",
            "description": "Cabine de pintura própria e reparação de carroçaria"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Diagnóstico Auto",
            "description": "Leitura de avarias e verificação completa da viatura"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Eletricidade Auto",
            "description": "Sistemas elétricos, iluminação e baterias"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Serviço de Reboque 24h",
            "description": "Reboque e assistência em estrada 24 horas"
          }
        }
      ]
    },
    "sameAs": [
      "https://wa.me/258867070812"
    ]
  };
  
  return (
    <div className="font-sans">
      {/* JSON-LD Structured Data */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <header className="sticky top-0 z-30 bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
          <a href="#topo"><img src={logo.url} alt="Auto Dumas, SU, LDA" className="h-12 w-auto md:h-14" /></a>
          <nav className="hidden gap-6 font-display text-sm font-semibold uppercase tracking-wider lg:flex">
            {nav.map(([l, h]) => <a key={h} href={h} className="hover:text-secondary">{l}</a>)}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <a href="#agendar" className="hidden rounded-sm bg-primary px-4 py-2 font-display font-bold uppercase text-primary-foreground sm:inline-block">Agendar</a>
            <a href={PHONE_HREF} className="rounded-sm border border-ink-foreground/30 px-4 py-2 font-display font-bold uppercase">Ligar</a>
            <button type="button" aria-label="Menu" onClick={() => setOpen(!open)} className="rounded-sm border border-ink-foreground/30 px-3 py-2 lg:hidden">☰</button>
          </div>
        </div>
        {open && (
          <nav className="grid border-t border-ink-foreground/10 px-4 py-2 font-display uppercase lg:hidden">
            {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="py-2">{l}</a>)}
          </nav>
        )}
      </header>

      <section id="topo" className="relative bg-ink text-ink-foreground">
        <div className="absolute inset-0"><img src={exterior.url} alt="Fachada da oficina Auto Dumas" className="h-full w-full object-cover opacity-40" /></div>
        <div className="relative mx-auto max-w-6xl px-4 py-28 md:py-40">
          <p className="font-display font-bold uppercase tracking-[0.3em] text-secondary">Auto Dumas, SU, LDA</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-extrabold uppercase leading-none md:text-7xl">A sua viatura em boas mãos</h1>
          <p className="mt-6 max-w-xl text-lg opacity-90">Instalações próprias, equipa dedicada e serviço de reboque. Uma relação transparente e um apoio digno a cada cliente.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#servicos" className="hidden rounded-sm bg-primary sm:inline-block px-6 py-3 font-display font-bold uppercase text-primary-foreground">Os nossos serviços</a>
            <a href="#agendar" className="rounded-sm bg-secondary px-6 py-3 font-display font-bold uppercase text-secondary-foreground">Agendar serviço</a>
            <a href={waLink("Olá Auto Dumas, preciso de ajuda.")} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-sm border border-ink-foreground/40 px-6 py-3 font-display font-bold uppercase"><WaIcon /> WhatsApp</a>
          </div>
        </div>
      </section>

      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-6 text-center md:grid-cols-4">
          {[["Instalações", "próprias"], ["Equipa", "dedicada"], ["Reboque", "viaturas próprias"], ["Orçamento", "transparente"]].map(([a, b]) => (
            <div key={a}><p className="font-display text-2xl font-extrabold uppercase">{a}</p><p className="text-sm opacity-90">{b}</p></div>
          ))}
        </div>
      </div>

      <section id="oficina" className="mx-auto max-w-6xl px-4 py-20">
        <Title k="Instalações" t="A Nossa Oficina" />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden rounded-sm md:row-span-2 md:aspect-auto"><Img a={exterior} alt="Exterior do edifício da Auto Dumas" /></div>
          <div className="aspect-[1110/429] overflow-hidden rounded-sm"><Img a={interior1} alt="Área coberta de trabalho da oficina" /></div>
          <div className="aspect-[1110/429] overflow-hidden rounded-sm"><Img a={interior2} alt="Pátio e área de oficina com viaturas" /></div>
        </div>
        <p className="mt-6 max-w-2xl text-muted-foreground">Com instalações próprias, estamos sempre atualizados com o que há de melhor e mais moderno no mercado automóvel, para responder às necessidades e exigências dos nossos clientes.</p>
      </section>

      <section id="equipa" className="bg-muted py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-[1fr_1.4fr]">
          <div>
            <Title k="Pessoas" t="A Nossa Equipa" />
            <p className="text-muted-foreground">Uma equipa unida e experiente, que trata cada viatura com cuidado e cada cliente com respeito.</p>
          </div>
          <div className="aspect-[16/9] overflow-hidden rounded-sm"><Img a={equipa} alt="Equipa da Auto Dumas reunida na oficina" /></div>
        </div>
      </section>

      <section id="servicos" className="mx-auto max-w-6xl px-4 py-20">
        <Title k="O que fazemos" t="Serviços" />
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <figure>
            <div className="aspect-[1130/900] overflow-hidden rounded-sm"><Img a={pintura} alt="Cabine de pintura e viatura em reparação mecânica" /></div>
            <figcaption className="mt-2 text-sm text-muted-foreground">Cabine de pintura e reparação mecânica na oficina.</figcaption>
          </figure>
          <div className="grid gap-4">
            {services.map((s, i) => (
              <div key={s.id} className="border-l-4 border-primary bg-card p-5 shadow-sm">
                <p className="font-display text-sm font-bold text-primary">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-display text-2xl font-bold uppercase">{s.name}</h3>
                <p className="text-muted-foreground">{s.description}</p>
                {s.price != null && <p className="mt-1 font-semibold">Desde {Number(s.price).toLocaleString("pt-PT")} MT</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reboque" className="bg-ink py-20 text-ink-foreground">
        <div className="mx-auto max-w-6xl px-4">
          <Title k="Assistência" t="Serviço de Reboque" />
          <p className="-mt-4 mb-8 max-w-2xl opacity-80">Viaturas próprias de assistência e transporte, para levar o seu carro em segurança até à nossa oficina.</p>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="aspect-[16/9] overflow-hidden rounded-sm md:col-span-2"><Img a={reboque1} alt="Camião de reboque da Auto Dumas a transportar uma viatura" /></div>
            <div className="aspect-[620/440] overflow-hidden rounded-sm"><Img a={reboque3} alt="Reboque de pickup acidentada" /></div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PHONE_HREF} className="inline-block rounded-sm bg-secondary px-6 py-3 font-display text-xl font-bold uppercase text-secondary-foreground">Ligar: {PHONE}</a>
            <a href={waLink("Olá Auto Dumas, preciso de um reboque. Localização: ")} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 font-display text-xl font-bold uppercase text-primary-foreground"><WaIcon /> Pedir por WhatsApp</a>
          </div>
        </div>
      </section>

      <section id="trabalhos" className="mx-auto max-w-6xl px-4 py-20">
        <Title k="Galeria" t="Trabalhos Realizados" />
        <div className="grid gap-4 md:grid-cols-2">
          <figure>
            <div className="aspect-[659/426] overflow-hidden rounded-sm"><Img a={reboque2} alt="Pickup com danos de colisão à chegada" /></div>
            <figcaption className="mt-2 text-sm text-muted-foreground">Pickup acidentada à chegada à oficina.</figcaption>
          </figure>
          <figure>
            <div className="aspect-[659/426] overflow-hidden rounded-sm"><Img a={trabalho} alt="Pickup em reparação de carroçaria e pintura" /></div>
            <figcaption className="mt-2 text-sm text-muted-foreground">Em reparação: carroçaria preparada para pintura.</figcaption>
          </figure>
        </div>
      </section>

      <section id="agendar" className="bg-muted py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[1fr_1.6fr]">
          <div>
            <Title k="Marcação" t="Agendar Serviço" />
            <p className="text-muted-foreground">Preencha o pedido e envie-o pelo WhatsApp. A nossa equipa responde para confirmar a data e a hora.</p>
            <ol className="mt-6 grid gap-3 text-sm">
              {["Preencha os dados da viatura", "Envie o pedido pelo WhatsApp", "Receba a confirmação da marcação"].map((t, i) => (
                <li key={t} className="flex items-center gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary font-display font-bold text-primary-foreground">{i + 1}</span>{t}</li>
              ))}
            </ol>
          </div>
          <Agendamento />
        </div>
      </section>

      <footer id="contacto" className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-4">
          <img src={logo.url} alt="Auto Dumas, SU, LDA" className="h-24 w-auto" />
          <div>
            <h3 className="font-display text-xl font-bold uppercase text-secondary">Contacto</h3>
            <a href={PHONE_HREF} className="mt-2 block text-lg">Tel: {PHONE}</a>
            <a href={waLink("Olá Auto Dumas!")} target="_blank" rel="noopener" className="mt-1 flex items-center gap-2 text-lg"><WaIcon /> WhatsApp</a>
            {EMAIL && <a href={`mailto:${EMAIL}`} className="mt-1 block text-lg">{EMAIL}</a>}
          </div>
          <MensagemForm />
          <nav className="grid grid-cols-2 gap-2 font-display uppercase">
            {nav.map(([l, h]) => <a key={h} href={h} className="hover:text-secondary">{l}</a>)}
          </nav>
        </div>
        <a href={waLink("Olá Auto Dumas!")} target="_blank" rel="noopener" aria-label="Falar no WhatsApp" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-primary-foreground shadow-xl"><WaIcon className="h-7 w-7" /></a>
        <div className="border-t border-ink-foreground/10">
          <p className="py-4 text-center text-sm opacity-60">© {new Date().getFullYear()} Auto Dumas, SU, LDA</p>
          <p className="pb-4 text-center text-sm opacity-60">
            Construído por{" "}
            <a 
              href="https://www.instagram.com/menova.mz?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-secondary hover:text-secondary/80 font-semibold"
            >
              menova.mz
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
