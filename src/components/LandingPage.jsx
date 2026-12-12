import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  HeartHandshake,
  Route,
  ShieldCheck,
  MessageCircle,
  ShoppingCart,
  Utensils,
  Pill,
  Hammer,
  Package,
  Leaf,
  Users,
  CheckCircle,
  LogIn,
  UserPlus,
  MapPin,
  Globe,
  ChevronDown,
  Smartphone
} from 'lucide-react';

const CONTENT = {
  en: {
    subtitle: 'Neighbor to Neighbor',
    navWhat: 'What It Does',
    navHow: 'How It Works',
    navGoal: 'Our Goal',
    navFaq: 'FAQ',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    tagline: 'Driven by community. Literally.',
    heroTitlePrefix: 'Everyday favors, carried by neighbors ',
    heroTitleHighlight: 'already heading your way.',
    heroDesc:
      'ByaBudet connects neighbors across towns and villages so daily commuters can pick up groceries, pharmacy items, takeaway food, or hardware on trips they are already making — no commercial delivery fees, just real local help.',
    installBtn: 'Install App on Home Screen',
    trustPills: [
      'Non-profit neighbor platform',
      'Verified 18+ community',
      'Exact address hidden until matched'
    ],
    whatLabel: 'What ByaBudet Does',
    whatTitle: 'A helpful neighbor on every local route',
    whatDesc:
      'Need something picked up from the nearest town, or driving home with spare trunk space? Post a favor or announce your upcoming drive so neighbors can connect along the way.',
    categories: [
      {
        icon: ShoppingCart,
        title: 'Groceries',
        desc: 'Pick up weekly staples or a few forgotten ingredients from town.'
      },
      {
        icon: Utensils,
        title: 'Restaurant & Takeaway',
        desc: 'Bring home warm dinner from a local favorite along the commute.'
      },
      {
        icon: Pill,
        title: 'OTC Medicine',
        desc: 'Quick pharmacy stops when a neighbor cannot easily make the trip.'
      },
      {
        icon: Hammer,
        title: 'Tools & Hardware',
        desc: 'Building supplies, spare parts, or hardware errands saved for you.'
      },
      {
        icon: Package,
        title: 'Everyday Favors',
        desc: 'Parcel pickups and other helpful neighbor-to-neighbor errands.'
      }
    ],
    howLabel: 'How It Works',
    howTitle: 'Simple from request to doorstep',
    howDesc:
      'Set your home area and optional daily commute once — then ask for a favor or post when you are driving into town.',
    steps: [
      {
        step: '01',
        icon: MapPin,
        title: 'Post a Favor or Drive',
        desc: 'Share what you need (or announce your upcoming commute). Only general areas are shown publicly until matched.'
      },
      {
        step: '02',
        icon: Route,
        title: 'Match on a Daily Commute',
        desc: 'Verified neighbors driving between those towns see requests along their route and volunteer to help.'
      },
      {
        step: '03',
        icon: MessageCircle,
        title: 'Chat, Share Receipt & Complete',
        desc: 'Coordinate handoff privately in real-time chat, snap a receipt photo if needed, and thank your neighbor.'
      }
    ],
    goalLabel: 'Our Goal',
    goalTitle: 'Making rural & small-town life easier, greener, and closer',
    goalDesc:
      'ByaBudet is not a commercial courier company — it is a community-first initiative designed to turn everyday drives into meaningful neighborly support.',
    goals: [
      {
        icon: Users,
        title: 'Stronger Local Communities',
        desc: 'Living outside busy city centers should not mean running every errand alone. ByaBudet acts as a modern neighborly bulletin board built on everyday kindness.'
      },
      {
        icon: Leaf,
        title: 'Fewer Empty Car Trips',
        desc: 'Neighbors already commute between villages and towns every day. Sharing small errands along existing drives saves time, fuel, and unnecessary emissions.'
      },
      {
        icon: ShieldCheck,
        title: 'Built on Verified Trust',
        desc: 'Email verification, live camera profile photos, address privacy until matched, 18+ terms, and in-app reporting keep every exchange safe and transparent.'
      }
    ],
    faqLabel: 'Common Questions',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'Is ByaBudet free to use?',
        a: 'Yes! ByaBudet is a 100% non-profit neighborhood bulletin board. There are no platform fees, subscriptions, or commercial delivery markups.'
      },
      {
        q: 'How do neighbors settle grocery or store costs?',
        a: 'ByaBudet does not handle payments. Helpers can snap a quick photo of the store receipt right inside the private chat so neighbors can easily reimburse the exact cost (for example via Swish) at handoff.'
      },
      {
        q: 'What items are not allowed?',
        a: 'To keep everyone safe and compliant with Swedish law, alcohol (Systembolaget), tobacco/snus/vapes, prescription medications, illegal/stolen goods, weapons, hazardous items, and cash are strictly prohibited.'
      },
      {
        q: 'How do you protect my address and privacy?',
        a: 'In the public feed, only your town or area (e.g., "Boliden") is visible. Your exact street address is revealed only after a verified neighbor accepts your request, and private chats are scoped strictly to the two matched neighbors.'
      }
    ],
    ctaTitle: 'Ready to join your local ByaBudet community?',
    ctaDesc:
      'Create your verified account in minutes, or sign in to check favors and drives along your route today.',
    footerTagline: 'Driven by community.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service'
  },
  sv: {
    subtitle: 'Granne till granne',
    navWhat: 'Vad appen gör',
    navHow: 'Så fungerar det',
    navGoal: 'Vårt mål',
    navFaq: 'Vanliga frågor',
    signIn: 'Logga in',
    signUp: 'Skapa konto',
    tagline: 'Drivs av gemenskap. Bokstavligen.',
    heroTitlePrefix: 'Vardagsärenden som följer med grannar ',
    heroTitleHighlight: 'som ändå är på väg.',
    heroDesc:
      'ByaBudet knyter samman grannar mellan byar och tätorter så att dagliga pendlare enkelt kan hämta matvaror, apoteksvaror, hämtmat eller byggprylar på resor som ändå görs — utan budavgifter, bara äkta grannhjälp.',
    installBtn: 'Installera appen på hemskärmen',
    trustPills: [
      'Ideell grannskapsplattform',
      'Verifierad 18+ gemenskap',
      'Exakt adress dold tills matchning'
    ],
    whatLabel: 'Vad ByaBudet gör',
    whatTitle: 'En hjälpsam granne längs varje lokal rutt',
    whatDesc:
      'Behöver du något hämtat från stan, eller kör du hem med ledig plats i bagaget? Lägg upp ett ärende eller meddela din nästa körning.',
    categories: [
      {
        icon: ShoppingCart,
        title: 'Matvaror',
        desc: 'Veckohandla eller ta med det där som glömdes på affären i stan.'
      },
      {
        icon: Utensils,
        title: 'Restaurang & hämtmat',
        desc: 'Ta med varm middag från favoritstället på vägen hem.'
      },
      {
        icon: Pill,
        title: 'Receptfritt apotek',
        desc: 'Snabba apoteksärenden när grannen har svårt att ta sig in.'
      },
      {
        icon: Hammer,
        title: 'Verktyg & bygg',
        desc: 'Byggmaterial, reservdelar eller järnhandelsärenden längs vägen.'
      },
      {
        icon: Package,
        title: 'Vardagstjänster',
        desc: 'Paket och andra hjälpsamma småärenden mellan grannar.'
      }
    ],
    howLabel: 'Så fungerar det',
    howTitle: 'Enkelt från förfrågan till dörr',
    howDesc:
      'Fyll i ditt hemområde och din pendling en gång — be sedan om hjälp eller berätta när du ändå ska köra.',
    steps: [
      {
        step: '01',
        icon: MapPin,
        title: 'Lägg upp ärende eller resa',
        desc: 'Beskriv vad du behöver (eller när du ska köra). Endast ort/område visas öppet tills ni matchats.'
      },
      {
        step: '02',
        icon: Route,
        title: 'Matchas på daglig pendling',
        desc: 'Verifierade grannar som kör mellan orterna ser ärendet i sitt ruttflöde och kan erbjuda hjälp.'
      },
      {
        step: '03',
        icon: MessageCircle,
        title: 'Chatta, skicka kvitto & slutför',
        desc: 'Samordna överlämning i chatten, bifoga kvittofoto vid behov och skicka ett tack till din granne.'
      }
    ],
    goalLabel: 'Vårt mål',
    goalTitle: 'Enklare, grönare och närmare liv på landsbygden',
    goalDesc:
      'ByaBudet är inget kommersiellt budbolag — det är ett ideellt grannskapsinitiativ som förvandlar vardagsresor till omtanke.',
    goals: [
      {
        icon: Users,
        title: 'Starkare lokal gemenskap',
        desc: 'Att bo utanför stadskärnan ska inte betyda att man står ensam med varje ärende. ByaBudet är en modern digital anslagstavla för grannhjälp.'
      },
      {
        icon: Leaf,
        title: 'Färre onödiga bilresor',
        desc: 'Grannar pendlar redan mellan byar och tätorter varje dag. Genom att samordna småärenden sparar vi tid, bränsle och utsläpp.'
      },
      {
        icon: ShieldCheck,
        title: 'Byggt på verifierad trygghet',
        desc: 'E-postverifiering, kameraverifierad profilbild, dold gatuadress tills matchning, 18-årsgräns och enkel rapportering ger en trygg plattform.'
      }
    ],
    faqLabel: 'Vanliga frågor',
    faqTitle: 'Frågor & svar',
    faqs: [
      {
        q: 'Är ByaBudet gratis att använda?',
        a: 'Ja! ByaBudet är en helt ideell anslagstavla för grannar utan plattformsavgifter, abonnemang eller vinstpåslag.'
      },
      {
        q: 'Hur gör grannar med utlägg för matvaror?',
        a: 'ByaBudet hanterar inga betalningar. Hjälparen kan skicka ett foto på butikskvittot direkt i chatten så att grannen enkelt kan ersätta det exakta beloppet (t.ex. via Swish) vid överlämning.'
      },
      {
        q: 'Vilka varor är inte tillåtna?',
        a: 'För allas trygghet och enligt svensk lag är alkohol (Systembolaget), tobak/snus/e-cigaretter, receptbelagda läkemedel, olagliga eller stulna varor, vapen, farligt gods samt kontanter strikt förbjudna.'
      },
      {
        q: 'Hur skyddas min adress och integritet?',
        a: 'I det öppna flödet visas endast din ort eller ditt område (t.ex. ”Boliden”). Din exakta gatuadress delas först när en verifierad granne accepterar ärendet, och chatten är helt privat mellan er två.'
      }
    ],
    ctaTitle: 'Redo att gå med i ByaBudet i ditt närområde?',
    ctaDesc:
      'Skapa ett verifierat konto på några minuter, eller logga in för att se ärenden och resor längs din rutt idag.',
    footerTagline: 'Drivs av gemenskap.',
    privacy: 'Integritetspolicy',
    terms: 'Användarvillkor'
  }
};

export default function LandingPage({ onSignIn, onSignUp, onOpenLegal, lang = 'en', onToggleLang }) {
  const t = CONTENT[lang] || CONTENT.en;
  const [openFaq, setOpenFaq] = useState(0);
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallPwa = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <img
              src="/logo.png"
              alt="ByaBudet Logo"
              className="w-10 h-10 sm:w-11 sm:h-11 object-contain drop-shadow-sm"
            />
            <div className="text-left">
              <span className="block text-lg sm:text-xl font-black text-slate-800 tracking-tight leading-none">
                ByaBudet
              </span>
              <span className="block text-[10px] font-bold text-teal-600 uppercase tracking-wider mt-0.5">
                {t.subtitle}
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#what-it-does" className="hover:text-teal-600 transition-colors">
              {t.navWhat}
            </a>
            <a href="#how-it-works" className="hover:text-teal-600 transition-colors">
              {t.navHow}
            </a>
            <a href="#our-goal" className="hover:text-teal-600 transition-colors">
              {t.navGoal}
            </a>
            <a href="#faq" className="hover:text-teal-600 transition-colors">
              {t.navFaq}
            </a>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {onToggleLang && (
              <button
                type="button"
                onClick={onToggleLang}
                className="px-2.5 py-2 text-xs font-extrabold uppercase tracking-wider text-slate-600 bg-slate-100 hover:bg-teal-50 hover:text-teal-700 rounded-xl transition-colors flex items-center gap-1"
                title={lang === 'sv' ? 'Switch to English' : 'Byt till Svenska'}
              >
                <Globe size={14} /> {lang === 'sv' ? 'EN' : 'SV'}
              </button>
            )}
            <button
              type="button"
              onClick={onSignIn}
              className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold text-teal-700 hover:bg-teal-50 rounded-xl transition-colors"
            >
              {t.signIn}
            </button>
            <button
              type="button"
              onClick={onSignUp}
              className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold bg-teal-600 text-white hover:bg-teal-700 rounded-xl shadow-sm transition-colors"
            >
              {t.signUp}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/70 via-white to-white pt-12 pb-20 sm:pt-20 sm:pb-28 px-5 sm:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] rounded-full bg-gradient-to-tr from-teal-200/30 to-emerald-200/30 blur-3xl"
        />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="w-36 h-36 sm:w-44 sm:h-44 mx-auto mb-5 flex items-center justify-center">
            <img
              src="/logo.png"
              alt="ByaBudet"
              className="w-full h-full object-contain drop-shadow-md"
            />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-100/80 border border-teal-200 text-teal-800 text-xs sm:text-sm font-bold tracking-wide mb-6">
            <HeartHandshake size={16} className="text-teal-600" />
            {t.tagline}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
            {t.heroTitlePrefix}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500">
              {t.heroTitleHighlight}
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10">
            {t.heroDesc}
          </p>

          {/* Two Big Primary CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 max-w-xl mx-auto">
            <button
              type="button"
              onClick={onSignUp}
              className="flex-1 py-4 sm:py-5 px-8 bg-teal-600 text-white rounded-2xl text-lg font-extrabold hover:bg-teal-700 active:scale-[0.99] transition-all shadow-lg shadow-teal-600/25 flex items-center justify-center gap-2.5"
            >
              <UserPlus size={22} />
              {t.signUp}
              <ArrowRight size={20} />
            </button>

            <button
              type="button"
              onClick={onSignIn}
              className="flex-1 py-4 sm:py-5 px-8 bg-white text-teal-700 border-2 border-teal-600 rounded-2xl text-lg font-extrabold hover:bg-teal-50 active:scale-[0.99] transition-all shadow-sm flex items-center justify-center gap-2.5"
            >
              <LogIn size={22} />
              {t.signIn}
            </button>
          </div>

          {installPrompt && (
            <div className="mt-5">
              <button
                type="button"
                onClick={handleInstallPwa}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition-colors"
              >
                <Smartphone size={15} className="text-teal-600" />
                {t.installBtn}
              </button>
            </div>
          )}

          {/* Trust Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-semibold text-slate-500">
            {t.trustPills.map((pill) => (
              <span key={pill} className="inline-flex items-center gap-1.5">
                <CheckCircle size={16} className="text-emerald-500" />
                {pill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* What It Does Section */}
      <section id="what-it-does" className="py-16 sm:py-24 px-5 sm:px-8 bg-slate-50 border-y border-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-extrabold text-teal-600 uppercase tracking-widest mb-2">
              {t.whatLabel}
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
              {t.whatTitle}
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">{t.whatDesc}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {t.categories.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md hover:border-teal-100 transition-all text-left flex flex-col"
                >
                  <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-bold text-slate-800 text-base mb-1.5">{item.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 sm:py-24 px-5 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-extrabold text-teal-600 uppercase tracking-widest mb-2">
              {t.howLabel}
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
              {t.howTitle}
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">{t.howDesc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.steps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative bg-slate-50/80 rounded-3xl p-7 border border-slate-100 text-left"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center shadow-md shadow-teal-600/20">
                      <Icon size={22} />
                    </div>
                    <span className="text-3xl font-black text-slate-200">{item.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Goal Section */}
      <section id="our-goal" className="py-16 sm:py-24 px-5 sm:px-8 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-extrabold text-teal-400 uppercase tracking-widest mb-2">
              {t.goalLabel}
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
              {t.goalTitle}
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">{t.goalDesc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.goals.map((goal) => {
              const Icon = goal.icon;
              return (
                <div
                  key={goal.title}
                  className="bg-slate-800/80 border border-slate-700/70 rounded-3xl p-7 text-left"
                >
                  <div className="w-12 h-12 rounded-2xl bg-teal-500/15 border border-teal-400/20 text-teal-400 flex items-center justify-center mb-5">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2.5">{goal.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{goal.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 sm:py-24 px-5 sm:px-8 bg-slate-50 border-t border-slate-100">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-extrabold text-teal-600 uppercase tracking-widest mb-2">
              {t.faqLabel}
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              {t.faqTitle}
            </h2>
          </div>

          <div className="space-y-3">
            {t.faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-slate-800 hover:text-teal-700 transition-colors"
                  >
                    <span className="text-sm sm:text-base">{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={`text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-teal-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 sm:py-20 px-5 sm:px-8 bg-gradient-to-br from-teal-600 to-emerald-600 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">{t.ctaTitle}</h2>
          <p className="text-teal-50 text-base sm:text-lg mb-9 leading-relaxed">{t.ctaDesc}</p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 max-w-lg mx-auto">
            <button
              type="button"
              onClick={onSignUp}
              className="flex-1 py-4 px-8 bg-white text-teal-700 rounded-2xl text-lg font-extrabold hover:bg-teal-50 active:scale-[0.99] transition-all shadow-lg flex items-center justify-center gap-2.5"
            >
              <UserPlus size={22} />
              {t.signUp}
            </button>

            <button
              type="button"
              onClick={onSignIn}
              className="flex-1 py-4 px-8 bg-teal-700/50 text-white border-2 border-white/80 rounded-2xl text-lg font-extrabold hover:bg-teal-700/80 active:scale-[0.99] transition-all flex items-center justify-center gap-2.5"
            >
              <LogIn size={22} />
              {t.signIn}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-8 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2.5">
            <img src="/logo.png" alt="ByaBudet" className="w-7 h-7 object-contain" />
            <span className="font-bold text-slate-700">ByaBudet</span>
            <span className="text-slate-300">|</span>
            <span>{t.footerTagline}</span>
          </div>

          <div className="flex items-center gap-5 font-medium">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-teal-600 transition-colors"
            >
              {t.privacy}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-teal-600 transition-colors"
            >
              {t.terms}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
