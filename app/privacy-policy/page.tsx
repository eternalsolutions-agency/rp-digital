import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = pageMetadata("Informativa privacy", "Informativa sul trattamento dei dati personali dei visitatori di RP Digital.", "/privacy-policy");

export default function PrivacyPolicy() {
  return (
    <><Header/><main id="main-content" tabIndex={-1} className="legal-page mx-auto max-w-4xl px-6 pb-24 pt-20 text-zinc-300">
      <h1 className="mb-8 text-4xl font-black text-white md:text-5xl">Informativa privacy</h1>
      <p className="mb-8 text-sm">Ultimo aggiornamento: 28 dicembre 2026.</p>
      <div className="space-y-7 leading-7">
        <section><h2 className="text-xl font-bold text-white">Titolare del trattamento</h2><p>Riccardo Pellegrino – RP Digital, P. IVA 01242270575. Contatti: <a className="underline" href="mailto:info@rpdigital.it">info@rpdigital.it</a>, telefono +39 377 599 4493.</p></section>
        <section><h2 className="text-xl font-bold text-white">Dati raccolti e finalità</h2><p>Il modulo contatti e l’assistente RIA raccolgono i dati inseriti dall’utente (nome, email, telefono, eventuale azienda, servizio, messaggio e percorso di richiesta) per rispondere alle richieste, fornire informazioni e predisporre preventivi o appuntamenti. Il conferimento dei campi obbligatori è necessario per ricevere risposta attraverso questi strumenti; è possibile contattarci anche via email. I dati tecnici di connessione possono essere trattati per erogare e proteggere il sito. Per limitare invii automatizzati, l’API può utilizzare contatori temporanei in memoria associati a identificativi tecnici pseudonimizzati; non sono utilizzati per profilazione pubblicitaria.</p></section>
        <section><h2 className="text-xl font-bold text-white">Base giuridica</h2><p>Il trattamento necessario per gestire le richieste di informazioni o preventivi si basa sulle misure precontrattuali richieste dall’interessato (art. 6, par. 1, lett. b del GDPR); la gestione di altre richieste e la sicurezza del sito possono fondarsi sul legittimo interesse del titolare a rispondere e proteggere i propri servizi (lett. f). Non utilizziamo i dati del modulo per campagne pubblicitarie o newsletter.</p></section>
        <section><h2 className="text-xl font-bold text-white">Conservazione</h2><p>I contatti ricevuti tramite il sito vengono conservati per un massimo di 30 giorni per la gestione della richiesta, salvo gli ulteriori trattamenti necessari in caso di instaurazione di un rapporto contrattuale, obblighi di legge o tutela di diritti. In questi casi si applicano i termini pertinenti alla finalità. I dati tecnici dei fornitori sono soggetti alle rispettive politiche di conservazione.</p></section>
        <section><h2 className="text-xl font-bold text-white">Destinatari e servizi esterni</h2><p>Il sito è ospitato su Vercel e usa Resend per inoltrare le richieste alla casella email di RP Digital. Possono inoltre essere coinvolti i fornitori di posta elettronica e assistenza tecnica. Il calendario esterno FacilePrenotare e i link a WhatsApp, social network e progetti di portfolio comportano l’accesso a servizi terzi, soggetti alle rispettive informative. Per informazioni sulle modalità di trattamento e sulle garanzie applicabili a eventuali trasferimenti internazionali, è possibile contattare il titolare.</p></section>
        <section><h2 className="text-xl font-bold text-white">Diritti</h2><p>È possibile chiedere accesso, rettifica, cancellazione e limitazione del trattamento, esercitare la portabilità quando applicabile, opporsi ai trattamenti basati sul legittimo interesse e revocare eventuali consensi senza pregiudicare il trattamento precedente. Le richieste si possono inviare a info@rpdigital.it. È possibile presentare reclamo al <a href="https://www.garanteprivacy.it/" className="underline" target="_blank" rel="noopener noreferrer">Garante per la protezione dei dati personali</a>. Il sito non adotta decisioni automatizzate con effetti giuridici o analogamente significativi.</p></section>
        <section><h2 className="text-xl font-bold text-white">Cookie e memoria locale</h2><p>Per informazioni su cookie, preferenze e contenuti esterni consulta la <Link href="/cookie-policy" className="underline">Cookie Policy</Link>.</p></section>
      </div>
    </main><Footer/></>
  );
}
