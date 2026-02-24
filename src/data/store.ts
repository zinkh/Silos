// In-memory data store for ArchiManager
// Uses KV-compatible interface for Cloudflare

export interface Project {
  id: string;
  name: string;
  client: string;
  type: 'residential' | 'commercial' | 'industrial' | 'public' | 'renovation' | 'other';
  status: 'prospect' | 'tender' | 'design' | 'permits' | 'construction' | 'completed' | 'archived';
  budget: number;
  startDate: string;
  endDate: string;
  address: string;
  description: string;
  teamIds: string[];
  contactIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface TenderResponse {
  id: string;
  projectId: string;
  projectName: string;
  client: string;
  submissionDate: string;
  deadline: string;
  status: 'draft' | 'submitted' | 'won' | 'lost' | 'pending';
  estimatedFee: number;
  notes: string;
  documents: string[];
  competitorCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface BuildingSpec {
  id: string;
  projectId: string;
  projectName: string;
  title: string;
  version: string;
  sections: SpecSection[];
  status: 'draft' | 'review' | 'approved' | 'issued';
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface SpecSection {
  id: string;
  title: string;
  content: string;
  category: 'general' | 'structural' | 'architectural' | 'mechanical' | 'electrical' | 'plumbing' | 'finishes' | 'exterior' | 'site';
  order: number;
}

export interface TeamMember {
  id: string;
  firstName: string;
  lastName: string;
  role: 'principal' | 'architect' | 'designer' | 'engineer' | 'intern' | 'admin' | 'consultant';
  email: string;
  phone: string;
  specialization: string;
  projectIds: string[];
  avatar: string;
  availability: 'available' | 'busy' | 'on-leave';
  createdAt: string;
}

export interface GanttTask {
  id: string;
  projectId: string;
  projectName: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  progress: number;
  status: 'not-started' | 'in-progress' | 'completed' | 'delayed' | 'on-hold';
  assigneeIds: string[];
  dependencies: string[];
  milestone: boolean;
  reminder: string;
  reminderDate: string;
  phase: 'pre-design' | 'schematic' | 'design-development' | 'construction-docs' | 'bidding' | 'construction' | 'post-construction';
  color: string;
}

export interface Contact {
  id: string;
  type: 'client' | 'contractor' | 'supplier' | 'consultant' | 'authority' | 'other';
  company: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  mobile: string;
  address: string;
  city: string;
  country: string;
  notes: string;
  projectIds: string[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

// Seed Data
export const seedProjects: Project[] = [
  {
    id: 'p1',
    name: 'Villa Contemporaine Bellevue',
    client: 'Famille Moreau',
    type: 'residential',
    status: 'design',
    budget: 850000,
    startDate: '2025-02-01',
    endDate: '2026-08-31',
    address: '12 Route des Crêtes, 74000 Annecy',
    description: 'Villa contemporaine de 350m² avec vue panoramique sur le lac',
    teamIds: ['t1', 't2', 't3'],
    contactIds: ['c1'],
    createdAt: '2025-01-15T09:00:00Z',
    updatedAt: '2026-01-10T14:30:00Z'
  },
  {
    id: 'p2',
    name: 'Centre Commercial Les Halles',
    client: 'Immobilier Durand SA',
    type: 'commercial',
    status: 'construction',
    budget: 12500000,
    startDate: '2024-06-01',
    endDate: '2026-12-31',
    address: '45 Avenue de la République, 69000 Lyon',
    description: 'Réhabilitation et extension d\'un centre commercial de 8 000m²',
    teamIds: ['t1', 't2', 't4', 't5'],
    contactIds: ['c2', 'c5'],
    createdAt: '2024-04-10T09:00:00Z',
    updatedAt: '2026-02-01T10:00:00Z'
  },
  {
    id: 'p3',
    name: 'École Primaire Jean Moulin',
    client: 'Mairie de Grenoble',
    type: 'public',
    status: 'permits',
    budget: 3200000,
    startDate: '2025-09-01',
    endDate: '2027-06-30',
    address: 'Rue Jean Moulin, 38000 Grenoble',
    description: 'Construction d\'une école primaire de 12 classes + gymnase',
    teamIds: ['t1', 't3', 't4'],
    contactIds: ['c3'],
    createdAt: '2025-06-01T09:00:00Z',
    updatedAt: '2026-01-20T11:00:00Z'
  },
  {
    id: 'p4',
    name: 'Résidence Les Cèdres',
    client: 'Promoteur Habitat Plus',
    type: 'residential',
    status: 'tender',
    budget: 5600000,
    startDate: '2026-03-01',
    endDate: '2028-03-31',
    address: 'ZAC Nord, 73000 Chambéry',
    description: 'Résidence de 42 logements BBC avec espaces verts',
    teamIds: ['t2', 't3'],
    contactIds: ['c4'],
    createdAt: '2026-01-05T09:00:00Z',
    updatedAt: '2026-02-15T09:00:00Z'
  },
  {
    id: 'p5',
    name: 'Entrepôt Logistique Alpa',
    client: 'Alpa Logistics',
    type: 'industrial',
    status: 'completed',
    budget: 4100000,
    startDate: '2023-01-15',
    endDate: '2025-03-31',
    address: 'Zone Industrielle Sud, 01000 Bourg-en-Bresse',
    description: 'Construction d\'un entrepôt logistique de 15 000m² avec bureaux',
    teamIds: ['t1', 't4', 't5'],
    contactIds: ['c5'],
    createdAt: '2022-11-01T09:00:00Z',
    updatedAt: '2025-04-05T10:00:00Z'
  }
];

export const seedTenders: TenderResponse[] = [
  {
    id: 'tr1',
    projectId: 'p4',
    projectName: 'Résidence Les Cèdres',
    client: 'Promoteur Habitat Plus',
    submissionDate: '2026-02-20',
    deadline: '2026-02-28',
    status: 'submitted',
    estimatedFee: 168000,
    notes: 'Projet BBC RT2020, intégration panneaux solaires. Concurrent principal: Archi Design Studio',
    documents: ['Notice technique', 'Planning prévisionnel', 'Références similaires'],
    competitorCount: 4,
    createdAt: '2026-01-20T09:00:00Z',
    updatedAt: '2026-02-20T16:00:00Z'
  },
  {
    id: 'tr2',
    projectId: '',
    projectName: 'Médiathèque de Meylan',
    client: 'Commune de Meylan',
    submissionDate: '',
    deadline: '2026-03-15',
    status: 'draft',
    estimatedFee: 95000,
    notes: 'Concours de maîtrise d\'oeuvre. Phase 1 - Candidature',
    documents: ['Références', 'CV équipe'],
    competitorCount: 0,
    createdAt: '2026-02-01T09:00:00Z',
    updatedAt: '2026-02-10T14:00:00Z'
  },
  {
    id: 'tr3',
    projectId: 'p2',
    projectName: 'Centre Commercial Les Halles',
    client: 'Immobilier Durand SA',
    submissionDate: '2024-05-10',
    deadline: '2024-05-15',
    status: 'won',
    estimatedFee: 375000,
    notes: 'Remporté avec une offre innovante sur la gestion énergétique',
    documents: ['Dossier complet', 'Planning', 'Études préliminaires'],
    competitorCount: 6,
    createdAt: '2024-04-01T09:00:00Z',
    updatedAt: '2024-05-20T10:00:00Z'
  },
  {
    id: 'tr4',
    projectId: '',
    projectName: 'Hôtel Boutique Vieux Lyon',
    client: 'Lyon Heritage Hotels',
    submissionDate: '2025-11-30',
    deadline: '2025-11-30',
    status: 'lost',
    estimatedFee: 220000,
    notes: 'Perdu face à un cabinet parisien avec des références hôtelières plus importantes',
    documents: ['Concept architectural', 'Étude de faisabilité'],
    competitorCount: 5,
    createdAt: '2025-10-01T09:00:00Z',
    updatedAt: '2025-12-05T10:00:00Z'
  }
];

export const seedSpecs: BuildingSpec[] = [
  {
    id: 'bs1',
    projectId: 'p1',
    projectName: 'Villa Contemporaine Bellevue',
    title: 'CCTP - Lot Gros Oeuvre',
    version: '2.1',
    status: 'approved',
    createdBy: 'Thomas Blanc',
    sections: [
      { id: 's1', title: 'Généralités', content: 'Le présent CCTP définit les prescriptions techniques pour l\'exécution des travaux de gros oeuvre. Les travaux comprennent les fondations, les murs porteurs, les dalles et les charpentes.', category: 'general', order: 1 },
      { id: 's2', title: 'Fondations', content: 'Fondations sur semelles filantes en béton armé dosé à 350 kg/m³. Profondeur hors-gel à -0,90m selon étude de sol. Ferraillage selon plans structure.', category: 'structural', order: 2 },
      { id: 's3', title: 'Murs porteurs', content: 'Parpaings creux 20x20x50 cm pour murs extérieurs. Béton de remplissage armé tous les 60cm. Chaînages horizontaux et verticaux conformes aux DTU 20.1', category: 'structural', order: 3 },
      { id: 's4', title: 'Façades', content: 'Enduit minéral à la chaux 3 passes sur maçonnerie. Finition grattée ton Pierre. Menuiseries aluminium à rupture de pont thermique.', category: 'exterior', order: 4 }
    ],
    createdAt: '2025-03-01T09:00:00Z',
    updatedAt: '2025-06-15T14:00:00Z'
  },
  {
    id: 'bs2',
    projectId: 'p2',
    projectName: 'Centre Commercial Les Halles',
    title: 'CCTP - Lot CVC et Fluides',
    version: '1.3',
    status: 'review',
    createdBy: 'Marie Dupont',
    sections: [
      { id: 's5', title: 'Prescriptions générales CVC', content: 'Installation de chauffage, ventilation et climatisation conforme à la RE2020. Performance énergétique classe A. Systèmes de récupération de chaleur sur air extrait.', category: 'mechanical', order: 1 },
      { id: 's6', title: 'Centrale de traitement d\'air', content: 'CTA double flux avec récupération d\'énergie > 85%. Filtration G4+F7. Débits réglables par zone selon occupation. Contrôle qualité air CO2.', category: 'mechanical', order: 2 },
      { id: 's7', title: 'Distribution hydraulique', content: 'Réseau 4 tubes cuivre pour distribution chaud/froid. Calorifugeage classe 3. Régulation par vannes motorisées avec GTB.', category: 'plumbing', order: 3 }
    ],
    createdAt: '2024-07-01T09:00:00Z',
    updatedAt: '2026-01-15T10:00:00Z'
  }
];

export const seedTeam: TeamMember[] = [
  {
    id: 't1',
    firstName: 'Sophie',
    lastName: 'Archambault',
    role: 'principal',
    email: 'sophie.archambault@archimanager.fr',
    phone: '04 76 12 34 56',
    specialization: 'Architecture résidentielle et patrimoine',
    projectIds: ['p1', 'p2', 'p3', 'p5'],
    avatar: 'SA',
    availability: 'busy',
    createdAt: '2018-09-01T09:00:00Z'
  },
  {
    id: 't2',
    firstName: 'Thomas',
    lastName: 'Blanc',
    role: 'architect',
    email: 'thomas.blanc@archimanager.fr',
    phone: '04 76 12 34 57',
    specialization: 'Architecture commerciale et BIM',
    projectIds: ['p1', 'p2', 'p4'],
    avatar: 'TB',
    availability: 'busy',
    createdAt: '2020-03-15T09:00:00Z'
  },
  {
    id: 't3',
    firstName: 'Marie',
    lastName: 'Dupont',
    role: 'designer',
    email: 'marie.dupont@archimanager.fr',
    phone: '04 76 12 34 58',
    specialization: 'Design intérieur et scénographie',
    projectIds: ['p1', 'p3', 'p4'],
    avatar: 'MD',
    availability: 'available',
    createdAt: '2021-06-01T09:00:00Z'
  },
  {
    id: 't4',
    firstName: 'Lucas',
    lastName: 'Martin',
    role: 'engineer',
    email: 'lucas.martin@archimanager.fr',
    phone: '04 76 12 34 59',
    specialization: 'Structure et génie civil',
    projectIds: ['p2', 'p3', 'p5'],
    avatar: 'LM',
    availability: 'available',
    createdAt: '2019-11-01T09:00:00Z'
  },
  {
    id: 't5',
    firstName: 'Emma',
    lastName: 'Lefèvre',
    role: 'intern',
    email: 'emma.lefevre@archimanager.fr',
    phone: '04 76 12 34 60',
    specialization: 'Rendu 3D et modélisation',
    projectIds: ['p2', 'p5'],
    avatar: 'EL',
    availability: 'available',
    createdAt: '2025-09-01T09:00:00Z'
  }
];

export const seedTasks: GanttTask[] = [
  {
    id: 'g1',
    projectId: 'p1',
    projectName: 'Villa Contemporaine Bellevue',
    title: 'Études préliminaires',
    description: 'Analyse du site, relevés, programme',
    startDate: '2025-02-01',
    endDate: '2025-03-15',
    progress: 100,
    status: 'completed',
    assigneeIds: ['t1', 't3'],
    dependencies: [],
    milestone: false,
    reminder: '',
    reminderDate: '',
    phase: 'pre-design',
    color: '#6366f1'
  },
  {
    id: 'g2',
    projectId: 'p1',
    projectName: 'Villa Contemporaine Bellevue',
    title: 'Esquisse - APS',
    description: 'Avant-projet sommaire',
    startDate: '2025-03-16',
    endDate: '2025-05-31',
    progress: 100,
    status: 'completed',
    assigneeIds: ['t1', 't2', 't3'],
    dependencies: ['g1'],
    milestone: false,
    reminder: '',
    reminderDate: '',
    phase: 'schematic',
    color: '#8b5cf6'
  },
  {
    id: 'g3',
    projectId: 'p1',
    projectName: 'Villa Contemporaine Bellevue',
    title: 'Validation APS Client',
    description: 'Présentation et validation client',
    startDate: '2025-05-31',
    endDate: '2025-05-31',
    progress: 100,
    status: 'completed',
    assigneeIds: ['t1'],
    dependencies: ['g2'],
    milestone: true,
    reminder: 'Préparer maquette 3D pour présentation',
    reminderDate: '2025-05-28',
    phase: 'schematic',
    color: '#f59e0b'
  },
  {
    id: 'g4',
    projectId: 'p1',
    projectName: 'Villa Contemporaine Bellevue',
    title: 'APD - Avant-projet définitif',
    description: 'Développement détaillé du projet',
    startDate: '2025-06-01',
    endDate: '2025-09-30',
    progress: 100,
    status: 'completed',
    assigneeIds: ['t1', 't2', 't4'],
    dependencies: ['g3'],
    milestone: false,
    reminder: '',
    reminderDate: '',
    phase: 'design-development',
    color: '#10b981'
  },
  {
    id: 'g5',
    projectId: 'p1',
    projectName: 'Villa Contemporaine Bellevue',
    title: 'Dossier Permis de Construire',
    description: 'Constitution et dépôt du PC',
    startDate: '2025-10-01',
    endDate: '2025-11-30',
    progress: 100,
    status: 'completed',
    assigneeIds: ['t1', 't2'],
    dependencies: ['g4'],
    milestone: false,
    reminder: 'Vérifier conformité PLU avant dépôt',
    reminderDate: '2025-10-15',
    phase: 'construction-docs',
    color: '#3b82f6'
  },
  {
    id: 'g6',
    projectId: 'p1',
    projectName: 'Villa Contemporaine Bellevue',
    title: 'Obtention Permis de Construire',
    description: 'Jalon - PC obtenu',
    startDate: '2026-02-15',
    endDate: '2026-02-15',
    progress: 100,
    status: 'completed',
    assigneeIds: ['t1'],
    dependencies: ['g5'],
    milestone: true,
    reminder: 'Relancer instruction si délai dépassé',
    reminderDate: '2026-02-01',
    phase: 'construction-docs',
    color: '#f59e0b'
  },
  {
    id: 'g7',
    projectId: 'p1',
    projectName: 'Villa Contemporaine Bellevue',
    title: 'PRO - DCE',
    description: 'Plans d\'exécution et dossier de consultation',
    startDate: '2026-02-16',
    endDate: '2026-04-30',
    progress: 45,
    status: 'in-progress',
    assigneeIds: ['t1', 't2', 't4'],
    dependencies: ['g6'],
    milestone: false,
    reminder: 'Coordonner avec bureau études structure',
    reminderDate: '2026-03-01',
    phase: 'construction-docs',
    color: '#3b82f6'
  },
  {
    id: 'g8',
    projectId: 'p1',
    projectName: 'Villa Contemporaine Bellevue',
    title: 'Appel d\'offres entreprises',
    description: 'Consultation et analyse des offres',
    startDate: '2026-05-01',
    endDate: '2026-06-30',
    progress: 0,
    status: 'not-started',
    assigneeIds: ['t1', 't2'],
    dependencies: ['g7'],
    milestone: false,
    reminder: 'Préparer liste des entreprises à consulter',
    reminderDate: '2026-04-20',
    phase: 'bidding',
    color: '#f97316'
  },
  {
    id: 'g9',
    projectId: 'p2',
    projectName: 'Centre Commercial Les Halles',
    title: 'Études de structure',
    description: 'Calculs et plans de structure',
    startDate: '2024-07-01',
    endDate: '2024-10-31',
    progress: 100,
    status: 'completed',
    assigneeIds: ['t4'],
    dependencies: [],
    milestone: false,
    reminder: '',
    reminderDate: '',
    phase: 'design-development',
    color: '#10b981'
  },
  {
    id: 'g10',
    projectId: 'p2',
    projectName: 'Centre Commercial Les Halles',
    title: 'Travaux Gros Oeuvre',
    description: 'Phase fondations et structure',
    startDate: '2025-01-15',
    endDate: '2025-12-31',
    progress: 100,
    status: 'completed',
    assigneeIds: ['t1', 't4'],
    dependencies: ['g9'],
    milestone: false,
    reminder: '',
    reminderDate: '',
    phase: 'construction',
    color: '#ef4444'
  },
  {
    id: 'g11',
    projectId: 'p2',
    projectName: 'Centre Commercial Les Halles',
    title: 'Travaux Second Oeuvre',
    description: 'Cloisons, réseaux, finitions',
    startDate: '2026-01-01',
    endDate: '2026-09-30',
    progress: 30,
    status: 'in-progress',
    assigneeIds: ['t1', 't2', 't4', 't5'],
    dependencies: ['g10'],
    milestone: false,
    reminder: 'Réunion de chantier hebdomadaire le lundi',
    reminderDate: '2026-03-02',
    phase: 'construction',
    color: '#ef4444'
  },
  {
    id: 'g12',
    projectId: 'p2',
    projectName: 'Centre Commercial Les Halles',
    title: 'Livraison Centre Commercial',
    description: 'Réception des travaux et livraison',
    startDate: '2026-12-15',
    endDate: '2026-12-15',
    progress: 0,
    status: 'not-started',
    assigneeIds: ['t1'],
    dependencies: ['g11'],
    milestone: true,
    reminder: 'Préparer dossier des ouvrages exécutés (DOE)',
    reminderDate: '2026-11-01',
    phase: 'post-construction',
    color: '#f59e0b'
  }
];

export const seedContacts: Contact[] = [
  {
    id: 'c1',
    type: 'client',
    company: '',
    firstName: 'Jean-Pierre',
    lastName: 'Moreau',
    email: 'jp.moreau@email.fr',
    phone: '04 50 12 34 56',
    mobile: '06 12 34 56 78',
    address: '12 Route des Crêtes',
    city: 'Annecy',
    country: 'France',
    notes: 'Client exigeant mais de confiance. Préférence pour les RDV en fin de semaine.',
    projectIds: ['p1'],
    tags: ['VIP', 'Résidentiel'],
    createdAt: '2025-01-10T09:00:00Z',
    updatedAt: '2026-01-05T10:00:00Z'
  },
  {
    id: 'c2',
    type: 'client',
    company: 'Immobilier Durand SA',
    firstName: 'Frédéric',
    lastName: 'Durand',
    email: 'f.durand@durand-immo.fr',
    phone: '04 72 45 67 89',
    mobile: '06 98 76 54 32',
    address: '25 Rue de la Part-Dieu',
    city: 'Lyon',
    country: 'France',
    notes: 'Promoteur sérieux, plusieurs projets potentiels en cours de négociation.',
    projectIds: ['p2'],
    tags: ['Promoteur', 'Commercial'],
    createdAt: '2024-03-01T09:00:00Z',
    updatedAt: '2026-02-01T10:00:00Z'
  },
  {
    id: 'c3',
    type: 'authority',
    company: 'Mairie de Grenoble - Direction Patrimoine',
    firstName: 'Isabelle',
    lastName: 'Bertrand',
    email: 'i.bertrand@grenoble.fr',
    phone: '04 76 78 91 23',
    mobile: '',
    address: 'Hôtel de Ville, Place Verdun',
    city: 'Grenoble',
    country: 'France',
    notes: 'Responsable maîtrise d\'ouvrage publique. Très professionnelle.',
    projectIds: ['p3'],
    tags: ['Collectivité', 'Marché public'],
    createdAt: '2025-05-15T09:00:00Z',
    updatedAt: '2026-01-20T10:00:00Z'
  },
  {
    id: 'c4',
    type: 'client',
    company: 'Habitat Plus',
    firstName: 'Antoine',
    lastName: 'Rousseau',
    email: 'a.rousseau@habitat-plus.fr',
    phone: '04 79 23 45 67',
    mobile: '07 23 45 67 89',
    address: '8 Boulevard des Allobroges',
    city: 'Chambéry',
    country: 'France',
    notes: 'Nouveau client, promoteur régional en développement.',
    projectIds: ['p4'],
    tags: ['Promoteur', 'Résidentiel'],
    createdAt: '2026-01-05T09:00:00Z',
    updatedAt: '2026-02-15T10:00:00Z'
  },
  {
    id: 'c5',
    type: 'client',
    company: 'Alpa Logistics',
    firstName: 'Marc',
    lastName: 'Schneider',
    email: 'm.schneider@alpa-logistics.com',
    phone: '04 74 56 78 90',
    mobile: '06 45 67 89 01',
    address: 'Zone Industrielle Sud, Bâtiment A',
    city: 'Bourg-en-Bresse',
    country: 'France',
    notes: 'Excellent client, projet livré avec satisfaction. À recontacter pour extension.',
    projectIds: ['p2', 'p5'],
    tags: ['Industriel', 'Fidèle'],
    createdAt: '2022-10-01T09:00:00Z',
    updatedAt: '2025-04-10T10:00:00Z'
  },
  {
    id: 'c6',
    type: 'contractor',
    company: 'BTP Alpes Construction',
    firstName: 'Pierre',
    lastName: 'Valentin',
    email: 'p.valentin@btpalpes.fr',
    phone: '04 76 34 56 78',
    mobile: '06 78 90 12 34',
    address: '15 Rue de l\'Industrie',
    city: 'Échirolles',
    country: 'France',
    notes: 'Entreprise générale fiable. Collaboration régulière depuis 5 ans.',
    projectIds: ['p1', 'p3'],
    tags: ['Entreprise générale', 'Fiable'],
    createdAt: '2020-01-15T09:00:00Z',
    updatedAt: '2026-01-05T10:00:00Z'
  },
  {
    id: 'c7',
    type: 'consultant',
    company: 'Bureau d\'Études Thermiques Alpa',
    firstName: 'Claire',
    lastName: 'Fontaine',
    email: 'c.fontaine@bet-alpa.fr',
    phone: '04 76 89 01 23',
    mobile: '06 89 01 23 45',
    address: '42 Cours Berriat',
    city: 'Grenoble',
    country: 'France',
    notes: 'Expert RE2020 et HQE. Partenaire privilégié pour études thermiques.',
    projectIds: ['p1', 'p3'],
    tags: ['BET', 'Thermique', 'RE2020'],
    createdAt: '2021-03-01T09:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z'
  }
];
