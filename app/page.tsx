import Image from "next/image";
import { Arrow, CtaBand, CtaButton, Price } from "@/components/Cta";
import Faq from "@/components/Faq";
import Motion from "@/components/Motion";
import Programme from "@/components/Programme";
import { PARTS, CHARIOW_URL, CHECKOUT_URL, SWINMO_COUNTRIES_URL, SWINMO_URL } from "@/lib/data";

const PREVIEWS = [
  { src: "/book/page-9.jpg", cap: "Ouverture de la partie 1" },
  { src: "/book/page-10.jpg", cap: "Début du chapitre 1" },
  { src: "/book/page-40.jpg", cap: "Synthèse, mise en pratique et vidéo" },
];

const THEMES = ["Budget", "Épargne", "Dettes", "Investissement", "Revenus", "Patrimoine", "Stratégies", "Passage à l'action"];

const METHOD: [string, string][] = [
  ["Un concept expliqué simplement", "Chaque terme technique est défini dès sa première apparition. Rien n'est supposé connu."],
  ["Un exemple chiffré en FCFA", "Un cas pratique avec ses hypothèses et son interprétation, souvent en comparant deux situations."],
  ["Les erreurs à éviter", "Les pièges les plus fréquents, pourquoi ils coûtent cher et comment les contourner."],
  ["Cinq idées à retenir", "Une synthèse courte et mémorisable pour garder l'essentiel."],
  ["Une mise en pratique", "Un exercice à faire dans la semaine pour transformer la lecture en habitude."],
  ["Des sources et des hypothèses", "Les sources sont indiquées, les rendements sont des hypothèses et jamais des promesses."],
];

const PAINS: [string, string][] = [
  ["Un revenu qui s'évapore", "Le salaire arrive, et à la fin du mois, tu ne sais pas où il est passé. Sans repère, impossible d'épargner régulièrement."],
  ["Des décisions à l'aveugle", "Crédit, tontine, placement, crypto : sans les bases, on suit la mode ou les promesses garanties, et on le paie cher."],
  ["Un patrimoine jamais construit", "Beaucoup travaillent toute leur vie sans que leur argent travaille à son tour. Le temps, lui, ne se rattrape pas."],
];

const d = (s: number) => ({ ["--d" as string]: `${s}s` }) as React.CSSProperties;

function Words({ text }: { text: string }) {
  return (
    <p className="statement" data-words>
      {text.split(" ").map((w, i) => <span key={i}>{w} </span>)}
    </p>
  );
}

function Head({ n, label, children }: { n: string; label: string; children: React.ReactNode }) {
  return (
    <header className="sec-head" data-reveal>
      <p className="tag"><b>{n}</b>{label}</p>
      <h2>{children}</h2>
    </header>
  );
}

export default function Home() {
  return (
    <>
      <Motion />
      <div className="progress" data-progress aria-hidden />

      <header className="top" data-head>
        <div className="top-in">
          <a href="#" className="brand"><span className="dot" />Finance Renard</a>
          <nav className="nav" aria-label="Sections">
            <a href="#programme">Programme</a>
            <a href="#apercu">Aperçu</a>
            <a href="#videos">Vidéos</a>
            <a href="#faq">Questions</a>
          </nav>
          <CtaButton label="Obtenir le livre" small />
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero dark" data-hero>
          <div className="hero-glow" aria-hidden />
          <div className="wrap hero-in">
            <div className="hero-copy">
              <p className="kicker rise" style={d(0.1)}><span className="dot" />Le livre de Finance Renard</p>
              <h1>
                <span className="ln"><span style={d(0.15)}>Comment</span></span>
                <span className="ln"><span style={d(0.27)}>bien gérer</span></span>
                <span className="ln"><span style={d(0.39)}><em>son argent</em></span></span>
              </h1>
              <p className="lead rise" style={d(0.75)}>
                Un parcours complet, du premier budget aux stratégies des grandes fortunes. Écrit pour ceux qui
                partent de zéro, avec des exemples en FCFA et sans calculs compliqués.
              </p>
              <div className="cta-row rise" style={d(0.9)}>
                <CtaButton label="Commencer le livre" />
                <a href="#programme" className="link-under">Voir le programme</a>
              </div>
              <div className="hero-meta rise" style={d(1.05)}>
                <Price />
                <span>PDF · format A4 · lisible sur téléphone · imprimable</span>
              </div>
            </div>

            <div className="hero-visual rise" style={d(0.5)}>
              <div className="book-stage" data-tilt>
                <div className="book">
                  <span className="book-spine" aria-hidden><i>Comment Bien Gérer son Argent</i></span>
                  <span className="book-back" aria-hidden />
                  <Image
                    src="/book/cover.jpg" alt="Couverture du livre Comment Bien Gérer son Argent"
                    width={620} height={877} priority sizes="(max-width: 900px) 62vw, 400px"
                  />
                </div>
                <span className="book-shadow" aria-hidden />
              </div>
              <p className="seal" aria-hidden><b>8</b><span>vidéos<br />offertes</span></p>
            </div>
          </div>

          <div className="wrap">
            <dl className="stats">
              {[[66, "chapitres"], [8, "parties progressives"], [8, "vidéos du Renard"], [148, "pages"]].map(([v, l], i) => (
                <div key={l} data-reveal style={d(i * 0.08)}>
                  <dt>{l}</dt>
                  <dd data-count={v}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="marquee" aria-hidden>
            <div className="marquee-track">
              {[0, 1].map((k) => (
                <span key={k}>
                  {THEMES.map((t) => <i key={t}>{t}<b>✦</b></i>)}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* CONSTAT */}
        <section className="sec light">
          <div className="wrap">
            <Head n="01" label="Le constat">Personne ne t'a appris à <em>gérer ton argent</em></Head>
            <Words text="À l'école, on apprend beaucoup de choses. Rarement comment fonctionne un budget, ce que coûte vraiment un crédit ou pourquoi l'inflation ronge une épargne qui dort." />
            <div className="pains">
              {PAINS.map(([t, p], i) => (
                <article key={t} className="pain" data-reveal style={d(i * 0.1)}>
                  <span className="pain-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{t}</h3>
                  <p>{p}</p>
                </article>
              ))}
            </div>
            <CtaBand
              variant="dark"
              line={<>Ce que l'école n'a pas fait, <em>66 chapitres</em> le font, dans l'ordre.</>}
              label="Je reprends la main"
            />
          </div>
        </section>

        {/* METHODE */}
        <section className="sec light sec-line">
          <div className="wrap method">
            <div className="method-side">
              <Head n="02" label="La méthode">Comprendre, analyser, illustrer, <em>appliquer</em></Head>
              <p className="sub" data-reveal>
                Chaque chapitre suit la même logique et se termine par une action concrète, pour que la lecture
                change tes décisions.
              </p>
              <a href="#apercu" className="link-under" data-reveal>Voir une page de l'intérieur</a>
            </div>
            <ol className="steps">
              {METHOD.map(([t, p], i) => (
                <li key={t} data-reveal>
                  <span className="step-n">{String(i + 1).padStart(2, "0")}</span>
                  <div><h3>{t}</h3><p>{p}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* PROGRAMME */}
        <section className="sec dark" id="programme">
          <div className="wrap">
            <Head n="03" label="Le programme">Huit parties, <em>une progression</em></Head>
            <p className="sub" data-reveal>Tu pars des bases et tu montes en puissance, sans jamais sauter d'étape.</p>
            <Programme />
            <CtaBand
              line={<>Les huit parties, réunies dans <em>un seul livre</em>.</>}
              label="Je veux les 66 chapitres"
            />
          </div>
        </section>

        {/* APERCU */}
        <section className="sec dark sec-deep" id="apercu">
          <div className="wrap">
            <Head n="04" label="Aperçu">Jette un œil <em>à l'intérieur</em></Head>
            <p className="sub" data-reveal>Une mise en page aérée, pensée pour être lue sur écran comme sur papier.</p>
          </div>
          <div className="previews">
            {PREVIEWS.map((p, i) => (
              <figure key={p.src} data-reveal style={d(i * 0.12)}>
                <div className="sheet">
                  <Image src={p.src} alt={p.cap} width={827} height={1170} sizes="(max-width: 900px) 72vw, 360px" />
                </div>
                <figcaption><b>{String(i + 1).padStart(2, "0")}</b>{p.cap}</figcaption>
              </figure>
            ))}
          </div>
          <div className="wrap center" data-reveal>
            <CtaButton label="Lire la suite dans le livre" />
          </div>
        </section>

        {/* VIDEOS */}
        <section className="sec light" id="videos">
          <div className="wrap split">
            <div className="split-side">
              <Head n="05" label="Livre + vidéos">Chaque partie se termine par <em>une vidéo du Renard</em></Head>
              <p className="sub" data-reveal>
                Huit vidéos racontent les idées du livre à travers des histoires. Dans le livre, un lien et un QR code
                t'y emmènent en un geste, y compris si tu lis la version imprimée.
              </p>
              <div data-reveal>
                <CtaButton label="Regarder la première vidéo" variant="ghost" href={PARTS[0].video.url} external />
              </div>
              <p className="note" data-reveal>Les personnages des histoires sont fictifs et signalés comme tels.</p>
            </div>
            <ul className="vlist">
              {PARTS.map((p) => (
                <li key={p.n} data-reveal style={{ ["--c" as string]: p.color }}>
                  <a href={p.video.url} target="_blank" rel="noopener noreferrer">
                    <span className="vn">{String(p.n).padStart(2, "0")}</span>
                    <span className="vt">{p.video.title}</span>
                    <span className="va" aria-hidden><Arrow /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* POUR QUI */}
        <section className="sec light sec-line">
          <div className="wrap">
            <Head n="06" label="Pour qui">Ce livre est fait pour toi <em>si…</em></Head>
            <div className="two">
              <div className="panel yes" data-reveal>
                <h3>Il est pour toi</h3>
                <ul>
                  <li>Tu débutes et tu veux des bases solides, sans jargon</li>
                  <li>Tu as un salaire, des revenus irréguliers ou une activité</li>
                  <li>Tu veux épargner, sortir d'une dette ou commencer à investir</li>
                  <li>Tu préfères comprendre avant de décider</li>
                </ul>
                <CtaButton label="C'est moi, je prends le livre" />
              </div>
              <div className="panel no" data-reveal style={d(0.1)}>
                <h3>Il n'est pas pour toi</h3>
                <ul>
                  <li>Tu cherches un placement miracle ou un gain garanti</li>
                  <li>Tu veux une recommandation personnalisée d'investissement</li>
                  <li>Tu n'es pas prêt à passer à l'action, même petit</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* AUTEUR */}
        <section className="sec dark">
          <div className="wrap author">
            <div className="portrait" data-reveal aria-hidden />
            <div>
              <Head n="07" label="L'auteur">Le Renard, le renard rusé qui <em>déjoue le système</em></Head>
              <p className="sub wide" data-reveal>
                Le Renard est le personnage de Finance Renard : une chaîne d'éducation financière qui explique l'argent
                simplement, en images et en histoires. Ce livre rassemble ces explications dans un parcours complet,
                chiffré et applicable, pour que tu puisses prendre de meilleures décisions, quel que soit ton revenu.
              </p>
            </div>
          </div>
        </section>

        {/* OFFRE */}
        <section className="sec dark offer" id="acheter">
          <div className="wrap">
            <div className="offer-card" data-reveal>
              <div className="offer-book">
                <Image src="/book/mockup.jpg" alt="Le livre Comment Bien Gérer son Argent, vu de face et de tranche" width={1024} height={1024} sizes="(max-width: 900px) 90vw, 440px" />
              </div>
              <div className="offer-copy">
                <p className="tag"><b>08</b>Obtiens le livre</p>
                <h2>Comment bien gérer <em>son argent</em></h2>
                <ul className="checks">
                  <li>Le livre complet en PDF : 66 chapitres, 8 parties, 148 pages</li>
                  <li>Exemples chiffrés en FCFA, exercices et sources</li>
                  <li>Liens et QR codes vers les 8 vidéos du Renard</li>
                  <li>Lecture sur téléphone, tablette, ordinateur ou en version imprimée</li>
                </ul>
                <div className="offer-buy">
                  <Price big />
                  <CtaButton label="Obtenir le livre maintenant" />
                </div>
                <p className="micro">Paiement sur une page sécurisée. Tu reçois le PDF après le paiement.</p>
                {/* Une seule des deux lignes s'affiche, selon la plateforme retenue pour le visiteur. */}
                <p className="micro pay-alt pay-swinmo">
                  Paiement par Mobile Money via Swinmo, dans{" "}
                  <a href={SWINMO_COUNTRIES_URL} target="_blank" rel="noopener noreferrer">12 pays d'Afrique</a>.
                  Ton pays n'est pas dans la liste ? <a href={CHARIOW_URL}>Payer depuis un autre pays</a>
                </p>
                <p className="micro pay-alt pay-chariow">
                  Paiement via Chariow. Tu paies depuis le Cameroun, la Côte d'Ivoire, le Sénégal ou un autre des{" "}
                  <a href={SWINMO_COUNTRIES_URL} target="_blank" rel="noopener noreferrer">12 pays Mobile Money</a> ?{" "}
                  <a href={SWINMO_URL}>Payer par Mobile Money</a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec light" id="faq">
          <div className="wrap faq-grid">
            <div className="split-side">
              <Head n="09" label="Questions fréquentes">Tu te demandes <em>peut-être…</em></Head>
              <p className="sub" data-reveal>Tout est clair ? Le chapitre 1 t'attend.</p>
              <div data-reveal><CtaButton label="Commencer par le chapitre 1" variant="dark" /></div>
            </div>
            <Faq />
          </div>
        </section>
      </main>

      <footer className="foot dark">
        <div className="wrap">
          <div className="foot-top">
            <p className="foot-line">Mieux comprendre l'argent, <em>une partie à la fois.</em></p>
            <CtaButton label="Obtenir le livre" />
          </div>
          <p className="legal">
            Cet ouvrage est un outil d'éducation financière. Il présente des principes généraux et des mécanismes. Il ne
            constitue ni un conseil en investissement, ni un conseil juridique, fiscal ou comptable personnalisé. Les lois,
            les taxes et les produits financiers varient selon les pays. Les exemples chiffrés reposent sur des hypothèses
            et ne garantissent aucun résultat. Placer de l'argent comporte un risque de perte.
          </p>
          <p className="legal">© Finance Renard. Tous droits réservés.</p>
        </div>
        <p className="wordmark" aria-hidden>Finance Renard</p>
      </footer>

      {/* Barre d'achat flottante : apparaît après le hero, se retire devant l'offre. */}
      <aside className="dock" data-dock aria-label="Obtenir le livre">
        <Image src="/book/cover.jpg" alt="" width={62} height={88} />
        <p><b>Comment bien gérer son argent</b><Price /></p>
        <a href={CHECKOUT_URL} className="btn btn-gold btn-sm" data-checkout="">
          <span className="btn-label">Obtenir le livre</span>
          <span className="ico"><Arrow /></span>
        </a>
      </aside>
    </>
  );
}
