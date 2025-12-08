import { 
  Calculator, 
  Target, 
  ShieldCheck, 
  Zap, 
  Smartphone, 
  FileText,
  HelpCircle,
  Database,
  User,
  GraduationCap, 
  Settings,
  PenTool,
  TrendingUp
} from 'lucide-react';
import { Feature, NavItem, PricingTier, Stat, Step, Testimonial, FAQItem, HelpCategory, HelpArticle } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Ablauf', href: '/#how-it-works' },
  { label: 'Features', href: '/#features' },
  { label: 'Preise', href: '/#pricing' },
  { label: 'Schulen', href: '/schools' },
  { label: 'Hilfe', href: '/helpcenter' },
];

export const STEPS: Step[] = [
  {
    title: 'Fächer anlegen',
    description: 'Wähle deine Ausbildungsrichtung (Technik, Wirtschaft, Sozial, etc.) und wir legen alle FOS/BOS-Fächer der 11., 12. oder 13. Klasse mit korrekter Gewichtung automatisch an.',
    icon: Settings
  },
  {
    title: 'Punkte eintragen',
    description: 'Trage Klausuren, Exen und mündliche Noten im 0-15 Punkte System ein – der Notenrechner berücksichtigt die offiziellen FOS/BOS Regeln je Fach.',
    icon: PenTool
  },
  {
    title: 'Abi-Schnitt sehen',
    description: 'Der Abi-Rechner zeigt deinen offiziellen Schnitt (1,0 - 6,0) jederzeit live – inklusive Seminararbeit, Fachreferat und fachpraktischer Ausbildung.',
    icon: GraduationCap
  }
];

export const FEATURES: Feature[] = [
  {
    title: 'FOS / BOS Spezialisiert',
    description: 'Optimiert für FOS/BOS 11–13 mit Technik, Wirtschaft, Sozial, Gesundheit & Co. – abgestimmt auf BayFOBOSO.',
    icon: GraduationCap,
    color: 'text-blue-400'
  },
  {
    title: '0-15 Punkte System',
    description: 'Du gibst Punkte ein, wir liefern sofort die Note. Offizieller 0–15 Punkte Notenschlüssel ohne Kopfrechnen.',
    icon: Calculator,
    color: 'text-purple-400'
  },
  {
    title: 'Abi-Prognose',
    description: 'Simuliere Abschlussprüfungen und sieh auf einen Blick, welche Punkte du für deinen Wunsch-Notenschnitt brauchst.',
    icon: Target,
    color: 'text-green-400'
  },
  {
    title: 'Fachreferat & Seminar',
    description: 'Spezielle Eingabefelder für Seminararbeit, Fachreferat und fpA – korrekt in der Abschlussnote gewichtet.',
    icon: FileText,
    color: 'text-yellow-400'
  },
  {
    title: 'Native App Experience',
    description: 'Digitale Noten-App auf iOS & Android mit Offline-Modus, Push-Benachrichtigungen und Widgets.',
    icon: Smartphone,
    color: 'text-pink-400'
  },
  {
    title: 'Cloud Sync',
    description: 'Starte am Handy, mach weiter am Tablet. Sichere Cloud-Synchronisation auf Servern in Deutschland.',
    icon: Zap,
    color: 'text-indigo-400'
  }
];

export const STATS: Stat[] = [
  { value: '11-13', label: 'Klassenstufen abgedeckt' },
  { value: 'FOS/BOS', label: 'Spezialisiert auf Schulart' },
  { value: '0-15', label: 'Offizielles Punktesystem' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Julian S.',
    role: 'FOS 12. Klasse (Technik)',
    content: 'Die App hat mir genau gezeigt, welche Punkte ich im Fachabitur brauche. Viel besser als Excel Tabellen.',
    initials: 'JS'
  },
  {
    name: 'Lisa M.',
    role: 'BOS 13. Klasse (Wirtschaft)',
    content: 'Endlich eine App, die das 15-Punkte System richtig versteht und meine Seminararbeit mit einberechnet.',
    initials: 'LM'
  },
  {
    name: 'Tom H.',
    role: 'FOS 11. Klasse',
    content: 'Super für den Überblick über die Praktikumsnoten (fpA). Hat mir sehr geholfen, mein Ziel nicht aus den Augen zu verlieren.',
    initials: 'TH'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'Ist die App kostenlos?',
    answer: 'Es gibt eine kostenlose Web-Version für den Browser, mit der du einfach deine Noten eintragen kannst. Die nativen Apps für iOS und Android mit allen Spezial-Features (Abi-Rechner, Sync, etc.) gibt es im Store.'
  },
  {
    question: 'Kann ich normale Noten (1-6) eintragen?',
    answer: 'Nein, die App ist speziell für die Oberstufe (FOS/BOS) konzipiert und arbeitet ausschließlich mit dem 0-15 Punkte System. Dein Schnitt wird aber natürlich als Note (z.B. 2,3) angezeigt.'
  },
  {
    question: 'Für welche Klassen ist die App?',
    answer: 'Wir fokussieren uns komplett auf die FOS und BOS, also die Jahrgangsstufen 11, 12 und 13.'
  },
  {
    question: 'Werden meine Daten gespeichert?',
    answer: 'In der Web-Version lokal auf deinem Gerät. In der App nutzen wir verschlüsselte Cloud-Server in Deutschland, damit du deine Noten nicht verlierst, wenn du das Handy wechselst.'
  }
];

export const PRICING: PricingTier[] = [
  {
    name: 'Starter',
    price: 'Kostenlos',
    description: 'Browser-Variante des Notenrechners für ein Schuljahr.',
    features: [
      'Für 1 Schuljahr gedacht',
      'Nur im Browser nutzbar',
      'Auch als PWA auf Smartphone nutzbar',
      'Basis Noteneintragung',
      'Einfache Schnittberechnung',
    ],
    recommended: false
  },
  {
    name: 'Advanced',
    price: '6,99€',
    description: 'Perfekt für FOS / BOS Schüler mit Abi-Rechner und Cloud Sync.',
    features: [
      '14 Tage kostenlos testen',
      'Nutzung via iOS & Android App',
      'Abi- & Abschlussberechnung',
      'Seminararbeit & Fachreferat',
      'Praktikumsnoten Verwaltung',
      'FOS/BOS Support (11.-13. Klasse)',
      'Unterstützt mehrere Schuljahre',
      'PDF Export in Zeugnisformat',
      'Offline-Modus',
      'Standard Support'
    ],
    recommended: true
  },
  {
    name: 'Pro',
    price: '14,99€',
    description: 'Alle Notenrechner-Features plus Profi-Tools.',
    features: [
      '14 Tage kostenlos testen',
      'Alles aus Advanced',
      'Was-wäre-wenn Simulator',
      'Erweiterte Statistiken (Bald)',
      'Export in mehrere Dateiformate',
      'Priorisierter Support'
    ],
    recommended: false
  }
];

export const HELP_CATEGORIES: HelpCategory[] = [
  {
    title: 'Erste Schritte',
    description: 'Setup, Noten erfassen und Erinnerungen.',
    icon: Zap,
    slug: 'steps'
  },
  {
    title: 'Berechnungen',
    description: 'Gewichtungen, Gesamt- und Fachschnitte.',
    icon: Calculator,
    slug: 'calc'
  },
  {
    title: 'Prüfungen & Abschluss',
    description: 'BayFOBOSO, Seminarfach und Bestehen.',
    icon: GraduationCap,
    slug: 'exams'
  },
  {
    title: 'Funktionen',
    description: 'Offline, Insights, Gruppen & mehr.',
    icon: User,
    slug: 'special'
  }
];

export const HELP_ARTICLES: HelpArticle[] = [
  {
    title: 'Erste Schritte & Setup',
    slug: 'setup',
    category: 'steps',
    views: 1200,
    lastUpdated: 'Feb 2025',
    content: `
      <p>Schulart und Jahrgang festlegen, Fächer und Prüfungsfächer einrichten und die Übersicht anpassen.</p>
      <ul>
        <li>Nutze Onboarding oder Einstellungen ▸ Schuljahr für Schulart, Jahrgang und Fächer.</li>
        <li>Prüfungsfächer wählst du im Abschnitt „Prüfungsfächer“.</li>
        <li>Passe die Übersicht über Sortierung (Notenschnitt, Name, eigene Reihenfolge) an.</li>
      </ul>
    `
  },
  {
    title: 'Noten erfassen & verknüpfen',
    slug: 'grades',
    category: 'steps',
    views: 1100,
    lastUpdated: 'Feb 2025',
    content: `
      <p>Leistungen mit Art und Halbjahr anlegen, mit Prüfungen verknüpfen und die Darstellung steuern.</p>
      <ul>
        <li>Füge Noten in der Fachansicht oder im Fach-Detail hinzu.</li>
        <li>Wähle Art (Schulaufgabe, Kurzarbeit, mündlich), Halbjahr und optional eine Verknüpfung zu einer Prüfung.</li>
        <li>Nutze die Tabellen-Ansicht oder kompakten Modus unter Darstellung & Animationen.</li>
      </ul>
    `
  },
  {
    title: 'Hausaufgaben & Erinnerungen',
    slug: 'homework',
    category: 'steps',
    views: 1050,
    lastUpdated: 'Feb 2025',
    content: `
      <p>Aufgabenlisten nutzen, Erinnerungszeit ändern und Mitteilungen snoozen oder erledigen.</p>
      <ul>
        <li>Hausaufgaben und Klausuren über die Toolbar-Buttons anlegen.</li>
        <li>Erinnerungen und Uhrzeit unter Einstellungen ▸ Hausaufgaben-Erinnerung anpassen.</li>
        <li>Benachrichtigungen snoozen oder direkt als erledigt markieren.</li>
      </ul>
    `
  },
  {
    title: 'Gewichtungen & Durchschnitte',
    slug: 'calc',
    category: 'calc',
    views: 1400,
    lastUpdated: 'Feb 2025',
    content: `
      <p>Berechnung von Fach- und Gesamtschnitt, Wahlfächer und Halbjahresfilter.</p>
      <h3>Fach-Durchschnitt</h3>
      <ul>
        <li><strong>Hauptfach:</strong> Schulaufgaben doppelt, Kurzarbeiten/mündlich einfach.</li>
        <li><strong>Nebenfach:</strong> Kurzarbeiten doppelt, mündlich/Exen einfach.</li>
        <li><strong>Wahlfach:</strong> Im Fach-Detail sichtbar, zählt nicht in den Gesamt-Durchschnitt.</li>
      </ul>
      <h3>Gesamtdurchschnitt & Insights</h3>
      <ul>
        <li>Alle Noten pro Fach nach obiger Gewichtung zusammengeführt.</li>
        <li>Fachreferat zählt als eigenes Fach, Praktikum (FOS) als eigenes Fach.</li>
        <li>Halbjahres-Filter berücksichtigt nur Noten des gewählten Halbjahres.</li>
      </ul>
    `
  },
  {
    title: 'Prüfungen nach BayFOBOSO',
    slug: 'exams',
    category: 'exams',
    views: 1350,
    lastUpdated: 'Feb 2025',
    content: `
      <p>Gewichtungen von schriftlich/mündlich, Prüfungsdurchschnitt und Schwächenregel.</p>
      <ul>
        <li>FOS 12: Deutsch, Englisch, Mathe, Profilfach je 3×. BOS 12/FOS/BOS 13: vier Prüfungen je 2×.</li>
        <li>Schriftliche Teile zählen doppelt so stark wie mündliche.</li>
        <li>FOS/BOS 12: max. zwei Prüfungen unter 4 Punkten, 0 Punkte zählen doppelt als „schwach“.</li>
        <li>FOS/BOS 13: Keine 0-Punkte-Prüfung; max. zwei Prüfungen dürfen 1–3 Punkte haben.</li>
        <li>Prüfungsdurchschnitt muss mindestens 4,0 sein; App markiert mündliche Prüfungen.</li>
      </ul>
    `
  },
  {
    title: 'Seminarfach nach FOBOSO',
    slug: 'seminar',
    category: 'exams',
    views: 950,
    lastUpdated: 'Feb 2025',
    content: `
      <p>Aufbau, Termine und Bewertung (2× Seminararbeit, 0-Punkte-Regel) mit App-Unterstützung.</p>
      <ul>
        <li>Blockphase nach Fachabiturprüfung (mind. 60 betreute Stunden); Themen bis Ende der Blockphase festlegen.</li>
        <li>Bewertung: individuelle Leistung und Präsentation einfach, Seminararbeit doppelt; 0 Punkte in einer Teilleistung → Seminar 0 Punkte, keine Zulassung.</li>
        <li>Abgabe: Dienstag der zweiten Unterrichtswoche; Präsentation und Diskussion danach.</li>
        <li>In der App: Abschluss ▸ Seminarfach für Thema, Termine, Teilnoten; doppelte Wertung und 0-Punkte-Regel werden berücksichtigt.</li>
      </ul>
    `
  },
  {
    title: 'Bestehensregeln & Punkte',
    slug: 'pass',
    category: 'pass',
    views: 1250,
    lastUpdated: 'Feb 2025',
    content: `
      <p>Grenzwerte für FOS/BOS 12/13, 0-Punkte-Regel und Abschlussnote richtig lesen.</p>
      <ul>
        <li><strong>FOS 12:</strong> 25 HJE + 2 Praxisleistungen + Fachreferat; vier Prüfungen je 3×; max. zwei Prüfungen unter 4 (0 Punkte doppelt); min. 200/240 Punkte je nach schwachen Prüfungen; Abschlussnote ≥ 4,0.</li>
        <li><strong>BOS 12:</strong> 17 HJE + Fachreferat; vier Prüfungen je 2×; max. zwei Prüfungen unter 4 (0 Punkte doppelt); min. 130/156 Punkte; Abschlussnote ≥ 4,0.</li>
        <li><strong>FOS/BOS 13:</strong> 16 HJE + Seminarfach (doppelt) + vier Prüfungen je 2×; keine 0-Punkte-Prüfung; max. zwei Prüfungen mit 1–3 Punkten; Schwellen 130/156 Punkte, mit zweiter Fremdsprache Max. 420 Punkte, Schwellen 140/168; Abschlussnote ≥ 4,0.</li>
        <li><strong>In der App:</strong> Prüft Punktesumme, Prüfungsdurchschnitt (≥ 4,0), Fachreferat, Praxisnoten, Seminarfach. Zweite Fremdsprache bitte manuell berücksichtigen.</li>
      </ul>
    `
  },
  {
    title: 'Offline, Sync & Schuljahreswechsel',
    slug: 'offline',
    category: 'special',
    views: 980,
    lastUpdated: 'Feb 2025',
    content: `
      <p>Offline-Modus verwenden, Synchronisation verstehen und ein neues Schuljahr anlegen.</p>
      <ul>
        <li>Wenn du zuletzt vor max. 3 Tagen online warst, kannst du mit dem letzten Stand offline weiterarbeiten.</li>
        <li>Aktivieren über Einstellungen ▸ Offline-Modus oder Hinweis bei fehlender Verbindung; Änderungen werden beim nächsten Online-Start synchronisiert.</li>
        <li>Ab Pfingstferien (Jahrgang 12) fragt die App nach dem neuen Schuljahr; Schuljahre jederzeit unter Einstellungen ▸ Schuljahr wechseln oder neu erstellen.</li>
      </ul>
    `
  },
  {
    title: 'Insights & Darstellung',
    slug: 'insights',
    category: 'special',
    views: 870,
    lastUpdated: 'Feb 2025',
    content: `
      <p>Trends lesen, nach Halbjahr oder Fachtyp filtern und Animationen steuern.</p>
      <ul>
        <li>Tab „Insights“ zeigt Trends, Schnittentwicklung und Hotspots.</li>
        <li>Filter nach Halbjahr oder Fachtypen, um Schwachstellen zu finden.</li>
        <li>Unter Darstellung & Animationen Animationen deaktivieren oder Ferien-Hinweis umschalten.</li>
      </ul>
    `
  },
  {
    title: 'Gruppen & Teilen',
    slug: 'groups',
    category: 'special',
    views: 820,
    lastUpdated: 'Feb 2025',
    content: `
      <p>Gruppe erstellen oder per Code beitreten und erfahren, was synchronisiert wird.</p>
      <ul>
        <li>Einstellungen ▸ Gruppen: Gruppe anlegen oder mit Code beitreten.</li>
        <li>Gruppen-Hausaufgaben und -Termine erscheinen automatisch in deiner Übersicht.</li>
        <li>Erinnerungen und Erledigt-Status werden pro Nutzer gespeichert.</li>
      </ul>
    `
  },
  {
    title: 'FAQ & schnelle Antworten',
    slug: 'faq',
    category: 'faq',
    views: 1500,
    lastUpdated: 'Feb 2025',
    content: `
      <p>Kurzantworten zu Durchschnitt, Offline-Modus, Sortierung und Erinnerungen.</p>
      <ul>
        <li>Kein Durchschnitt sichtbar? Prüfe, ob Noten erfasst sind und das Fach kein Wahlfach ist.</li>
        <li>Offline-Modus: Bis 3 Tage nach letztem Online-Stand nutzbar; aktivierbar in Einstellungen.</li>
        <li>Halbjahre/Fächer sortieren: über „Sortieren“ oder Drag & Drop im eigenen Sortiermodus.</li>
        <li>Hausaufgaben-Erinnerung: Uhrzeit unter Einstellungen ▸ Hausaufgaben-Erinnerung ändern.</li>
        <li>Daten teilen: Gruppen in Einstellungen ▸ Gruppen anlegen oder mit Code beitreten.</li>
        <li>Ferien-Hinweis: zeigt Ferien in Bayern, die binnen 7 Tagen starten; unter Darstellung & Animationen schaltbar.</li>
      </ul>
    `
  }
];
