import { useEffect } from 'react'
import { EMAIL, MAILTO, PHONE_TEL, PHONE_DISPLAY } from './data.js'

const UPDATED = '7. desember 2026'

export default function Privacy() {
  useEffect(() => {
    document.title = 'Personvernerklæring – Langhus Tannklinikk'
    window.scrollTo(0, 0)
  }, [])

  return (
    <div id="top">
      <header className="header">
        <div className="header-inner">
          <a href="/" className="header-logo"><img src="/assets/langhus-horizontal-colour.svg" alt="Langhus Tannklinikk" /></a>
          <a href="/" className="btn btn-ghost header-cta">← Til forsiden</a>
        </div>
      </header>

      <main className="privacy">
        <div className="eyebrow">Personvern</div>
        <h1 className="h2">Personvernerklæring</h1>
        <p className="lead">
          Denne erklæringen forklarer hvordan DentalFocus AS, som driver Langhus Tannklinikk, samler inn og
          bruker personopplysninger når du besøker nettsiden vår, bestiller time eller tar kontakt med oss.
        </p>
        <p className="privacy-updated">Sist oppdatert: {UPDATED}</p>

        <h2>1. Behandlingsansvarlig</h2>
        <p>
          DentalFocus AS (Langhus Tannklinikk) er behandlingsansvarlig for personopplysningene som beskrives
          her. Praksiseier har det overordnede ansvaret for klinikkens behandling av personopplysninger.
        </p>
        <ul>
          <li>Org.nr.: 921 542 879</li>
          <li>Adresse: Langhussenteret 7, 1405 Langhus</li>
          <li>Telefon: <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></li>
          <li>E-post: <a href={MAILTO}>{EMAIL}</a></li>
        </ul>

        <h2>2. Hvilke opplysninger vi behandler</h2>
        <h3>Timebestilling via nettsiden</h3>
        <p>Når du sender inn skjemaet for timebestilling, behandler vi opplysningene du selv oppgir:</p>
        <ul>
          <li>Fornavn, etternavn og fødselsdato</li>
          <li>Adresse, postnummer og sted</li>
          <li>E-postadresse og telefonnummer</li>
          <li>Ønsket dag og tidsrom, hva timen gjelder og om du er tidligere kunde</li>
          <li>Eventuell beskjed du skriver i fritekstfeltet</li>
        </ul>
        <p>
          Vi ber deg om ikke å skrive detaljerte helseopplysninger i beskjedfeltet. Opplysninger om
          tannhelsen din tar vi heller opp med deg på telefon eller ved konsultasjon.
        </p>

        <h3>Henvendelser på e-post og telefon</h3>
        <p>
          Kontakter du oss på e-post eller telefon, behandler vi navn, kontaktinformasjon og innholdet i
          henvendelsen for å kunne svare deg.
        </p>

        <h3>Pasientbehandling</h3>
        <p>
          Når du blir pasient hos oss, fører vi pasientjournal med helseopplysninger slik helsepersonelloven
          og pasientjournalforskriften krever. Journalen føres i klinikkens journalsystem og er beskyttet av
          taushetsplikt. Bare helsepersonell som har tjenstlig behov, har tilgang til den.
        </p>

        <h3>Besøk på nettsiden</h3>
        <p>
          Nettsiden bruker ingen informasjonskapsler (cookies) til analyse eller markedsføring, og vi
          sporer ikke hvordan du bruker siden. Ved besøk registrerer vertsleverandøren likevel tekniske data
          som IP-adresse, nettlesertype og tidspunkt i serverlogger. Dette er nødvendig for å levere siden
          og beskytte den mot misbruk.
        </p>

        <h2>3. Formål og rettslig grunnlag</h2>
        <ul>
          <li>
            <strong>Timebestilling og henvendelser:</strong> for å kunne kontakte deg, bekrefte timen og
            svare på spørsmål. Grunnlaget er at behandlingen er nødvendig for å gjennomføre tiltak du ber
            om før en avtale inngås (personvernforordningen art. 6 nr. 1 bokstav b).
          </li>
          <li>
            <strong>Pasientjournal og helsehjelp:</strong> for å yte forsvarlig helsehjelp og oppfylle
            dokumentasjonsplikten vår (art. 6 nr. 1 bokstav c og art. 9 nr. 2 bokstav h, jf.
            helsepersonelloven og pasientjournalforskriften).
          </li>
          <li>
            <strong>Drift og sikkerhet på nettsiden:</strong> vår berettigede interesse i å levere en trygg
            og stabil nettside (art. 6 nr. 1 bokstav f).
          </li>
        </ul>

        <h2>4. Hvem vi deler opplysninger med</h2>
        <p>
          Vi selger ikke personopplysninger og deler dem ikke med andre for markedsføring. Vi bruker disse
          leverandørene (databehandlere) til å drive nettsiden:
        </p>
        <ul>
          <li>
            <strong>Web3Forms</strong> videresender innholdet i timebestillingsskjemaet til klinikkens
            e-post.
          </li>
          <li>
            <strong>Google (Firebase Hosting)</strong> drifter nettsiden og registrerer tekniske serverlogger.
          </li>
          <li>
            <strong>Google Fonts</strong> leverer skrifttypene på siden, og nettleseren din sender derfor
            IP-adressen til Google når siden lastes.
          </li>
        </ul>
        <p>
          Noen av leverandørene kan behandle opplysninger utenfor EU/EØS. Slik overføring skjer bare med
          gyldig overføringsgrunnlag etter personvernforordningen, for eksempel EUs standard
          personvernbestemmelser eller EU–US Data Privacy Framework.
        </p>
        <p>
          Opplysninger fra pasientjournalen utleveres bare når du samtykker eller loven krever det, for
          eksempel til Helfo ved refusjon eller til annet helsepersonell som skal gi deg helsehjelp.
        </p>
        <p>
          Lenker til Google Maps og Facebook leder til tjenester som har egne personvernerklæringer.
        </p>

        <h2>5. Hvor lenge vi lagrer opplysningene</h2>
        <ul>
          <li>
            Timebestillinger og henvendelser slettes når de er ferdigbehandlet, det vil si når timen er
            registrert i journalsystemet eller henvendelsen er besvart.
          </li>
          <li>Pasientjournalen oppbevares så lenge helselovgivningen krever det.</li>
          <li>Tekniske serverlogger slettes automatisk av vertsleverandøren etter kort tid.</li>
        </ul>

        <h2>6. Dine rettigheter</h2>
        <p>Du har rett til å:</p>
        <ul>
          <li>få innsyn i hvilke opplysninger vi har om deg, også i pasientjournalen din</li>
          <li>få rettet uriktige eller ufullstendige opplysninger</li>
          <li>få slettet opplysninger, så langt lovpålagt oppbevaring ikke hindrer det</li>
          <li>kreve begrenset behandling og protestere mot behandling som bygger på berettiget interesse</li>
          <li>få utlevert opplysninger du selv har gitt oss, i et maskinlesbart format (dataportabilitet)</li>
        </ul>
        <p>
          Send forespørselen til <a href={MAILTO}>{EMAIL}</a>. Vi svarer så raskt som mulig og senest
          innen 30 dager. Vi kan be deg bekrefte identiteten din før vi gir ut opplysninger.
        </p>

        <h2>7. Sikkerhet</h2>
        <p>
          Opplysningene sendes kryptert (HTTPS) fra nettsiden. I klinikken har bare ansatte med tjenstlig
          behov tilgang til dem, og alle ansatte har taushetsplikt.
        </p>

        <h2>8. Klage</h2>
        <p>
          Mener du at vi behandler personopplysninger i strid med regelverket, ber vi deg først ta kontakt
          med oss. Du kan også klage til Datatilsynet på{' '}
          <a href="https://www.datatilsynet.no" target="_blank" rel="noopener">datatilsynet.no</a>.
        </p>

        <h2>9. Endringer</h2>
        <p>
          Vi oppdaterer erklæringen ved behov. Gjeldende versjon ligger alltid på denne siden, med dato for
          siste endring øverst.
        </p>

        <div className="privacy-back">
          <a href="/" className="btn btn-primary">Tilbake til forsiden</a>
        </div>
      </main>

      <footer className="footer">
        <div className="footer-bottom">© 2026 Langhus Tannklinikk · Langhussenteret 7, 1405 Langhus</div>
      </footer>
    </div>
  )
}
