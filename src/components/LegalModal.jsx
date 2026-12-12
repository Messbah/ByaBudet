import React from 'react';
import { X, ShieldCheck, Scale } from 'lucide-react';

export const CONTACT_EMAIL = 'support@byabudet.com';

export default function LegalModal({ type, onClose, lang = 'en' }) {
  if (!type) return null;

  const isSv = lang === 'sv';
  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl p-6 sm:p-8 border border-slate-100 overflow-y-auto max-h-[85vh] relative animate-in fade-in slide-in-from-bottom-4 text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 p-2 bg-slate-100 rounded-full text-slate-600 hover:bg-slate-200 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-5 pr-10">
          <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0">
            {isPrivacy ? <ShieldCheck size={22} /> : <Scale size={22} />}
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 leading-tight">
              {isPrivacy
                ? isSv ? 'Integritetspolicy (GDPR)' : 'Privacy Policy (GDPR)'
                : isSv ? 'Användarvillkor' : 'Terms of Service'}
            </h2>
            <p className="text-xs text-slate-400 font-medium mt-0.5">
              {isSv ? 'Senast uppdaterad: december 2026' : 'Last updated: December 2026'}
            </p>
          </div>
        </div>

        <div className="text-sm text-slate-600 space-y-4 leading-relaxed">
          {isPrivacy ? (
            isSv ? (
              <>
                <p>
                  <strong>1. Personuppgiftsansvarig & Kontakt:</strong> ByaBudet drivs som ett
                  ideellt grannskapsinitiativ. För frågor om integritet, GDPR-begäran eller
                  anmälan av olämpligt innehåll, kontakta oss på{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal-600 underline font-semibold">
                    {CONTACT_EMAIL}
                  </a>.
                </p>
                <p>
                  <strong>2. Vilka uppgifter vi samlar in & varför:</strong> Vi samlar in namn,
                  e-postadress, telefonnummer (valfritt), hemområde/adress, daglig pendlingsrutt,
                  profilbild samt de förfrågningar, resor och chattmeddelanden du skapar.
                  Uppgifterna används uteslutande för att matcha grannar på samma rutt och möjliggöra
                  kommunikation.
                </p>
                <p>
                  <strong>3. Adresskydd (Privacy by Design):</strong> I det öppna flödet visas endast
                  ditt område/ort (t.ex. ”Boliden”). Din exakta gatuadress delas först när en
                  verifierad granne accepterar din förfrågan.
                </p>
                <p>
                  <strong>4. Rättslig grund:</strong> Vi behandlar dina uppgifter för att tillhandahålla
                  tjänsten (avtal, GDPR art. 6.1 b), baserat på ditt samtycke för valfria profiluppgifter
                  (art. 6.1 a), samt berättigat intresse för säkerhet och moderering (art. 6.1 f).
                </p>
                <p>
                  <strong>5. Tredjepartsleverantörer & överföring utanför EU/EES:</strong> Vi använder
                  Google Firebase (autentisering och databas), Netlify (webbhotell) samt DiceBear
                  (initial-avatarer om ingen bild laddas upp). Vid eventuell överföring utanför EU/EES
                  tillämpas EU-US Data Privacy Framework och standardavtalsklausuler (SCC).
                </p>
                <p>
                  <strong>6. Lokal lagring & cookies:</strong> Vi använder inga reklam- eller
                  spårningscookies. Webbläsarens lokala lagring (<code>localStorage</code>) används
                  endast för nödvändiga funktioner (olästa meddelanden och språkval).
                </p>
                <p>
                  <strong>7. Lagringstid:</strong> Kontouppgifter sparas så länge ditt konto är aktivt.
                  Slutförda förfrågningar, resor och tillhörande chattar rensas löpande eller när du
                  raderar ditt konto.
                </p>
                <p>
                  <strong>8. Dina rättigheter enligt GDPR:</strong> Du har rätt till tillgång och
                  export (via ”Ladda ner min data” i profilen), rättelse, radering (via ”Radera konto
                  och data”, vilket även raderar dina förfrågningar, resor och meddelanden), begränsning
                  samt att lämna klagomål till{' '}
                  <strong>Integritetsskyddsmyndigheten (IMY)</strong> på{' '}
                  <span className="font-semibold">imy.se</span>.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>1. Data Controller & Contact:</strong> ByaBudet is operated as a non-profit
                  neighborhood community initiative. For privacy inquiries, GDPR requests, or safety
                  reports, contact us at{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal-600 underline font-semibold">
                    {CONTACT_EMAIL}
                  </a>.
                </p>
                <p>
                  <strong>2. Data Collected & Purpose:</strong> We collect your name, email address,
                  optional phone number, home area/address, daily commute route, profile photo, and the
                  requests, trips, and chat messages you post. This data is strictly used to match
                  neighbors along shared routes and enable coordination.
                </p>
                <p>
                  <strong>3. Address Privacy by Design:</strong> Only your general town/area (e.g.,
                  "Boliden") is shown in the public feed. Your exact street address is revealed only
                  after a verified neighbor accepts your request.
                </p>
                <p>
                  <strong>4. Legal Basis:</strong> We process your personal data to deliver the core
                  platform functionality (contract performance, GDPR Art. 6(1)(b)), your consent for
                  optional profile details (Art. 6(1)(a)), and legitimate interest for community safety
                  and abuse prevention (Art. 6(1)(f)).
                </p>
                <p>
                  <strong>5. Third-Party Processors & Transfers:</strong> We use Google Firebase
                  (authentication & database), Netlify (web hosting), and DiceBear (fallback initials
                  avatars). Where data is processed outside the EU/EEA, transfers rely on the EU-US
                  Data Privacy Framework and Standard Contractual Clauses (SCCs).
                </p>
                <p>
                  <strong>6. Cookies & Local Storage:</strong> We do not use advertising or tracking
                  cookies. Browser <code>localStorage</code> is used strictly for essential app state
                  (unread chat indicators and language preference).
                </p>
                <p>
                  <strong>7. Data Retention:</strong> Account data is retained while your account is
                  active. Completed favors, expired commuter trips, and chats are periodically purged
                  or deleted immediately when you delete your account.
                </p>
                <p>
                  <strong>8. Your GDPR Rights:</strong> You have the right to access and export your
                  data (via "Download My Data" in Profile), rectify inaccurate information, permanently
                  erase your account and associated requests, trips, and messages ("Delete Account &
                  Data"), restrict processing, and lodge a complaint with Sweden's supervisory
                  authority, <strong>IMY (Integritetsskyddsmyndigheten)</strong> at{' '}
                  <span className="font-semibold">imy.se</span>.
                </p>
              </>
            )
          ) : isSv ? (
            <>
              <p>
                <strong>1. Ideella granntjänster & Skatteverket:</strong> ByaBudet är en ideell
                plattform för grannhjälp utan vinstsyfte. Plattformen förmedlar inga leveransavgifter.
                Om du tar betalt för körningar eller tjänster är du själv juridiskt ansvarig för att
                redovisa inkomsten till Skatteverket och följa yrkestrafiklagen.
              </p>
              <p>
                <strong>2. Utlägg & betalning (t.ex. Swish):</strong> ByaBudet hanterar inga betalningar.
                Eventuell ersättning för faktiska varukostnader enligt kvitto (t.ex. via Swish) sker
                helt och hållet mellan grannar på egen risk.
              </p>
              <p>
                <strong>3. Åldersgräns (18+):</strong> Du måste vara minst 18 år för att skapa ett
                konto, posta förfrågningar eller hjälpa grannar med ärenden.
              </p>
              <p>
                <strong>4. Förbjudna varor (strikt förbud):</strong> Det är absolut förbjudet att
                efterfråga eller transportera <strong>alkohol (t.ex. Systembolaget)</strong>,{' '}
                <strong>tobak, snus eller e-cigaretter/nikotinprodukter</strong>,{' '}
                <strong>receptbelagda läkemedel</strong>, narkotika, stöldgods, vapen, farligt gods
                samt kontanter eller värdesaker. Misstänkta inlägg måste rapporteras omedelbart.
              </p>
              <p>
                <strong>5. Körkort, fordon & försäkring:</strong> Hjälpare kör sin egen privata resa
                och ansvarar själva för giltigt körkort, trafiksäkert fordon och trafikförsäkring.
                ByaBudet tillhandahåller ingen försäkring för varor, fordon eller personskador.
              </p>
              <p>
                <strong>6. Anslagstavla, ansvar & moderering:</strong> ByaBudet fungerar som en
                elektronisk anslagstavla som för samman grannar. Vi är inte en transportförmedlare och
                tar inget ansvar för enskilda överenskommelser eller möten mellan användare. Vi
                förbehåller oss rätten att ta bort inlägg och stänga av konton som bryter mot reglerna.
                Rapportera regelbrott i appen eller via{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal-600 underline font-semibold">
                  {CONTACT_EMAIL}
                </a>.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>1. Non-Commercial Favors & Tax Responsibility:</strong> ByaBudet is a
                non-profit community platform for neighborly favors. The platform does not facilitate
                delivery fees. If you charge fees for deliveries, you are solely responsible for
                reporting income to Skatteverket and complying with commercial transport laws.
              </p>
              <p>
                <strong>2. Item Cost Reimbursement (e.g., Swish):</strong> ByaBudet does not process
                payments or hold funds. Reimbursing the actual store receipt cost of groceries or items
                between neighbors is strictly a private arrangement at your own risk.
              </p>
              <p>
                <strong>3. Age Requirement (18+):</strong> You must be at least 18 years old to create
                an account, post requests, or accept delivery favors.
              </p>
              <p>
                <strong>4. Strictly Prohibited Goods:</strong> Requesting or transporting{' '}
                <strong>alcohol (e.g., Systembolaget)</strong>,{' '}
                <strong>tobacco, snus, vapes, or nicotine products</strong>,{' '}
                <strong>prescription medications</strong>, illicit drugs, stolen goods, weapons,
                hazardous materials, or cash/high-value items is strictly prohibited. Suspicious posts
                must be reported immediately.
              </p>
              <p>
                <strong>5. Driving & Insurance:</strong> Helpers are making their own private commute
                and remain solely responsible for holding a valid driver's license, roadworthy vehicle,
                and motor insurance (<em>Trafikförsäkring</em>). ByaBudet provides no insurance for
                goods, vehicles, or personal injury.
              </p>
              <p>
                <strong>6. Bulletin Board, Liability & Moderation:</strong> ByaBudet operates solely as
                an electronic bulletin board (<em>anslagstavla</em>) connecting neighbors. We are not a
                transport dispatcher and assume no liability for deliveries or interactions between
                users. We reserve the right to remove content and suspend or terminate accounts that
                violate these terms. Report violations in-app or at{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal-600 underline font-semibold">
                  {CONTACT_EMAIL}
                </a>.
              </p>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-4 mt-8 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700 transition-colors shadow-md"
        >
          {isSv ? 'Jag förstår, gå tillbaka' : 'I understand, go back'}
        </button>
      </div>
    </div>
  );
}
