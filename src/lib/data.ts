export const SITE = {
  brand: "GABF GRAPHIKA",
  brandShort: "GABF",
  founder: "Fabius GNEDJI",
  role: "Fondateur & Directeur Artistique",
  tagline: "Design graphique & création de sites web IA.",
  email: "gabfgraphika@gmail.com",
  phoneDisplay: "+229 01 43 50 58 47",
  whatsappNumber: "2290143505847",
  whatsappUrl: "https://wa.me/2290143505847",
  instagramHandle: "@i_am_fabius",
  instagramUrl: "https://www.instagram.com/i_am_fabius",
  facebookHandle: "/fabius.gnedji",
  facebookUrl: "https://www.facebook.com/fabius.gnedji",
  location: "Abomey-Calavi, Bénin",
  availability: "Disponible pour nouveaux projets",
  education: "Génie Énergétique et Procédés — ENSGEP / UNSTIM",
  languages: "Français · Anglais · Fon",
  cvPath: "/cv/CV_GABF_Graphika.pdf",
  portraitPath: "/assets/ma_photo.jpg",
  logoPath: "/logo/logo_gabf.svg",
};

export function buildWhatsAppLink(message: string): string {
  return `${SITE.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export type GraphicCategory =
  | "flyers"
  | "packs"
  | "social"
  | "evenementiel"
  | "web";

export interface GraphicWork {
  id: string;
  title: string;
  category: GraphicCategory;
  categoryLabel: string;
  image: string;
  featured?: boolean;
  year?: string;
}

export const GRAPHIC_CATEGORIES: { id: "all" | GraphicCategory; label: string }[] = [
  { id: "all", label: "Tout" },
  { id: "flyers", label: "Flyers & affiches" },
  { id: "packs", label: "Packs & identité" },
  { id: "social", label: "Social & digital" },
  { id: "evenementiel", label: "Événementiel" },
  { id: "web", label: "Web & IA" },
];

export const GRAPHIC_WORKS: GraphicWork[] = [
  // Nouveaux visuels 2026 (ajoutés par Fabius)
  {
    id: "jmtp-enstp-2026",
    title: "Journées des Métiers des Travaux Publics — ENSTP",
    category: "evenementiel",
    categoryLabel: "Événementiel",
    image: "/assets/jmtp-enstp-2026.jpg",
    featured: true,
    year: "2026",
  },
  {
    id: "edukia-unstim-1",
    title: "Lancement EduKia × UNSTIM",
    category: "social",
    categoryLabel: "Social & digital",
    image: "/assets/edukia-unstim-1.jpg",
    featured: true,
    year: "2026",
  },
  {
    id: "depistage-cancer-sein-abpf",
    title: "Dépistage du Cancer du Sein — BSFE / ABPF",
    category: "evenementiel",
    categoryLabel: "Événementiel",
    image: "/assets/depistage-cancer-sein-abpf.jpg",
    featured: true,
    year: "2026",
  },
  {
    id: "journee-mentorat-ceec",
    title: "Journée de Mentorat — CEEC",
    category: "evenementiel",
    categoryLabel: "Événementiel",
    image: "/assets/journee-mentorat-ceec.jpg",
    year: "2026",
  },
  {
    id: "edukia-unstim-2",
    title: "EduKia × UNSTIM — Présentation App",
    category: "social",
    categoryLabel: "Social & digital",
    image: "/assets/edukia-unstim-2.jpg",
    year: "2026",
  },
  {
    id: "soutenance-ingenieur-ensgep",
    title: "Soutenance Ingénieur de Conception — ENSGEP",
    category: "flyers",
    categoryLabel: "Flyers & affiches",
    image: "/assets/soutenance-ingenieur-ensgep.jpg",
    year: "2026",
  },
  {
    id: "soutenance-licence-ensgep",
    title: "Soutenance Licence Professionnelle — ENSGEP",
    category: "flyers",
    categoryLabel: "Flyers & affiches",
    image: "/assets/soutenance-licence-ensgep.jpg",
    year: "2026",
  },

  // Sélection phare historique
  {
    id: "dev-web-mobile",
    title: "Développement web & mobile",
    category: "web",
    categoryLabel: "Web & IA",
    image: "/assets/pack_dev_web_mobile.jpg",
    featured: true,
    year: "2026",
  },
  {
    id: "annonce-soiree",
    title: "Annonce — soirée",
    category: "flyers",
    categoryLabel: "Flyers & affiches",
    image: "/assets/annonce.jpg",
    year: "2026",
  },
  {
    id: "pack-avemaria",
    title: "Pack Avemaria Shop",
    category: "packs",
    categoryLabel: "Packs & identité",
    image: "/assets/pack_special_avemaria_shop_by_gabf_v3.jpg",
    featured: true,
    year: "2026",
  },
  {
    id: "8-mars",
    title: "8 Mars — Journée des droits des femmes",
    category: "evenementiel",
    categoryLabel: "Événementiel",
    image: "/assets/8_MARS_FLYER.jpg",
    featured: true,
    year: "2026",
  },
  {
    id: "new-year-2k26",
    title: "New Year 2K26",
    category: "evenementiel",
    categoryLabel: "Événementiel",
    image: "/assets/NEW_YEAR_2K26.jpg",
    year: "2026",
  },
  {
    id: "welcome-september",
    title: "Welcome September",
    category: "social",
    categoryLabel: "Social & digital",
    image: "/assets/welcome_september.jpg",
    year: "2025",
  },

  // Reste du catalogue (assets locaux vérifiés)
  {
    id: "netflix-flyer",
    title: "Flyer Netflix Style",
    category: "flyers",
    categoryLabel: "Flyers & affiches",
    image: "/assets/netflix_flyer.jpg",
    year: "2025",
  },
  {
    id: "flyer-party",
    title: "Flyer Party",
    category: "flyers",
    categoryLabel: "Flyers & affiches",
    image: "/assets/FLYER.jpg",
    year: "2025",
  },
  {
    id: "flyer-serie",
    title: "Flyer — série",
    category: "flyers",
    categoryLabel: "Flyers & affiches",
    image: "/assets/flyer_.jpg",
    year: "2025",
  },
  {
    id: "flyer-v",
    title: "Flyer V",
    category: "flyers",
    categoryLabel: "Flyers & affiches",
    image: "/assets/flyer_v.jpg",
    year: "2025",
  },
  {
    id: "visuel-v",
    title: "Visuel « V »",
    category: "flyers",
    categoryLabel: "Flyers & affiches",
    image: "/assets/v.jpg",
    year: "2025",
  },
  {
    id: "visuel-photoshop",
    title: "Visuel Photoshop",
    category: "flyers",
    categoryLabel: "Flyers & affiches",
    image: "/assets/photoshop_visuel_v1.jpg",
    year: "2025",
  },
  {
    id: "pepper-flyer-1",
    title: "Flyer Pepper",
    category: "flyers",
    categoryLabel: "Flyers & affiches",
    image: "/assets/PEPPER_FLYERv.jpg",
    year: "2025",
  },
  {
    id: "pepper-flyer-2",
    title: "Flyer Pepper 2",
    category: "flyers",
    categoryLabel: "Flyers & affiches",
    image: "/assets/PEPPER_FLYER2.jpg",
    year: "2025",
  },
  {
    id: "new-renouv",
    title: "Flyer renouvellement",
    category: "flyers",
    categoryLabel: "Flyers & affiches",
    image: "/assets/new_renouv_flyer.jpg",
    year: "2025",
  },
  {
    id: "sv-flyer-cel",
    title: "Saint Valentin — flyer CEL",
    category: "flyers",
    categoryLabel: "Flyers & affiches",
    image: "/assets/SV_FLYER_CEL.jpg",
    year: "2026",
  },
  {
    id: "sv-emb-cel",
    title: "Saint Valentin — ambiance",
    category: "flyers",
    categoryLabel: "Flyers & affiches",
    image: "/assets/SV_EMB_CEL_V.jpg",
    year: "2026",
  },
  {
    id: "anif-flyer",
    title: "Flyer ANIF",
    category: "flyers",
    categoryLabel: "Flyers & affiches",
    image: "/assets/anif_flyer.jpg",
    year: "2025",
  },
  {
    id: "chatbot-ia",
    title: "Création Chatbot IA",
    category: "web",
    categoryLabel: "Web & IA",
    image: "/assets/FLYER_CREATION_CHATBOT_IA.jpg",
    year: "2026",
  },
  {
    id: "pack-formation",
    title: "Flyer pack formation",
    category: "packs",
    categoryLabel: "Packs & identité",
    image: "/assets/flyer_pack_formation.jpg",
    year: "2025",
  },
  {
    id: "couverture",
    title: "Couverture éditoriale",
    category: "packs",
    categoryLabel: "Packs & identité",
    image: "/assets/Couverture.jpg",
    year: "2025",
  },
  {
    id: "final-png",
    title: "Projet graphique Final",
    category: "packs",
    categoryLabel: "Packs & identité",
    image: "/assets/FINAL.png",
    year: "2025",
  },
  {
    id: "banner-dg",
    title: "Banner Design DG",
    category: "packs",
    categoryLabel: "Packs & identité",
    image: "/assets/BANNER_DESIGN_DG.jpg",
    year: "2026",
  },
  {
    id: "ticket-mockup",
    title: "Mockup ticket événement",
    category: "packs",
    categoryLabel: "Packs & identité",
    image: "/assets/Free_Ticket_Mockup_3.jpg",
    year: "2025",
  },
  {
    id: "packs-jury",
    title: "Pack soutenance & jury",
    category: "packs",
    categoryLabel: "Packs & identité",
    image: "/assets/packs_jury.jpg",
    year: "2025",
  },
  {
    id: "welcome-february",
    title: "Welcome February",
    category: "social",
    categoryLabel: "Social & digital",
    image: "/assets/welcome_february.jpg",
    year: "2026",
  },
  {
    id: "miniature-first",
    title: "Miniature vidéo YouTube",
    category: "social",
    categoryLabel: "Social & digital",
    image: "/assets/miniature_first.jpg",
    year: "2025",
  },
  {
    id: "piano-lars",
    title: "Design Piano — Lars K",
    category: "social",
    categoryLabel: "Social & digital",
    image: "/assets/piano_lars_k.jpg",
    year: "2025",
  },
  {
    id: "tiktok-lars",
    title: "Post TikTok — Lars K",
    category: "social",
    categoryLabel: "Social & digital",
    image: "/assets/tiktok_lars_k_1.jpg",
    year: "2025",
  },
  {
    id: "photoshoot-richo",
    title: "Photoshoot Richo",
    category: "social",
    categoryLabel: "Social & digital",
    image: "/assets/photoshoot_richo_v3.1.jpg",
    year: "2025",
  },
  {
    id: "saint-valentin",
    title: "Saint Valentin",
    category: "evenementiel",
    categoryLabel: "Événementiel",
    image: "/assets/SAINT VALENTIN.jpg",
    year: "2026",
  },
  {
    id: "noel-gabf",
    title: "Noël GABF",
    category: "evenementiel",
    categoryLabel: "Événementiel",
    image: "/assets/NOËL_FLYER_GABF_v2.jpg",
    year: "2025",
  },
  {
    id: "noel-feunstim",
    title: "Noël FEUNSTIM",
    category: "evenementiel",
    categoryLabel: "Événementiel",
    image: "/assets/NOEL_FLYER_FEUNSTIM.jpg",
    year: "2025",
  },
  {
    id: "careme-chretien",
    title: "Carême chrétien",
    category: "evenementiel",
    categoryLabel: "Événementiel",
    image: "/assets/Flyer_carême_chrétien.jpg",
    year: "2026",
  },
  {
    id: "careme-musulman",
    title: "Carême musulman",
    category: "evenementiel",
    categoryLabel: "Événementiel",
    image: "/assets/Flyer_carême_musulman.jpg",
    year: "2026",
  },
  {
    id: "alicia-bday",
    title: "Alicia Birthday",
    category: "evenementiel",
    categoryLabel: "Événementiel",
    image: "/assets/Alicia_Birthday_Flyer.jpg",
    year: "2025",
  },
  {
    id: "al-madjid-bday",
    title: "Al-Madjid Birthday",
    category: "evenementiel",
    categoryLabel: "Événementiel",
    image: "/assets/Al_Madjid_birthday_flyer.jpg",
    year: "2025",
  },
  {
    id: "conference-digitale",
    title: "Conférence digitale",
    category: "evenementiel",
    categoryLabel: "Événementiel",
    image: "/assets/Flyer_conference_digitale.jpg",
    year: "2025",
  },
  {
    id: "queens-night",
    title: "Queens Night CEL",
    category: "evenementiel",
    categoryLabel: "Événementiel",
    image: "/assets/QUEENS_NIGHT_CEL_vorder.jpg",
    year: "2026",
  },
  {
    id: "countdown-jegep",
    title: "Compte à rebours JEGEP",
    category: "evenementiel",
    categoryLabel: "Événementiel",
    image: "/assets/flyer_compte_rebours_jegep.jpg",
    year: "2026",
  },
];

export interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  cover: string;
  images: string[];
}

export const COLLECTIONS: CollectionItem[] = [
  {
    id: "col-1",
    title: "Collection 01 — 10 ans du Gang",
    subtitle: "Identité événementielle & 15 mockups déclinés",
    cover: "/assets/collections/Collection 1/10_ans_du_gang_by_gabf.jpg",
    images: [
      "/assets/collections/Collection 1/10_ans_du_gang_by_gabf.jpg",
      "/assets/collections/Collection 1/10_ans_gang_by_gabf.jpg",
      "/assets/collections/Collection 1/mockup_1.png",
      "/assets/collections/Collection 1/mockup_2.png",
      "/assets/collections/Collection 1/mockup_3.png",
      "/assets/collections/Collection 1/mockup_4.png",
      "/assets/collections/Collection 1/mockup_5.png",
      "/assets/collections/Collection 1/mockup_6.png",
      "/assets/collections/Collection 1/mockup_7.png",
      "/assets/collections/Collection 1/mockup_8.png",
      "/assets/collections/Collection 1/mockup_9.png",
      "/assets/collections/Collection 1/mockup_10.png",
      "/assets/collections/Collection 1/mockup_11.png",
      "/assets/collections/Collection 1/mockup_12.png",
      "/assets/collections/Collection 1/mockup_13.png",
      "/assets/collections/Collection 1/mockup_14.png",
      "/assets/collections/Collection 1/mockup_15.png",
      "/assets/collections/Collection 1/visuel_10_ans_gang_by_gabf.jpg",
    ],
  },
  {
    id: "col-2",
    title: "Collection 02 — Campagne Bannière & Flyer",
    subtitle: "Supports print & déclinaisons mockups",
    cover: "/assets/collections/Collection 2/BANNER.jpg",
    images: [
      "/assets/collections/Collection 2/BANNER.jpg",
      "/assets/collections/Collection 2/FLYER.jpg",
      "/assets/collections/Collection 2/Mockup 1.jpg",
      "/assets/collections/Collection 2/Mockup 2.png",
    ],
  },
  {
    id: "col-3",
    title: "Collection 03 — Grand Format 170×105 cm",
    subtitle: "Affiche grand format & visuel associé",
    cover: "/assets/collections/Collection 3/FLYER_170x105cm.jpg",
    images: [
      "/assets/collections/Collection 3/FLYER_170x105cm.jpg",
      "/assets/collections/Collection 3/IIICI.jpg",
    ],
  },
  {
    id: "col-4",
    title: "Collection 04 — Sensibilisation Santé CEL",
    subtitle: "Campagne test sanguin & visuels réseaux",
    cover: "/assets/collections/Collection 4/GS_TEST_SANGUIN_CEL.jpg",
    images: [
      "/assets/collections/Collection 4/GS_TEST_SANGUIN_CEL.jpg",
      "/assets/collections/Collection 4/GS_TS_CEL.jpg",
    ],
  },
  {
    id: "col-5",
    title: "Collection 05 — Queens Night CEL",
    subtitle: "Affiches soirée & supports de diffusion",
    cover: "/assets/collections/Collection 5/QUEENS_NIGHT_CEL_vorder.jpg",
    images: [
      "/assets/collections/Collection 5/QUEENS_NIGHT_CEL_vorder.jpg",
      "/assets/collections/Collection 5/FLYER_P.png",
      "/assets/collections/Collection 5/FLYER_T.png",
    ],
  },
  {
    id: "col-6",
    title: "Collection 06 — Pack Événementiel FEUA",
    subtitle: "21 supports : bâche 3×2,5m, billetterie, artistes, DJ & itinéraires",
    cover: "/assets/collections/Collection 6/FLYER_FULLv.jpg",
    images: [
      "/assets/collections/Collection 6/FLYER_FULLv.jpg",
      "/assets/collections/Collection 6/DECOUVREZ_FEUA.jpg",
      "/assets/collections/Collection 6/BILLETERIE_OUVERTE_.jpg",
      "/assets/collections/Collection 6/3_points_cles.jpg",
      "/assets/collections/Collection 6/ANIMATEUR_OFFICIEL_.jpg",
      "/assets/collections/Collection 6/ARTISTE_INVITE.jpg",
      "/assets/collections/Collection 6/ARTISTE_INVITE2.jpg",
      "/assets/collections/Collection 6/DJ_FLYER.jpg",
      "/assets/collections/Collection 6/PRESTATION_CULTURELLE.jpg",
      "/assets/collections/Collection 6/CALL_SPONSORS_&_PATNERS.jpg",
      "/assets/collections/Collection 6/INVITATION_SPECIALE_.jpg",
      "/assets/collections/Collection 6/FLYER_PLACE.jpg",
      "/assets/collections/Collection 6/DEPLACEMENT.jpg",
      "/assets/collections/Collection 6/DEVINEZ_LIEU.jpg",
      "/assets/collections/Collection 6/ITINERAIRE_1.jpg",
      "/assets/collections/Collection 6/ITINERAIRE_2.jpg",
      "/assets/collections/Collection 6/J_Y_SERAI.jpg",
      "/assets/collections/Collection 6/JJ-7.jpg",
      "/assets/collections/Collection 6/JJ.jpg",
      "/assets/collections/Collection 6/bache_3x2,5m_.jpg",
      "/assets/collections/Collection 6/REMERCIEMENT.jpg",
    ],
  },
];

export interface WebProject {
  id: string;
  index: string;
  title: string;
  category: string;
  url: string;
  accent: string;
  summary: string;
  features: string[];
}

export const WEB_PROJECTS: WebProject[] = [
  {
    id: "afri-mets",
    index: "01",
    title: "AFRI·METS",
    category: "Site web · Restauration",
    url: "https://afri-mets-v01.vercel.app/",
    accent: "from-[#8b46f6] via-[#a76cf9] to-[#dfd0ff]",
    summary:
      "Site complet du restaurant Afri'Mets : cuisine africaine contemporaine, carte en ligne, réservation et commande.",
    features: [
      "Carte par catégories (entrées, plats, grillades, desserts…)",
      "Commande en ligne avec panier (retrait ou livraison)",
      "Réservation de table en ligne",
      "Galerie et valeurs du restaurant",
      "Comptes clients (connexion / inscription)",
      "Design 100% responsive",
    ],
  },
  {
    id: "elyssea",
    index: "02",
    title: "ELYSSÉA",
    category: "Site web · Maison capillaire",
    url: "https://elyssea-v01-kfl1.vercel.app/",
    accent: "from-[#7c3aed] via-[#b07df9] to-[#efe7ff]",
    summary:
      "Maison capillaire premium : perruques naturelles et semi-naturelles, pose, personnalisation, entretien et conseils sur mesure.",
    features: [
      "Univers Naturelles, Semi-naturelles et Accessoires",
      "Pose, personnalisation et entretien de perruques",
      "Journal conseils & inspiration",
      "Prise de rendez-vous en ligne",
      "Direction éditoriale élégante & responsive",
    ],
  },
  {
    id: "ganme-gym",
    index: "03",
    title: "GÀNMƐ GYM",
    category: "Site web · Fitness",
    url: "https://ganme-gym-v01-klf1.vercel.app/",
    accent: "from-[#5b21b6] via-[#8b46f6] to-[#d6bcff]",
    summary:
      "Site premium pour une salle de fitness : hero « Plus fort. Chaque jour. », disciplines, coaching et immersion dans la salle.",
    features: [
      "Hero & manifeste « Discipline · Force · Performance »",
      "4 disciplines : musculation, cardio, force, functional",
      "Coaching et programmes personnalisés",
      "Formules Basic, Performance et Premium",
      "Design sombre premium, 100% responsive",
    ],
  },
  {
    id: "solvea",
    index: "04",
    title: "SOLVÉA",
    category: "Site web · Ingénierie énergétique",
    url: "https://solvea-v01-kfl1.vercel.app/",
    accent: "from-[#6d28d9] via-[#9f67fa] to-[#e9ddff]",
    summary:
      "Bureau d'étude et d'ingénierie énergétique : audit, solaire photovoltaïque, stockage, systèmes hybrides et pompage solaire.",
    features: [
      "Méthode en 4 étapes : comprendre, étudier, dimensionner, optimiser",
      "Expertises : audit, photovoltaïque, stockage, hybride, pompage",
      "Secteurs : PME, agriculture, immobilier, sites isolés",
      "CTA « Demander une étude »",
      "Design technique et moderne, 100% responsive",
    ],
  },
  {
    id: "dou-pati",
    index: "05",
    title: "DOU'PÂTI",
    category: "Site e-commerce · Pâtisserie",
    url: "https://dou-pati-v01.vercel.app/",
    accent: "from-[#9333ea] via-[#c084fc] to-[#f3e8ff]",
    summary:
      "Pâtisserie artisanale à Cotonou : boutique en ligne, gâteau personnalisé et douceurs pour vos moments.",
    features: [
      "Boutique en ligne (Royal Chocolat, Fraisier, Box Mini Douceurs)",
      "Création de gâteau personnalisé",
      "Galerie des créations & panier",
      "Promotions, journal et FAQ",
      "Design gourmand, 100% responsive",
    ],
  },
  {
    id: "kamikazeshop",
    index: "06",
    title: "KAMIKAZÉ'SHOP",
    category: "Boutique mode",
    url: "https://kamikazeshop-kfl1-v01.vercel.app/",
    accent: "from-[#4c1d95] via-[#7c3aed] to-[#cbb0ff]",
    summary:
      "Boutique de mode contemporaine : pièces fortes et faciles à porter, trois lignes de collections et suivi de commande.",
    features: [
      "Boutique en ligne avec prix en FCFA",
      "3 collections : Kamikazé, Urban Essentials, Signature",
      "Fiches produit, lookbook et suivi de commande",
      "Paiement à la livraison & mobile money",
      "Design mode éditorial, 100% responsive",
    ],
  },
  {
    id: "gbebj",
    index: "07",
    title: "GBEBJ",
    category: "Site web · Organisation",
    url: "https://gbebj-v01.vercel.app/",
    accent: "from-[#7c3aed] via-[#a855f7] to-[#e9d5ff]",
    summary:
      "Site pour le GBEBJ : présentation, actualités et services, pensé pour informer et fédérer.",
    features: [
      "Présentation de l'organisation",
      "Section actualités",
      "Présentation des services",
      "Formulaire de contact",
      "Design responsive et moderne",
    ],
  },
  {
    id: "site-vitrine-dp",
    index: "08",
    title: "Site vitrine DP",
    category: "Site vitrine",
    url: "https://site-vitrine-dp-devminds4-0.vercel.app/",
    accent: "from-[#6366f1] via-[#8b5cf6] to-[#e0e7ff]",
    summary:
      "Site vitrine professionnel : présentation des services, atouts et contact direct.",
    features: [
      "Présentation des services",
      "Atouts et valeurs du cabinet",
      "Bloc de contact direct",
      "Design sobre et professionnel",
    ],
  },
  {
    id: "gabf-v1",
    index: "09",
    title: "GABF GRAPHIKA v1",
    category: "Portfolio",
    url: "https://gabf-portfolio-v01-kfl1.vercel.app/",
    accent: "from-[#7e22ce] via-[#a855f7] to-[#f3e8ff]",
    summary:
      "Première version du portfolio officiel du studio : graphisme, sites web, services et grille tarifaire 2026.",
    features: [
      "Identité et charte graphique complètes",
      "Galerie de projets avec lightbox",
      "Pages services, tarifs et contact",
      "Thème clair / sombre & menu mobile",
    ],
  },
  {
    id: "jeb27-ensbba",
    index: "10",
    title: "JEB27 — ENSBBA",
    category: "Site web · Événementiel",
    url: "https://jeb27-ensbba-kfl1.vercel.app/",
    accent: "from-[#5b21b6] via-[#8b46f6] to-[#e9d5ff]",
    summary:
      "Site officiel conçu pour l'événement JEB27 de l'ENSBBA : présentation, programme et informations pratiques.",
    features: [
      "Présentation de l'événement & identité dédiée",
      "Informations pratiques et navigation claire",
      "Design moderne responsive mobile & desktop",
      "Déploiement rapide sur Vercel",
    ],
  },
  {
    id: "gala-confraternite-stim",
    index: "11",
    title: "Gala de la Confraternité STIM",
    category: "Site web · Gala & événement",
    url: "https://gala-confraternite-stim.vercel.app/",
    accent: "from-[#6d28d9] via-[#a46bf9] to-[#f1e9ff]",
    summary:
      "Site événementiel pour le Gala de la Confraternité STIM : ambiance prestige, programme et accès billetterie / infos.",
    features: [
      "Direction artistique événementielle & prestige",
      "Présentation du gala et des temps forts",
      "Expérience fluide 100% responsive",
      "Déploiement en ligne sur Vercel",
    ],
  },
];

export const SERVICES = [
  {
    index: "01",
    slug: "design-graphique",
    kicker: "01 / DESIGN GRAPHIQUE",
    title: "Des visuels qui captent le regard.",
    subtitle: "Identité & supports visuels",
    description:
      "Une identité cohérente et lisible sur tous vos supports — du logo minimaliste aux affiches grand format prêtes pour l'impression.",
    priceFrom: "À partir de 5 000 FCFA",
    delay: "48–72 h",
    items: [
      "Logo & identité visuelle complète",
      "Flyers, affiches & annonces (A4, A3, 170×105 cm)",
      "Packs graphiques & templates réutilisables",
      "Couvertures, bannières & visuels réseaux sociaux",
      "Supports print & événementiels (badges, bâches, kakémonos)",
    ],
    visual: "/assets/BANNER_DESIGN_DG.jpg",
  },
  {
    index: "02",
    slug: "ai-web-creation",
    kicker: "02 / AI WEB CREATION",
    title: "Des sites web livrés en ligne.",
    subtitle: "Sites vitrines & landing pages",
    description:
      "Des interfaces rapides, modernes et orientées conversion, conçues avec l'assistance de l'IA et déployées directement sur le web.",
    priceFrom: "À partir de 75 000 FCFA",
    delay: "5–10 jours",
    items: [
      "Sites vitrines & landing pages orientées conversion",
      "Design & développement Next.js / React sur mesure",
      "100% responsive & optimisé mobile",
      "Connexion WhatsApp & formulaires de contact",
      "Déploiement Vercel & mise en ligne incluse",
    ],
    visual: "/assets/pack_dev_web_mobile.jpg",
  },
];

export type PricingCategory = "identite" | "affiches" | "print" | "digital" | "web";

export interface PricingItem {
  num: string;
  name: string;
  category: PricingCategory;
  price: string;
  custom?: boolean;
  description: string;
}

export const PRICING_CATEGORIES: { id: "all" | PricingCategory; label: string }[] = [
  { id: "all", label: "Tout" },
  { id: "identite", label: "Identité visuelle" },
  { id: "affiches", label: "Affiches" },
  { id: "print", label: "Print & événementiel" },
  { id: "digital", label: "Digital" },
  { id: "web", label: "Sites web IA" },
];

export const PRICING_ITEMS: PricingItem[] = [
  {
    num: "01",
    name: "Logo professionnel",
    category: "identite",
    price: "20 000 FCFA",
    description: "Création d'un logo unique, déclinable et prêt pour tous vos supports.",
  },
  {
    num: "02",
    name: "Logo + Identité visuelle",
    category: "identite",
    price: "Sur mesure",
    custom: true,
    description: "Logotype accompagné de sa charte, couleurs et déclinaisons complètes.",
  },
  {
    num: "03",
    name: "Carte de visite",
    category: "identite",
    price: "10 000 FCFA",
    description: "Design recto-verso soigné, prêt à imprimer.",
  },
  {
    num: "04",
    name: "Badges",
    category: "identite",
    price: "5 000 FCFA",
    description: "Badges nominatifs et badges événementiels, formats standards.",
  },
  {
    num: "05",
    name: "Étiquette",
    category: "identite",
    price: "6 000 FCFA",
    description: "Design d'étiquettes produit, alimentaires ou cosmétiques.",
  },
  {
    num: "06",
    name: "Affiche formation",
    category: "affiches",
    price: "10 000 FCFA",
    description: "Visuel percutant pour vos formations et séminaires.",
  },
  {
    num: "07",
    name: "Affiche d'annonce",
    category: "affiches",
    price: "10 000 FCFA",
    description: "Annonce claire et lisible, adaptée à tout format d'impression.",
  },
  {
    num: "08",
    name: "Affiche coming soon",
    category: "affiches",
    price: "7 000 FCFA",
    description: "Teaser visuel pour créer l'attente avant un lancement.",
  },
  {
    num: "09",
    name: "Autres affiches",
    category: "affiches",
    price: "10 000 FCFA",
    description: "Concerts, soirées, annonces institutionnelles : on s'adapte.",
  },
  {
    num: "10",
    name: "Flyer d'anniversaire",
    category: "affiches",
    price: "7 000 FCFA",
    description: "Invitation design pour célébrer votre anniversaire.",
  },
  {
    num: "11",
    name: "Bâche",
    category: "print",
    price: "10 000 FCFA",
    description: "Grand format d'extérieur, conçu pour être vu de loin.",
  },
  {
    num: "12",
    name: "Kakémono",
    category: "print",
    price: "15 000 FCFA",
    description: "Bannière verticale élégante pour expositions et événements.",
  },
  {
    num: "13",
    name: "Événement complet",
    category: "print",
    price: "Sur mesure",
    custom: true,
    description: "Pack intégral : affiches, bâches, badges et visuels dédiés.",
  },
  {
    num: "14",
    name: "J'y serai",
    category: "print",
    price: "5 000 FCFA",
    description: "Confirmation de présence au format bannière réseaux.",
  },
  {
    num: "15",
    name: "Bannière Facebook",
    category: "digital",
    price: "7 000 FCFA",
    description: "Couverture aux dimensions parfaites pour votre page.",
  },
  {
    num: "16",
    name: "Visuels réseaux sociaux",
    category: "digital",
    price: "Sur demande",
    custom: true,
    description: "Posts, stories et packs de visuels pour animer vos réseaux.",
  },
  {
    num: "17",
    name: "Landing page",
    category: "web",
    price: "75 000 FCFA",
    description: "Page unique responsive, pensée pour convertir et connectée à votre WhatsApp.",
  },
  {
    num: "18",
    name: "Site vitrine",
    category: "web",
    price: "120 000 FCFA",
    description: "Jusqu'à 5 pages, design sur mesure, rapide et adapté mobile.",
  },
  {
    num: "19",
    name: "Maintenance web",
    category: "web",
    price: "25 000 FCFA / mois",
    description: "Mises à jour, modifications et suivi du site après mise en ligne.",
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Cadrage",
    description:
      "Je prends le temps de comprendre votre besoin, votre public et ce qui doit être simple avant tout.",
  },
  {
    num: "02",
    title: "Premières pistes",
    description:
      "Je propose des directions visuelles concrètes, pour trouver le ton juste ensemble.",
  },
  {
    num: "03",
    title: "Conception",
    description:
      "Je crée le visuel ou l'interface, au plus près du brief validé et avec une attention constante au détail.",
  },
  {
    num: "04",
    title: "Ajustements",
    description:
      "Des allers-retours clairs et réactifs, jusqu'à ce que le résultat vous ressemble totalement.",
  },
  {
    num: "05",
    title: "Livraison",
    description:
      "Fichiers HD prêts à imprimer, ou site déployé en ligne avec suivi après mise en service.",
  },
];

export const TESTIMONIALS = [
  {
    id: "01",
    quote: "Tu es un 10 — merci beaucoup bg !",
    context: "Retour client WhatsApp",
    tag: "Design graphique",
  },
  {
    id: "02",
    quote: "Ouais… c'est bon. C'est OK !",
    context: "Validation de visuel",
    tag: "Flyer & affiche",
  },
  {
    id: "03",
    quote: "C'est bien joli, moi j'aime.",
    context: "Retour client WhatsApp",
    tag: "Identité visuelle",
  },
  {
    id: "04",
    quote: "Le rendu ? — C'est bon comme ça même. Merci chef !",
    context: "Livraison finale",
    tag: "Pack graphique",
  },
  {
    id: "05",
    quote: "Bjr Fabius, c'est cool ! — j'aurai besoin du pdf.",
    context: "Validation print",
    tag: "Support prêt à imprimer",
  },
];

export const SKILLS = [
  { num: "01", name: "Identité", detail: "Logo & charte graphique", level: 88 },
  { num: "02", name: "Print", detail: "Flyers, affiches & bâches", level: 95 },
  { num: "03", name: "Social media", detail: "Contenus réseaux sociaux", level: 90 },
  { num: "04", name: "Web & IA", detail: "Sites vitrines & landing pages", level: 82 },
  { num: "05", name: "Image", detail: "Retouche & montage visuel", level: 85 },
  { num: "06", name: "Direction", detail: "Composition & cohérence", level: 90 },
];

export const TOOLS = [
  "Photoshop",
  "Illustrator",
  "Canva Pro",
  "Figma",
  "Next.js · React",
  "Tailwind CSS",
  "ChatGPT & IA générative",
  "VS Code",
  "GitHub · Vercel",
  "CapCut",
  "InDesign",
];

export const FAQ_ITEMS = [
  {
    num: "01",
    category: "Commande",
    question: "Comment se passe une commande ?",
    answer:
      "Tout commence via WhatsApp ou e-mail : nous validons votre brief, je vous envoie un devis gratuit sous 24 h et la conception démarre dès réception de l'acompte.",
  },
  {
    num: "02",
    category: "Paiement",
    question: "Comment se fait le paiement ?",
    answer:
      "Par Mobile Money (MTN / Moov) ou virement. Un acompte lance la création et le solde est réglé avant la livraison finale des fichiers haute définition ou la mise en ligne.",
  },
  {
    num: "03",
    category: "Délais",
    question: "Quel est le délai de livraison ?",
    answer:
      "Pour un visuel (logo, affiche, flyer) : comptez 48 h à 72 h (jusqu'à 5 jours selon la complexité). Pour un site vitrine ou une landing page : 5 à 10 jours selon le périmètre.",
  },
  {
    num: "04",
    category: "Révisions",
    question: "Les révisions sont-elles incluses ?",
    answer:
      "Oui, 2 séries de révisions sont incluses dans chaque prestation design afin d'ajuster chaque détail sereinement. Les retouches supplémentaires font l'objet d'un devis clair.",
  },
  {
    num: "05",
    category: "Fichiers",
    question: "Dans quels formats sont livrés les fichiers ?",
    answer:
      "PNG, JPG et PDF haute définition prêts pour le web ou l'impression, ainsi que les formats vectoriels SVG/PDF pour les logos et les sources sur demande raisonnable.",
  },
  {
    num: "06",
    category: "Web",
    question: "Un site web nécessite-t-il un domaine et un hébergement ?",
    answer:
      "Oui. Je vous accompagne dans le choix et la configuration du nom de domaine, et je gère intégralement le déploiement sur Vercel pour une mise en ligne rapide et sécurisée.",
  },
  {
    num: "07",
    category: "Suivi",
    question: "Proposez-vous un suivi après la mise en ligne ?",
    answer:
      "Oui, une formule de maintenance mensuelle est proposée à partir de 25 000 FCFA / mois (mises à jour, modifications de contenu et suivi technique).",
  },
  {
    num: "08",
    category: "Droits",
    question: "Les créations restent-elles ma propriété ?",
    answer:
      "Oui, les droits d'utilisation vous sont pleinement transférés dès le paiement intégral de la prestation, conformément aux conditions générales de vente.",
  },
];
