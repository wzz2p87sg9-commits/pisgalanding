"use client";

import { useState, useEffect, createContext, useContext } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Video,
  Cpu,
  DollarSign,
  Shield,
  Trophy,
  Menu,
  X,
  Apple,
  Play,
  Mail,
  Clock,
  ChevronDown,
} from "lucide-react";

// Traductions
const translations: Record<string, Record<string, string>> = {
  fr: {
    nav: {
      home: "Accueil",
      features: "Fonctionnalités",
      shop: "Boutique",
      contact: "Contact",
      download: "Télécharger",
    },
    hero: {
      title: "Transforme ta",
      titleHighlight: "sueur",
      titleEnd: "en argent",
      subtitle:
        "Relève des défis sportifs, fait valider tes performances par notre IA et gagne des récompenses réelles.",
      appStore: "Télécharger sur",
      googlePlay: "Disponible sur",
    },
    phone: {
      releaseDate: "Sortie prévue",
      date: "01 juin 2026",
      timeRemaining: "Temps restant",
      days: "j",
      hours: "h",
      minutes: "m",
      seconds: "s",
      emailPlaceholder: "Ton email",
      notifyButton: "Être prévenu",
      confirmed: "Inscription confirmée !",
      notifyText: "Tu seras prévenu dès la sortie",
    },
    tech: {
      title: "La Technologie",
      subtitle:
        "Une expérience révolutionnaire pour transformer le sport en récompenses",
      aiTitle: "IA Anti-Triche",
      aiDesc:
        "Notre intelligence artificielle analyse tes mouvements en temps réel pour garantir l'authenticité de chaque performance. Aucune triche possible.",
      gainsTitle: "Gains Réels",
      gainsDesc:
        "Gagne de l'argent réel ou utilise tes points dans notre boutique intégrée. Cashout direct ou achats de produits exclusifs.",
      rankingTitle: "Classement",
      rankingDesc:
        "Affronte les autres utilisateurs dans des classements compétitifs. Monte dans les rangs et deviens le champion.",
    },
    how: {
      title: "Comment ça marche",
      subtitle:
        "En 3 étapes simples, transforme ton entraînement en récompenses",
      step1Title: "Filme-toi",
      step1Desc:
        "Enregistre ta performance sportive directement depuis l'application. Choisis parmi des centaines de défis disponibles.",
      step2Title: "IA Valide",
      step2Desc:
        "Notre intelligence artificielle analyse automatiquement tes mouvements en temps réel pour valider ta performance.",
      step3Title: "Gagne",
      step3Desc:
        "Reçois tes récompenses instantanément : argent réel ou points pour la boutique. Plus tu t'entraînes, plus tu gagnes.",
    },
    footer: {
      tagline: "Transforme ta sueur en argent. Rejoins la révolution du sport rémunéré.",
      nav: "Navigation",
      legal: "Légal",
      contact: "Contact",
      conditions: "Conditions",
      privacy: "Confidentialité",
      terms: "CGU",
      copyright: "Tous droits réservés.",
    },
  },
  en: {
    nav: {
      home: "Home",
      features: "Features",
      shop: "Shop",
      contact: "Contact",
      download: "Download",
    },
    hero: {
      title: "Turn your",
      titleHighlight: "sweat",
      titleEnd: "into money",
      subtitle:
        "Take on sports challenges, get your performances validated by our AI and earn real rewards.",
      appStore: "Download on",
      googlePlay: "Get it on",
    },
    phone: {
      releaseDate: "Release date",
      date: "June 1, 2026",
      timeRemaining: "Time remaining",
      days: "d",
      hours: "h",
      minutes: "m",
      seconds: "s",
      emailPlaceholder: "Your email",
      notifyButton: "Get notified",
      confirmed: "Registration confirmed!",
      notifyText: "You'll be notified on release",
    },
    tech: {
      title: "The Technology",
      subtitle: "A revolutionary experience to turn sports into rewards",
      aiTitle: "Anti-Cheat AI",
      aiDesc:
        "Our artificial intelligence analyzes your movements in real-time to guarantee the authenticity of every performance. No cheating possible.",
      gainsTitle: "Real Gains",
      gainsDesc:
        "Earn real money or use your points in our integrated shop. Direct cashout or exclusive product purchases.",
      rankingTitle: "Rankings",
      rankingDesc:
        "Compete against other users in competitive rankings. Climb the ranks and become the champion.",
    },
    how: {
      title: "How it works",
      subtitle: "In 3 simple steps, turn your training into rewards",
      step1Title: "Film yourself",
      step1Desc:
        "Record your sports performance directly from the app. Choose from hundreds of available challenges.",
      step2Title: "AI Validates",
      step2Desc:
        "Our artificial intelligence automatically analyzes your movements in real-time to validate your performance.",
      step3Title: "Earn",
      step3Desc:
        "Receive your rewards instantly: real money or shop points. The more you train, the more you earn.",
    },
    footer: {
      tagline: "Turn your sweat into money. Join the paid sports revolution.",
      nav: "Navigation",
      legal: "Legal",
      contact: "Contact",
      conditions: "Terms",
      privacy: "Privacy",
      terms: "Terms of Service",
      copyright: "All rights reserved.",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      features: "Características",
      shop: "Tienda",
      contact: "Contacto",
      download: "Descargar",
    },
    hero: {
      title: "Convierte tu",
      titleHighlight: "sudor",
      titleEnd: "en dinero",
      subtitle:
        "Acepta desafíos deportivos, haz que nuestra IA valide tus actuaciones y gana recompensas reales.",
      appStore: "Descargar en",
      googlePlay: "Disponible en",
    },
    phone: {
      releaseDate: "Fecha de lanzamiento",
      date: "1 de junio de 2026",
      timeRemaining: "Tiempo restante",
      days: "d",
      hours: "h",
      minutes: "m",
      seconds: "s",
      emailPlaceholder: "Tu email",
      notifyButton: "Ser notificado",
      confirmed: "¡Registro confirmado!",
      notifyText: "Serás notificado en el lanzamiento",
    },
    tech: {
      title: "La Tecnología",
      subtitle: "Una experiencia revolucionaria para convertir el deporte en recompensas",
      aiTitle: "IA Anti-Trampa",
      aiDesc:
        "Nuestra inteligencia artificial analiza tus movimientos en tiempo real para garantizar la autenticidad de cada actuación. Sin trampas posibles.",
      gainsTitle: "Ganancias Reales",
      gainsDesc:
        "Gana dinero real o usa tus puntos en nuestra tienda integrada. Retiro directo o compra de productos exclusivos.",
      rankingTitle: "Clasificación",
      rankingDesc:
        "Enfréntate a otros usuarios en clasificaciones competitivas. Sube de rango y conviértete en el campeón.",
    },
    how: {
      title: "Cómo funciona",
      subtitle: "En 3 pasos simples, convierte tu entrenamiento en recompensas",
      step1Title: "Grábate",
      step1Desc:
        "Graba tu actuación deportiva directamente desde la aplicación. Elige entre cientos de desafíos disponibles.",
      step2Title: "IA Valida",
      step2Desc:
        "Nuestra inteligencia artificial analiza automáticamente tus movimientos en tiempo real para validar tu actuación.",
      step3Title: "Gana",
      step3Desc:
        "Recibe tus recompensas al instante: dinero real o puntos para la tienda. Cuanto más entrenes, más ganas.",
    },
    footer: {
      tagline: "Convierte tu sudor en dinero. Únete a la revolución del deporte remunerado.",
      nav: "Navegación",
      legal: "Legal",
      contact: "Contacto",
      conditions: "Condiciones",
      privacy: "Privacidad",
      terms: "Términos",
      copyright: "Todos los derechos reservados.",
    },
  },
  de: {
    nav: {
      home: "Startseite",
      features: "Funktionen",
      shop: "Shop",
      contact: "Kontakt",
      download: "Herunterladen",
    },
    hero: {
      title: "Verwandle deinen",
      titleHighlight: "Schweiß",
      titleEnd: "in Geld",
      subtitle:
        "Nimm Sportherausforderungen an, lass deine Leistungen von unserer KI validieren und verdiene echte Belohnungen.",
      appStore: "Laden Sie herunter",
      googlePlay: "Erhältlich bei",
    },
    phone: {
      releaseDate: "Veröffentlichung",
      date: "1. Juni 2026",
      timeRemaining: "Verbleibende Zeit",
      days: "T",
      hours: "Std",
      minutes: "Min",
      seconds: "Sek",
      emailPlaceholder: "Deine E-Mail",
      notifyButton: "Benachrichtigt werden",
      confirmed: "Registrierung bestätigt!",
      notifyText: "Du wirst bei Veröffentlichung benachrichtigt",
    },
    tech: {
      title: "Die Technologie",
      subtitle: "Ein revolutionäres Erlebnis, um Sport in Belohnungen zu verwandeln",
      aiTitle: "Anti-Betrug KI",
      aiDesc:
        "Unsere künstliche Intelligenz analysiert deine Bewegungen in Echtzeit, um die Authentizität jeder Leistung zu gewährleisten. Kein Betrug möglich.",
      gainsTitle: "Echte Gewinne",
      gainsDesc:
        "Verdiene echtes Geld oder nutze deine Punkte in unserem integrierten Shop. Direkter Auszahlung oder exklusive Produktkäufe.",
      rankingTitle: "Rangliste",
      rankingDesc:
        "Tritt gegen andere Nutzer in wettbewerbsfähigen Ranglisten an. Steige in den Rängen auf und werde der Champion.",
    },
    how: {
      title: "Wie es funktioniert",
      subtitle: "In 3 einfachen Schritten verwandle dein Training in Belohnungen",
      step1Title: "Filme dich",
      step1Desc:
        "Nimm deine Sportleistung direkt in der App auf. Wähle aus Hunderten von verfügbaren Herausforderungen.",
      step2Title: "KI Validiert",
      step2Desc:
        "Unsere künstliche Intelligenz analysiert automatisch deine Bewegungen in Echtzeit, um deine Leistung zu validieren.",
      step3Title: "Verdiene",
      step3Desc:
        "Erhalte deine Belohnungen sofort: echtes Geld oder Shop-Punkte. Je mehr du trainierst, desto mehr verdienst du.",
    },
    footer: {
      tagline: "Verwandle deinen Schweiß in Geld. Tritt der bezahlten Sportrevolution bei.",
      nav: "Navigation",
      legal: "Rechtliches",
      contact: "Kontakt",
      conditions: "Bedingungen",
      privacy: "Datenschutz",
      terms: "AGB",
      copyright: "Alle Rechte vorbehalten.",
    },
  },
  it: {
    nav: {
      home: "Home",
      features: "Funzionalità",
      shop: "Negozio",
      contact: "Contatto",
      download: "Scarica",
    },
    hero: {
      title: "Trasforma il tuo",
      titleHighlight: "sudore",
      titleEnd: "in denaro",
      subtitle:
        "Affronta sfide sportive, fai validare le tue performance dalla nostra IA e guadagna ricompense reali.",
      appStore: "Scarica su",
      googlePlay: "Disponibile su",
    },
    phone: {
      releaseDate: "Data di uscita",
      date: "1 giugno 2026",
      timeRemaining: "Tempo rimanente",
      days: "g",
      hours: "h",
      minutes: "m",
      seconds: "s",
      emailPlaceholder: "La tua email",
      notifyButton: "Essere avvisato",
      confirmed: "Registrazione confermata!",
      notifyText: "Sarai avvisato all'uscita",
    },
    tech: {
      title: "La Tecnologia",
      subtitle: "Un'esperienza rivoluzionaria per trasformare lo sport in ricompense",
      aiTitle: "IA Anti-Truffa",
      aiDesc:
        "La nostra intelligenza artificiale analizza i tuoi movimenti in tempo reale per garantire l'autenticità di ogni performance. Nessun imbroglio possibile.",
      gainsTitle: "Guadagni Reali",
      gainsDesc:
        "Guadagna denaro reale o usa i tuoi punti nel nostro negozio integrato. Prelievo diretto o acquisto di prodotti esclusivi.",
      rankingTitle: "Classifica",
      rankingDesc:
        "Affronta altri utenti in classifiche competitive. Sali di rango e diventa il campione.",
    },
    how: {
      title: "Come funziona",
      subtitle: "In 3 semplici passaggi, trasforma il tuo allenamento in ricompense",
      step1Title: "Filmati",
      step1Desc:
        "Registra la tua performance sportiva direttamente dall'app. Scegli tra centinaia di sfide disponibili.",
      step2Title: "IA Valida",
      step2Desc:
        "La nostra intelligenza artificiale analizza automaticamente i tuoi movimenti in tempo reale per validare la tua performance.",
      step3Title: "Guadagna",
      step3Desc:
        "Ricevi le tue ricompense istantaneamente: denaro reale o punti per il negozio. Più ti alleni, più guadagni.",
    },
    footer: {
      tagline: "Trasforma il tuo sudore in denaro. Unisciti alla rivoluzione dello sport retribuito.",
      nav: "Navigazione",
      legal: "Legale",
      contact: "Contatto",
      conditions: "Condizioni",
      privacy: "Privacy",
      terms: "Termini",
      copyright: "Tutti i diritti riservati.",
    },
  },
  pt: {
    nav: {
      home: "Início",
      features: "Funcionalidades",
      shop: "Loja",
      contact: "Contato",
      download: "Baixar",
    },
    hero: {
      title: "Transforme seu",
      titleHighlight: "suor",
      titleEnd: "em dinheiro",
      subtitle:
        "Aceite desafios esportivos, faça nossa IA validar suas performances e ganhe recompensas reais.",
      appStore: "Baixar na",
      googlePlay: "Disponível no",
    },
    phone: {
      releaseDate: "Data de lançamento",
      date: "1 de junho de 2026",
      timeRemaining: "Tempo restante",
      days: "d",
      hours: "h",
      minutes: "m",
      seconds: "s",
      emailPlaceholder: "Seu email",
      notifyButton: "Ser notificado",
      confirmed: "Registro confirmado!",
      notifyText: "Você será notificado no lançamento",
    },
    tech: {
      title: "A Tecnologia",
      subtitle: "Uma experiência revolucionária para transformar esportes em recompensas",
      aiTitle: "IA Anti-Trapaça",
      aiDesc:
        "Nossa inteligência artificial analisa seus movimentos em tempo real para garantir a autenticidade de cada performance. Nenhuma trapaça possível.",
      gainsTitle: "Ganhos Reais",
      gainsDesc:
        "Ganhe dinheiro real ou use seus pontos em nossa loja integrada. Saque direto ou compra de produtos exclusivos.",
      rankingTitle: "Classificação",
      rankingDesc:
        "Enfrente outros usuários em classificações competitivas. Suba de posição e torne-se o campeão.",
    },
    how: {
      title: "Como funciona",
      subtitle: "Em 3 passos simples, transforme seu treino em recompensas",
      step1Title: "Filme-se",
      step1Desc:
        "Grave sua performance esportiva diretamente do aplicativo. Escolha entre centenas de desafios disponíveis.",
      step2Title: "IA Valida",
      step2Desc:
        "Nossa inteligência artificial analisa automaticamente seus movimentos em tempo real para validar sua performance.",
      step3Title: "Ganhe",
      step3Desc:
        "Receba suas recompensas instantaneamente: dinheiro real ou pontos para a loja. Quanto mais você treina, mais você ganha.",
    },
    footer: {
      tagline: "Transforme seu suor em dinheiro. Junte-se à revolução do esporte remunerado.",
      nav: "Navegação",
      legal: "Legal",
      contact: "Contato",
      conditions: "Condições",
      privacy: "Privacidade",
      terms: "Termos",
      copyright: "Todos os direitos reservados.",
    },
  },
};

// Contexte de langue
type LanguageContextType = {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

// Hook pour utiliser les traductions
function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}

// Provider de langue
function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState("fr");

  const t = (key: string): string => {
    const keys = key.split(".");
    let value: unknown = translations[language];
    for (const k of keys) {
      if (typeof value === "object" && value !== null && k in value) {
        value = (value as Record<string, unknown>)[k];
      } else {
        return key;
      }
    }
    return typeof value === "string" ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Composant Language Selector
function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: "fr", name: "Français", flag: "🇫🇷" },
    { code: "en", name: "English", flag: "🇬🇧" },
    { code: "es", name: "Español", flag: "🇪🇸" },
    { code: "de", name: "Deutsch", flag: "🇩🇪" },
    { code: "it", name: "Italiano", flag: "🇮🇹" },
    { code: "pt", name: "Português", flag: "🇵🇹" },
  ];

  const selectedLang = languages.find((l) => l.code === language) || languages[0];

  const handleLanguageSelect = (lang: typeof languages[0]) => {
    setLanguage(lang.code);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800/50 hover:bg-gray-800 border border-gray-700 transition-colors"
      >
        <span className="text-lg">{selectedLang.flag}</span>
        <ChevronDown
          className={`w-4 h-4 text-gray-300 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </motion.button>

      {isOpen && (
        <>
          {/* Overlay pour fermer en cliquant à l'extérieur */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          ></div>
          {/* Menu déroulant */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-20 overflow-hidden"
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageSelect(lang)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-700 transition-colors ${
                  selectedLang.code === lang.code
                    ? "bg-gray-700/50 text-green-400"
                    : "text-gray-300"
                }`}
              >
                <span className="text-xl">{lang.flag}</span>
                <span className="text-sm font-medium">{lang.name}</span>
                {selectedLang.code === lang.code && (
                  <span className="ml-auto text-green-400">✓</span>
                )}
              </button>
            ))}
          </motion.div>
        </>
      )}
    </div>
  );
}

// Composant Navbar
function Navbar() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-shrink-0"
          >
            <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
              My Challenge
            </span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <a
              href="#accueil"
              className="text-gray-300 hover:text-green-400 transition-colors"
            >
              {t("nav.home")}
            </a>
            <a
              href="#fonctionnalites"
              className="text-gray-300 hover:text-green-400 transition-colors"
            >
              {t("nav.features")}
            </a>
            <a
              href="#boutique"
              className="text-gray-300 hover:text-green-400 transition-colors"
            >
              {t("nav.shop")}
            </a>
            <a
              href="#contact"
              className="text-gray-300 hover:text-green-400 transition-colors"
            >
              {t("nav.contact")}
            </a>
            <LanguageSelector />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all"
            >
              {t("nav.download")}
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <LanguageSelector />
            <button
              className="text-gray-300"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-4 space-y-4"
          >
            <a
              href="#accueil"
              className="block text-gray-300 hover:text-green-400 transition-colors"
            >
              {t("nav.home")}
            </a>
            <a
              href="#fonctionnalites"
              className="block text-gray-300 hover:text-green-400 transition-colors"
            >
              {t("nav.features")}
            </a>
            <a
              href="#boutique"
              className="block text-gray-300 hover:text-green-400 transition-colors"
            >
              {t("nav.shop")}
            </a>
            <a
              href="#contact"
              className="block text-gray-300 hover:text-green-400 transition-colors"
            >
              {t("nav.contact")}
            </a>
            <button className="w-full px-6 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full font-semibold">
              {t("nav.download")}
            </button>
          </motion.div>
        )}
      </div>
    </nav>
  );
}

// Composant Phone Mockup avec compte à rebours et formulaire
function PhoneMockup() {
  const { t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Date finale : 01/06/2026
    const targetDate = new Date("2026-06-01T00:00:00");

    const updateCountdown = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      // Ici vous pouvez ajouter la logique pour envoyer l'email
      console.log("Email enregistré:", email);
    }
  };

  return (
    <motion.div
      animate={{
        y: [0, -20, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="relative mx-auto w-64 h-[500px] bg-gray-800 rounded-[3rem] p-4 shadow-2xl border-4 border-gray-700"
    >
      {/* Screen Content */}
      <div className="w-full h-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-[2rem] p-4 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="text-center mb-4">
          <h3 className="text-white font-bold text-sm mb-0.5">{t("phone.releaseDate")}</h3>
          <p className="text-gray-400 text-[10px]">{t("phone.date")}</p>
        </div>

        {/* Countdown */}
        <div className="flex-1 flex flex-col items-center justify-center mb-6">
          <div className="flex items-center gap-1.5 mb-3">
            <Clock className="w-3.5 h-3.5 text-green-400" />
            <span className="text-gray-400 text-[10px]">{t("phone.timeRemaining")}</span>
          </div>

          <div className="flex flex-col gap-2 items-center justify-center w-full">
            {/* First Row: Days and Hours */}
            <div className="flex gap-2 items-center justify-center">
              {/* Days */}
              <motion.div
                key={timeLeft.days}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-gray-800 rounded-md px-1.5 py-1 text-center border border-gray-700"
              >
                <div className="text-base font-bold text-green-400 leading-none">
                  {String(timeLeft.days).padStart(2, "0")}
                </div>
                <div className="text-[8px] text-gray-500 leading-none mt-0.5">{t("phone.days")}</div>
              </motion.div>

              {/* Separator */}
              <div className="text-gray-500 text-xs">:</div>

              {/* Hours */}
              <motion.div
                key={timeLeft.hours}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-gray-800 rounded-md px-1.5 py-1 text-center border border-gray-700"
              >
                <div className="text-base font-bold text-blue-400 leading-none">
                  {String(timeLeft.hours).padStart(2, "0")}
                </div>
                <div className="text-[8px] text-gray-500 leading-none mt-0.5">{t("phone.hours")}</div>
              </motion.div>
            </div>

            {/* Second Row: Minutes and Seconds */}
            <div className="flex gap-2 items-center justify-center">
              {/* Minutes */}
              <motion.div
                key={timeLeft.minutes}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-gray-800 rounded-md px-1.5 py-1 text-center border border-gray-700"
              >
                <div className="text-base font-bold text-purple-400 leading-none">
                  {String(timeLeft.minutes).padStart(2, "0")}
                </div>
                <div className="text-[8px] text-gray-500 leading-none mt-0.5">{t("phone.minutes")}</div>
              </motion.div>

              {/* Separator */}
              <div className="text-gray-500 text-xs">:</div>

              {/* Seconds */}
              <motion.div
                key={timeLeft.seconds}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-gray-800 rounded-md px-1.5 py-1 text-center border border-gray-700"
              >
                <div className="text-base font-bold text-yellow-400 leading-none">
                  {String(timeLeft.seconds).padStart(2, "0")}
                </div>
                <div className="text-[8px] text-gray-500 leading-none mt-0.5">{t("phone.seconds")}</div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Email Form */}
        <div className="mt-auto">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("phone.emailPlaceholder")}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                  required
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-2.5 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-green-500/50 transition-all"
              >
                {t("phone.notifyButton")}
              </motion.button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-4"
            >
              <div className="w-12 h-12 mx-auto mb-3 bg-green-500/20 rounded-full flex items-center justify-center">
                <Mail className="w-6 h-6 text-green-400" />
              </div>
              <p className="text-green-400 text-sm font-semibold mb-1">
                {t("phone.confirmed")}
              </p>
              <p className="text-gray-400 text-xs">
                {t("phone.notifyText")}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// Composant Hero Section
function HeroSection() {
  const { t } = useLanguage();
  return (
    <section
      id="accueil"
      className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
            >
              {t("hero.title")}{" "}
              <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                {t("hero.titleHighlight")}
              </span>{" "}
              {t("hero.titleEnd")}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-gray-300 mb-8 leading-relaxed"
            >
              {t("hero.subtitle")}
            </motion.p>

            {/* App Store Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-3 px-6 py-4 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-100 transition-all"
              >
                <Apple size={24} />
                <div className="text-left">
                  <div className="text-xs">{t("hero.appStore")}</div>
                  <div className="text-lg font-bold">App Store</div>
                </div>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-3 px-6 py-4 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-100 transition-all"
              >
                <Play size={24} />
                <div className="text-left">
                  <div className="text-xs">{t("hero.googlePlay")}</div>
                  <div className="text-lg font-bold">Google Play</div>
                </div>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Content - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Composant Bento Grid Card
function BentoCard({
  icon: Icon,
  title,
  description,
  gradient,
  delay = 0,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      className={`relative p-8 rounded-2xl bg-gradient-to-br ${gradient} border border-gray-700/50 hover:border-gray-600 transition-all group overflow-hidden`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="relative z-10">
        <div className="mb-4 inline-block p-4 bg-white/10 rounded-xl backdrop-blur-sm">
          <Icon className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
        <p className="text-gray-300 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

// Section La Technologie
function TechnologySection() {
  const { t } = useLanguage();
  return (
    <section
      id="fonctionnalites"
      className="py-24 bg-gradient-to-b from-black via-gray-900 to-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t("tech.title")}
          </h2>
          <p className="text-xl text-gray-400">
            {t("tech.subtitle")}
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <BentoCard
            icon={Shield}
            title={t("tech.aiTitle")}
            description={t("tech.aiDesc")}
            gradient="from-green-500/20 to-green-600/10"
            delay={0}
          />
          <BentoCard
            icon={DollarSign}
            title={t("tech.gainsTitle")}
            description={t("tech.gainsDesc")}
            gradient="from-blue-500/20 to-blue-600/10"
            delay={0.2}
          />
          <BentoCard
            icon={Trophy}
            title={t("tech.rankingTitle")}
            description={t("tech.rankingDesc")}
            gradient="from-purple-500/20 to-purple-600/10"
            delay={0.4}
          />
        </div>
      </div>
    </section>
  );
}

// Composant Step Card
function StepCard({
  step,
  icon: Icon,
  title,
  description,
  delay = 0,
}: {
  step: number;
  icon: React.ElementType;
  title: string;
  description: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      className="text-center"
    >
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="inline-block mb-6 p-6 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-2xl border border-gray-700"
      >
        <Icon className="w-12 h-12 text-green-400" />
      </motion.div>
      <div className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold">
        {step}
      </div>
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-400 leading-relaxed max-w-sm mx-auto">
        {description}
      </p>
    </motion.div>
  );
}

// Section Comment ça marche
function HowItWorksSection() {
  const { t } = useLanguage();
  return (
    <section className="py-24 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t("how.title")}
          </h2>
          <p className="text-xl text-gray-400">
            {t("how.subtitle")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12">
          <StepCard
            step={1}
            icon={Video}
            title={t("how.step1Title")}
            description={t("how.step1Desc")}
            delay={0}
          />
          <StepCard
            step={2}
            icon={Cpu}
            title={t("how.step2Title")}
            description={t("how.step2Desc")}
            delay={0.2}
          />
          <StepCard
            step={3}
            icon={DollarSign}
            title={t("how.step3Title")}
            description={t("how.step3Desc")}
            delay={0.4}
          />
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  const { t } = useLanguage();
  return (
    <footer
      id="contact"
      className="bg-black border-t border-gray-800 py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent mb-4">
              My Challenge
            </h3>
            <p className="text-gray-400">
              {t("footer.tagline")}
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">{t("footer.nav")}</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#accueil" className="hover:text-green-400 transition-colors">
                  {t("nav.home")}
                </a>
              </li>
              <li>
                <a
                  href="#fonctionnalites"
                  className="hover:text-green-400 transition-colors"
                >
                  {t("nav.features")}
                </a>
              </li>
              <li>
                <a href="#boutique" className="hover:text-green-400 transition-colors">
                  {t("nav.shop")}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">{t("footer.legal")}</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link
                  href="/mentions-legales"
                  className="hover:text-green-400 transition-colors"
                >
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link
                  href="/cgu"
                  className="hover:text-green-400 transition-colors"
                >
                  CGU
                </Link>
              </li>
              <li>
                <Link
                  href="/conditions-financieres"
                  className="hover:text-green-400 transition-colors"
                >
                  Conditions financières
                </Link>
              </li>
              <li>
                <Link
                  href="/politique-confidentialite"
                  className="hover:text-green-400 transition-colors"
                >
                  Politique de confidentialité
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">{t("footer.contact")}</h4>
            <p className="text-gray-400 mb-4">contact@pisgaapp.com</p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-green-400 transition-colors"
              >
                Twitter
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-green-400 transition-colors"
              >
                Instagram
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-green-400 transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; 2024 My Challenge. {t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  );
}

// Composant principal
function HomeContent() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Navbar />
      <HeroSection />
      <TechnologySection />
      <HowItWorksSection />
      <Footer />
    </div>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <HomeContent />
    </LanguageProvider>
  );
}
