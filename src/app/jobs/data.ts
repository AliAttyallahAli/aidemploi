
import placeholderImages from '@/lib/placeholder-images.json';

export type Job = {
    id: string;
    title: string;
    company: string;
    location: string;
    type: string;
    description: string;
    responsibilities: string[];
    qualifications: string[];
    company_logo: string;
    company_description: string;
}

export const jobListings: Job[] = [
  {
    id: "1",
    title: "Développeur Web Full-Stack",
    company: "Tech Solutions Inc.",
    location: "Dakar, Sénégal",
    type: "Temps plein",
    description: "Rejoignez notre équipe dynamique pour construire des applications web innovantes qui changent la vie de milliers d'utilisateurs en Afrique de l'Ouest.",
    responsibilities: [
        "Concevoir, développer et maintenir des applications web robustes et évolutives.",
        "Collaborer avec les chefs de produit et les designers pour créer une expérience utilisateur exceptionnelle.",
        "Écrire du code propre, testable et bien documenté.",
        "Participer aux revues de code et au mentorat des développeurs juniors."
    ],
    qualifications: [
        "Diplôme en informatique ou expérience équivalente.",
        "Solide maîtrise de JavaScript/TypeScript, React, Node.js.",
        "Expérience avec les bases de données SQL et NoSQL.",
        "Bonne compréhension des principes de conception d'API RESTful.",
        "Capacité à travailler en équipe dans un environnement agile."
    ],
    company_logo: placeholderImages.companyLogos.techSolutions.src,
    company_description: "Tech Solutions Inc. est un leader de l'innovation technologique à Dakar, fournissant des solutions logicielles de pointe aux entreprises locales et internationales."
  },
  {
    id: "2",
    title: "Comptable Senior",
    company: "Finance Pro",
    location: "Thiès, Sénégal",
    type: "Temps plein",
    description: "Gérez la comptabilité de nos clients grands comptes et participez à la croissance de l'entreprise en apportant votre expertise financière.",
    responsibilities: [
        "Tenue de la comptabilité générale et analytique.",
        "Établissement des déclarations fiscales et sociales.",
        "Préparation des bilans et des comptes de résultat.",
        "Conseil et accompagnement des clients sur les questions financières."
    ],
    qualifications: [
        "Master en comptabilité, contrôle, audit (CCA) ou équivalent.",
        "Au moins 5 ans d'expérience dans un cabinet d'expertise comptable.",
        "Maîtrise des normes comptables sénégalaises (SYSCOHADA).",
        "Excellentes capacités d'analyse et de communication."
    ],
    company_logo: placeholderImages.companyLogos.financePro.src,
    company_description: "Finance Pro est un cabinet d'expertise comptable et de conseil réputé, accompagnant les PME et grandes entreprises de la région de Thiès."
  },
  {
    id: "3",
    title: "Assistant Marketing Digital",
    company: "Creative Agency",
    location: "Télétravail",
    type: "Stage",
    description: "Participez à la création et au déploiement de campagnes marketing pour des marques internationales et développez vos compétences en communication digitale.",
    responsibilities: [
        "Gestion des réseaux sociaux (création de contenu, animation de communauté).",
        "Participation à la mise en place de campagnes publicitaires (Google Ads, Social Ads).",
        "Analyse des performances des campagnes et reporting.",
        "Veille concurrentielle et e-réputation."
    ],
    qualifications: [
        "Étudiant en Master de marketing ou communication.",
        "Excellentes qualités rédactionnelles en français.",
        "Créativité, curiosité et forte appétence pour le digital.",
        "Une première expérience (stage, projet) en marketing digital est un plus."
    ],
    company_logo: placeholderImages.companyLogos.creativeAgency.src,
    company_description: "Creative Agency est une agence de communication digitale qui aide les marques à rayonner sur le web grâce à des stratégies créatives et performantes."
  },
  {
    id: "4",
    title: "Chef de projet BTP",
    company: "BatiPlus",
    location: "Saint-Louis, Sénégal",
    type: "CDI",
    description: "Supervisez des chantiers de construction d'envergure, de la conception à la livraison, et gérez les équipes sur le terrain pour garantir la qualité et le respect des délais.",
    responsibilities: [
        "Planification et coordination des différentes phases du chantier.",
        "Gestion des budgets, des plannings et des approvisionnements.",
        "Encadrement des équipes et des sous-traitants.",
        "Garantir le respect des normes de sécurité et de qualité."
    ],
    qualifications: [
        "Diplôme d'ingénieur en génie civil ou BTP.",
        "Expérience confirmée dans la conduite de projets de construction.",
        "Compétences en management d'équipe et en gestion de projet.",
        "Rigueur, organisation et excellent relationnel."
    ],
    company_logo: placeholderImages.companyLogos.batiPlus.src,
    company_description: "BatiPlus est une entreprise de construction majeure dans la région de Saint-Louis, spécialisée dans les projets résidentiels et commerciaux de grande ampleur."
  },
  {
    id: "5",
    title: "Infirmier / Infirmière",
    company: "Clinique La Sagesse",
    location: "Dakar, Sénégal",
    type: "Temps plein",
    description: "Prodiguez des soins infirmiers de qualité aux patients dans un environnement bienveillant et moderne, et contribuez au bien-être de notre communauté.",
    responsibilities: [
        "Réalisation des soins infirmiers prescrits (pansements, injections, etc.).",
        "Surveillance de l'état de santé des patients.",
        "Accompagnement et éducation thérapeutique des patients et de leurs familles.",
        "Gestion des dossiers de soins informatisés."
    ],
    qualifications: [
        "Diplôme d'État d'Infirmier.",
        "Première expérience en milieu hospitalier ou clinique souhaitée.",
        "Empathie, sens de l'écoute et professionnalisme.",
        "Capacité à travailler en équipe pluridisciplinaire."
    ],
    company_logo: placeholderImages.companyLogos.cliniqueSagesse.src,
    company_description: "La Clinique La Sagesse est un établissement de santé privé de référence à Dakar, offrant une large gamme de spécialités médicales et chirurgicales."
  },
  {
    id: "6",
    title: "Commercial Terrain",
    company: "Distrib Express",
    location: "Mbour, Sénégal",
    type: "CDI",
    description: "Développez notre portefeuille client dans la région de Mbour et atteignez vos objectifs de vente en proposant nos produits de grande consommation.",
    responsibilities: [
        "Prospection de nouveaux clients (détaillants, supérettes).",
        "Prise de commandes et suivi des livraisons.",
        "Fidélisation du portefeuille client existant.",
        "Reporting régulier de l'activité commerciale."
    ],
    qualifications: [
        "Formation commerciale (Bac+2/3).",
        "Expérience réussie dans la vente de produits de grande consommation.",
        "Excellente connaissance de la région de Mbour.",
        "Dynamisme, sens de la négociation et orientation résultats."
    ],
    company_logo: placeholderImages.companyLogos.distribExpress.src,
    company_description: "Distrib Express est un acteur majeur de la distribution de produits alimentaires et de boissons dans la petite côte sénégalaise."
  },
];
