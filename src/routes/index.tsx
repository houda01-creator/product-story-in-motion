import { useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Lock, Plus, ShieldCheck, Star, Truck } from "lucide-react";

import { createContactEmail } from "@/lib/contact";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/orto/Logo";
import { LoopingVideo } from "@/components/orto/LoopingVideo";
import maisonImage from "@/assets/orto/maison.jpg.asset.json";
import studioImage from "@/assets/orto/studio.jpg.asset.json";
import bureauLumineuxImage from "@/assets/orto/bureau-lumineux.jpg.asset.json";
import bureauDoubleEcranImage from "@/assets/orto/bureau-double-ecran.jpg.asset.json";
import openSpaceImage from "@/assets/orto/open-space.jpg.asset.json";
import chaiseBoisImage from "@/assets/orto/chaise-bois.jpg.asset.json";
import produitVideo from "@/assets/orto/produit.mp4.asset.json";
import produitPoster from "@/assets/orto/produit-poster.jpg.asset.json";
import postureVideo from "@/assets/orto/posture.mp4.asset.json";
import posturePoster from "@/assets/orto/posture-poster.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ORTO — Reste droit. Sans y penser." },
      {
        name: "description",
        content:
          "Découvrez ORTO, le coussin de posture biomécanique qui vous remet droit sans batterie, sans câble et sans application.",
      },
      { property: "og:title", content: "ORTO — Reste droit. Sans y penser." },
      {
        property: "og:description",
        content:
          "Un coussin de posture simple et discret, conçu pour vous aider à rester droit au bureau.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  {
    title: "Vous vous asseyez droit.",
    text: "Votre poids repose sur la poche arrière, sous les ischions. L’air ne bouge pas. Rien ne se passe, et c’est exactement le but.",
  },
  {
    title: "Le bassin glisse vers l’avant.",
    text: "La fatigue s’installe, vous vous affalez sans le remarquer. Le poids passe sur la poche avant, sous les cuisses, et chasse l’air vers la valve.",
  },
  {
    title: "Un souffle discret vous redresse.",
    text: "Un léger « pfff-tic », que vous seul entendez. Vous vous redressez par réflexe, et le circuit se réarme tout seul pour le reste de la journée.",
  },
];

const components = [
  {
    title: "Une mousse à mémoire de forme",
    text: "Profilée pour caler le bassin et soulager les points de pression, sans vous imposer une position.",
  },
  {
    title: "Deux poches d’air en H",
    text: "L’une à l’arrière, sous les ischions. L’autre à l’avant, sous les cuisses. Elles se parlent par un conduit souple.",
  },
  {
    title: "Une valve avec sifflet miniature",
    text: "Elle reçoit l’air chassé par la poche avant. Un atténuateur de son intégré garde le souffle feutré, pour vous seul.",
  },
  {
    title: "Une housse respirante et déhoussable",
    text: "En textile, elle se retire et se lave. Le reste du coussin ne demande aucun entretien particulier.",
  },
];

const locations = [
  {
    image: maisonImage.url,
    alt: "Coussin ORTO posé sur une chaise de bureau dans une chambre",
    title: "À la maison",
    text: "Le télétravail, c’est souvent une chaise qui n’était pas faite pour huit heures. ORTO s’y pose sans rien changer.",
  },
  {
    image: openSpaceImage.url,
    alt: "Coussin ORTO posé sur une chaise dans un open space",
    title: "En open space",
    text: "Un rappel que vous seul percevez, sans notification ni vibration qui dérange les voisins.",
  },
  {
    image: chaiseBoisImage.url,
    alt: "Coussin ORTO posé sur une chaise de salle à manger en bois",
    title: "Sur tout type de chaise",
    text: "Pas de montage, pas d’outil. Vous le posez à plat sur l’assise et vous vous asseyez.",
  },
  {
    image: studioImage.url,
    alt: "Coussin ORTO sur une chaise de studio devant une table de travail",
    title: "Dans votre studio",
    text: "Son format compact trouve naturellement sa place sur votre chaise de travail, même dans les petits espaces.",
  },
  {
    image: bureauLumineuxImage.url,
    alt: "Coussin ORTO sur une chaise claire près d’une fenêtre",
    title: "Près de la fenêtre",
    text: "Une assise discrète qui s’intègre à votre intérieur sans transformer votre bureau en équipement technique.",
  },
  {
    image: bureauDoubleEcranImage.url,
    alt: "Coussin ORTO sur un fauteuil devant deux écrans",
    title: "Pour les longues journées",
    text: "Devant un ou deux écrans, le coussin reste en place et vous accompagne sans réglage ni connexion.",
  },
];

const reviews = [
  {
    category: "Télétravail",
    quote:
      "Au bout de trois jours, je me surprenais à me redresser avant même la fin du petit souffle. Aucun gadget à charger, c’est ce qui fait que je l’utilise encore après deux mois.",
    initials: "CD",
    name: "Camille Delmas",
    role: "Architecte d’intérieur · Lyon",
  },
  {
    category: "Open space",
    quote:
      "En plateau, je craignais que le bruit gêne mes voisins. En réalité, personne n’entend rien à 50 cm, mais moi je capte tout de suite quand mon bassin glisse vers l’avant.",
    initials: "TR",
    name: "Thomas Rivière",
    role: "Développeur full-stack · Nantes",
  },
  {
    category: "Studio",
    quote:
      "J’avais abandonné deux capteurs connectés à cause des notifications incessantes. ORTO est silencieux quand tout va bien, et juste là quand je m’affale à 16 h.",
    initials: "SM",
    name: "Sophie Mercier",
    role: "Directrice artistique · Paris",
  },
  {
    category: "Cabinet",
    quote:
      "L’idée des deux poches en H est brillante : elle ne bloque pas le dos dans une posture figée, elle alerte uniquement sur le glissement du bassin. Très juste mécaniquement.",
    initials: "JB",
    name: "Julien Barthélémy",
    role: "Kinésithérapeute · Bordeaux",
  },
  {
    category: "Bureau",
    quote:
      "Posé sur une simple chaise de salle à manger les jours de télétravail. La mousse reste ferme et confortable même après sept heures de réunions.",
    initials: "CL",
    name: "Claire Lefèvre",
    role: "Cheffe de projet · Toulouse",
  },
];

const questions = [
  {
    question: "Comment ça marche, concrètement ?",
    answer:
      "ORTO renferme deux poches d’air reliées en H sous la mousse à mémoire de forme. Tant que votre bassin reste calé au fond du siège, l’air ne circule pas. Dès que vous glissez vers l’avant, la poche avant se comprime et envoie l’air vers la valve feutrée qui émet un léger « pfff-tic ».",
  },
  {
    question: "Mes collègues vont-ils l’entendre ?",
    answer:
      "Non. L’atténuateur intégré maintient le signal sous 38 dB — l’équivalent d’un souffle feutré. Vous êtes la seule personne à l’entendre et à le ressentir sous l’assise.",
  },
  {
    question: "Faut-il une pile, un câble ou une application ?",
    answer:
      "Jamais. ORTO est 100 % biomécanique : aucun capteur électronique, aucune batterie à recharger et aucune notification sur votre téléphone.",
  },
  {
    question: "Sur quelle chaise puis-je le poser ?",
    answer:
      "Sur n’importe quelle chaise de bureau, fauteuil ergonomique ou chaise de salle à manger en télétravail. Sa base antidérapante le maintient bien en place.",
  },
  {
    question: "Comment l’entretenir ?",
    answer:
      "La housse extérieure se dézippe en quelques secondes et passe en machine à 30 °C. Le cœur pneumatique est étanche et ne demande aucun entretien.",
  },
  {
    question: "ORTO soigne-t-il le mal de dos ?",
    answer:
      "ORTO n’est pas un dispositif médical : c’est un rappel postural passif qui vous aide à éviter l’affaissement prolongé en vous invitant à vous redresser naturellement.",
  },
];

const navigation = [
  { href: "#comment-ca-marche", label: "Comment ça marche" },
  { href: "#sous-la-housse", label: "Sous la housse" },
  { href: "#ou-il-sinstalle", label: "Où il s’installe" },
  { href: "#avis", label: "Avis" },
  { href: "#questions", label: "Questions" },
];

const reassurance = [
  { icon: Truck, label: "Livraison offerte" },
  { icon: ShieldCheck, label: "Garantie 5 ans" },
  { icon: Lock, label: "Paiement sécurisé" },
];

function Index() {
  const reviewsRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const scrollReviews = (direction: number) => {
    reviewsRef.current?.scrollBy({ left: direction * 374, behavior: "smooth" });
  };

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    window.location.href = createContactEmail(name, email, message);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
        <nav
          className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6"
          aria-label="Navigation principale"
        >
          <a href="#top" aria-label="Accueil ORTO">
            <Logo />
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-foreground">
                {item.label}
              </a>
            ))}
          </div>
          <a href="#contact" className="button-primary button-nav">
            Parlons d’ORTO
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="relative isolate flex min-h-[760px] items-center overflow-hidden border-b border-border bg-background lg:min-h-[860px]">
          <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
            <LoopingVideo
              src={produitVideo.url}
              poster={produitPoster.url}
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="relative z-20 mx-auto w-full max-w-6xl px-6 py-20 lg:py-28">
            <div className="relative flex max-w-xl flex-col gap-6 rounded-2xl bg-background/85 p-6 backdrop-blur-sm sm:p-8 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
              <div
                className="text-veil pointer-events-none absolute -inset-y-20 -left-[60vw] -right-80 -z-10 hidden lg:block"
                aria-hidden="true"
              />
              <h1 className="font-display text-4xl font-bold leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">
                Reste droit.
                <br />
                Sans y penser.
              </h1>
              <p className="text-pretty text-base font-medium leading-relaxed text-foreground sm:text-lg">
                Un coussin que vous posez sur votre chaise de bureau actuelle. Quand votre bassin glisse vers
                l’avant, un souffle discret vous remet droit. Rien à charger, rien à configurer.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a href="#comment-ca-marche" className="button-primary">
                  Découvrir ORTO
                </a>
                <a href="#contact" className="button-secondary">
                  Contacter l’équipe
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-semibold text-foreground">
                {["Sans batterie", "Sans câble", "Sans application"].map((benefit) => (
                  <span key={benefit} className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    {benefit}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          aria-label="Réassurance"
          className="marquee-viewport overflow-hidden border-b border-border bg-primary text-primary-foreground"
        >
          <div className="marquee-track flex w-max items-center py-5">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
                className="flex items-center gap-8 pr-8"
              >
                {reassurance.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 border-r border-primary-foreground/25 pr-8"
                  >
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary-foreground/30"
                      aria-hidden="true"
                    >
                      <Icon size={20} strokeWidth={1.75} />
                    </span>
                    <span className="whitespace-nowrap text-sm font-semibold">{label}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
          <div className="flex flex-col gap-5">
            <span className="section-label">Le problème</span>
            <h2 className="section-title text-balance">À 9 h, vous êtes droit. À 15 h, plus vraiment.</h2>
            <p className="text-pretty text-base leading-relaxed text-muted-foreground">
              Personne ne choisit de se tasser sur sa chaise. Ça arrive quand la concentration prend le dessus :
              le bassin glisse vers l’avant, le dos s’arrondit, et on ne s’en rend compte qu’à la première gêne.
            </p>
            <p className="text-pretty text-base leading-relaxed text-muted-foreground">
              Les capteurs de posture connectés promettent de régler ça. Mais ils demandent une recharge, une
              application, des réglages, et vous envoient des notifications en pleine concentration. Beaucoup
              finissent au fond d’un tiroir.
            </p>
          </div>
        </section>

        <section id="comment-ca-marche" className="section-shell">
          <div className="mb-10 flex flex-col gap-3">
            <span className="section-label">Comment ça marche ?</span>
            <h2 className="section-title">Un simple transfert de poids.</h2>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <article
                key={step.title}
                className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-8"
              >
                <span className="text-3xl font-extrabold leading-none text-primary">{index + 1}</span>
                <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="sous-la-housse"
          className="relative isolate flex min-h-[840px] items-center overflow-hidden border-y border-border bg-background"
        >
          <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
            <LoopingVideo
              src={postureVideo.url}
              poster={posturePoster.url}
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="section-shell relative z-20 w-full">
            <div className="relative flex max-w-xl flex-col gap-6 rounded-2xl bg-background/85 p-6 backdrop-blur-sm sm:p-8 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
              <div
                className="text-veil [mask-image:none] [-webkit-mask-image:none] pointer-events-none absolute -inset-y-20 -left-[60vw] -right-80 -z-10 hidden lg:block"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-2">
                <span className="section-label">Sous la housse</span>
                <h2 className="section-title">Une technologie simple et ingénieuse.</h2>
              </div>
              <ol className="flex flex-col gap-5">
                {components.map((component, index) => (
                  <li key={component.title} className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sage text-xs font-bold text-foreground">
                      {index + 1}
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-sm font-bold text-foreground">{component.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{component.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="ou-il-sinstalle" className="section-shell">
          <div className="mb-10 flex flex-col gap-3">
            <span className="section-label">Où il s’installe</span>
            <h2 className="section-title">Sur la chaise que vous avez déjà.</h2>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {locations.map((location) => (
              <article
                key={location.title}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="aspect-[4/3] overflow-hidden bg-card-soft">
                  <img
                    src={location.image}
                    alt={location.alt}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-col gap-2 p-6">
                  <h3 className="text-base font-bold text-foreground">{location.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{location.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-sage px-6 py-16 text-center lg:py-20">
          <p className="mx-auto max-w-3xl text-balance font-display text-2xl font-bold leading-snug text-foreground sm:text-3xl lg:text-4xl">
            « Le seul collègue qui a le droit de te remettre droit. »
          </p>
        </section>

        <section id="avis" className="section-shell">
          <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-3">
              <span className="section-label">Avis des testeurs</span>
              <h2 className="section-title">Ils l’ont adopté au quotidien.</h2>
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                aria-label="Avis précédents"
                onClick={() => scrollReviews(-1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft transition-colors hover:border-foreground"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Avis suivants"
                onClick={() => scrollReviews(1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft transition-colors hover:border-foreground"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div
            ref={reviewsRef}
            className="reviews-track flex snap-x snap-mandatory scroll-smooth gap-6 overflow-x-auto pb-4"
          >
            {reviews.map((review) => (
              <article
                key={review.name}
                className="flex w-[300px] shrink-0 snap-start flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-7 sm:w-[350px]"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-orange-bright" aria-label="5 étoiles sur 5">
                      {Array.from({ length: 5 }, (_, index) => (
                        <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      {review.category}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground">« {review.quote} »</p>
                </div>
                <div className="flex items-center gap-3 border-t border-border/70 pt-2">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage text-xs font-bold text-foreground">
                    {review.initials}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-foreground">{review.name}</span>
                    <span className="text-xs text-muted-foreground">{review.role}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="questions" className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
          <div className="mb-10 flex flex-col gap-3">
            <span className="section-label">Questions fréquentes</span>
            <h2 className="section-title">Tout ce qu’il faut savoir sur ORTO.</h2>
          </div>
          <div className="divide-y divide-border border-b border-border">
            {questions.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-foreground sm:text-base">
                  <span>{item.question}</span>
                  <Plus className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="border-t border-border bg-card-soft">
          <div className="section-shell grid gap-10 lg:grid-cols-2 lg:gap-20">
            <div className="flex flex-col gap-4">
              <h2 className="section-title">Parlons d’ORTO</h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                ORTO vient de se lancer. Une question sur le coussin, une envie de collaborer
                ou un retour à partager ? Échangeons.
              </p>
            </div>
            <form className="flex flex-col gap-5" onSubmit={submitContact} onChange={() => setSubmitted(false)}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-name" className="text-sm font-semibold">Votre nom</label>
                  <input id="contact-name" name="name" autoComplete="name" required maxLength={100}
                    value={name} onChange={(event) => setName(event.target.value)}
                    className="rounded-lg border border-input bg-card px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-email" className="text-sm font-semibold">Votre e-mail</label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" required
                    value={email} onChange={(event) => setEmail(event.target.value)}
                    className="rounded-lg border border-input bg-card px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-message" className="text-sm font-semibold">Votre message</label>
                <textarea id="contact-message" name="message" required rows={5} maxLength={3000}
                  value={message} onChange={(event) => setMessage(event.target.value)}
                  className="min-h-36 resize-y rounded-lg border border-input bg-card px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </div>
              <Button type="submit" className="h-12 self-start rounded-full px-7">
                Rédiger mon e-mail <ArrowRight aria-hidden="true" />
              </Button>
              <p role="status" className="min-h-10 text-sm text-muted-foreground">
                {submitted ? "Votre application de messagerie s’ouvre avec votre message. Rien n’a encore été envoyé." : ""}
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card-soft px-6 py-14 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col gap-4 lg:col-span-5">
              <a href="#top" className="w-fit" aria-label="Accueil ORTO">
                <Logo />
              </a>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                Le coussin de posture purement biomécanique. Conçu pour vous remettre droit sans batterie, sans
                câble et sans application.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-2">
              <span className="section-label">Navigation</span>
              <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="transition-colors hover:text-foreground">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-3">
              <span className="section-label">Engagements</span>
              <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
                <li>100 % mécanique, zéro batterie</li>
                <li>Signal feutré sous 38 dB</li>
                <li>Housse respirante lavable à 30 °C</li>
                <li>Conçu et assemblé en France</li>
              </ul>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-2">
              <span className="section-label">Contact</span>
              <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
                <li>
                  <a href="mailto:bonjour@orto-posture.fr" className="transition-colors hover:text-foreground">
                    bonjour@orto-posture.fr
                  </a>
                </li>
                <li>
                  <a href="#contact" className="font-semibold text-foreground transition-colors hover:text-primary">
                    Nous contacter →
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
            <span>© 2026 ORTO · Reste droit. Sans y penser.</span>
            <div className="flex items-center gap-6">
              <a href="#questions" className="transition-colors hover:text-foreground">
                Mentions légales
              </a>
              <a href="#questions" className="transition-colors hover:text-foreground">
                Confidentialité
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
