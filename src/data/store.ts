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

// ─────────────────────────────────────────────
// SEED DATA
// ─────────────────────────────────────────────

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
    description: 'Villa contemporaine de 350 m² avec vue panoramique sur le lac. Ossature bois, grandes baies vitrées, piscine à débordement et local technique bioclimatique.',
    teamIds: ['t1', 't2', 't3'],
    contactIds: ['c1', 'c6', 'c7'],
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
    description: 'Réhabilitation et extension d\'un centre commercial de 8 000 m². Restructuration complète des circulations, façade rideau, toiture végétalisée et parking silo.',
    teamIds: ['t1', 't2', 't4', 't5'],
    contactIds: ['c2', 'c8', 'c15'],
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
    description: 'Construction d\'une école primaire de 12 classes avec gymnase polyvalent, cantine et espaces extérieurs paysagers. Certification HQE niveau Excellent.',
    teamIds: ['t1', 't3', 't4'],
    contactIds: ['c3', 'c9', 'c16'],
    createdAt: '2025-06-01T09:00:00Z',
    updatedAt: '2026-01-20T11:00:00Z'
  },
  {
    id: 'p4',
    name: 'Résidence Les Cèdres',
    client: 'Habitat Plus',
    type: 'residential',
    status: 'tender',
    budget: 5600000,
    startDate: '2026-03-01',
    endDate: '2028-03-31',
    address: 'ZAC Nord, 73000 Chambéry',
    description: 'Résidence de 42 logements BBC-Effinergie+ avec espaces verts privatifs, local vélos, bornes de recharge et toiture photovoltaïque.',
    teamIds: ['t2', 't3', 't6'],
    contactIds: ['c4', 'c10'],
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
    description: 'Entrepôt logistique de 15 000 m² avec 800 m² de bureaux. Structure métallique, quais de chargement, sprinklers, certification BREEAM Very Good.',
    teamIds: ['t1', 't4', 't5'],
    contactIds: ['c5', 'c11'],
    createdAt: '2022-11-01T09:00:00Z',
    updatedAt: '2025-04-05T10:00:00Z'
  },
  {
    id: 'p6',
    name: 'Médiathèque de Meylan',
    client: 'Commune de Meylan',
    type: 'public',
    status: 'design',
    budget: 2800000,
    startDate: '2026-01-15',
    endDate: '2028-04-30',
    address: '2 Allée des Prés, 38240 Meylan',
    description: 'Médiathèque de 1 800 m² : fond livres, espace numérique, salle polyvalente et café littéraire. Architecture en bois lamellé-collé avec lumière zénithale.',
    teamIds: ['t1', 't2', 't3', 't7'],
    contactIds: ['c3', 'c12'],
    createdAt: '2025-12-01T09:00:00Z',
    updatedAt: '2026-03-10T09:00:00Z'
  },
  {
    id: 'p7',
    name: 'Loft Industriel Confluence',
    client: 'SCI Confluences 7',
    type: 'renovation',
    status: 'construction',
    budget: 1250000,
    startDate: '2025-10-01',
    endDate: '2026-09-30',
    address: '18 Rue Suchet, 69002 Lyon',
    description: 'Transformation d\'une ancienne imprimerie en 6 lofts haut de gamme de 120 à 200 m². Conservation des éléments industriels, surélévation d\'un niveau, domotique intégrée.',
    teamIds: ['t2', 't3', 't5'],
    contactIds: ['c13', 'c6'],
    createdAt: '2025-08-01T09:00:00Z',
    updatedAt: '2026-02-20T11:00:00Z'
  },
  {
    id: 'p8',
    name: 'Immeuble de Bureaux Inovallée',
    client: 'Foncière Alpes Capital',
    type: 'commercial',
    status: 'prospect',
    budget: 8900000,
    startDate: '2027-01-01',
    endDate: '2029-06-30',
    address: 'Parc Technologique Inovallée, 38330 Montbonnot',
    description: 'Immeuble de bureaux R+5 de 6 200 m² sur le parc technologique. Certification LEED Gold visée, façade double peau, espace de coworking au rez-de-chaussée.',
    teamIds: ['t1', 't6', 't8'],
    contactIds: ['c14', 'c7'],
    createdAt: '2026-03-01T09:00:00Z',
    updatedAt: '2026-03-15T10:00:00Z'
  },
  {
    id: 'p9',
    name: 'Résidence Senior Les Tilleuls',
    client: 'Groupe Médical Dauphiné',
    type: 'residential',
    status: 'design',
    budget: 7200000,
    startDate: '2026-02-01',
    endDate: '2028-08-31',
    address: '56 Avenue Alsace-Lorraine, 38000 Grenoble',
    description: 'Résidence services pour seniors de 68 logements, salle de soins, espace bien-être et restaurant. Accessibilité PMR totale, jardins thérapeutiques.',
    teamIds: ['t1', 't4', 't6', 't7'],
    contactIds: ['c17', 'c9', 'c16'],
    createdAt: '2025-11-15T09:00:00Z',
    updatedAt: '2026-03-05T14:00:00Z'
  },
  {
    id: 'p10',
    name: 'Hôtel Boutique Vieux Lyon',
    client: 'Lyon Heritage Hotels',
    type: 'renovation',
    status: 'archived',
    budget: 3800000,
    startDate: '2025-04-01',
    endDate: '2026-06-30',
    address: '5 Rue Saint-Jean, 69005 Lyon',
    description: 'Réhabilitation d\'un immeuble classé du XVI\u1d49 siècle en hôtel boutique 4 étoiles de 24 chambres. Contraintes ABF, restauration des canuts et fresques.',
    teamIds: ['t1', 't2', 't9'],
    contactIds: ['c18', 'c6'],
    createdAt: '2024-12-01T09:00:00Z',
    updatedAt: '2025-12-10T10:00:00Z'
  },
  {
    id: 'p11',
    name: 'Complexe Sportif Municipal',
    client: 'Ville de Voiron',
    type: 'public',
    status: 'design',
    budget: 9500000,
    startDate: '2026-04-01',
    endDate: '2029-03-31',
    address: 'Route de la Croix Perrin, 38500 Voiron',
    description: 'Complexe sportif comprenant piscine olympique, salle omnisports, piste d\'athlétisme couverte et espaces de remise en forme. Toiture photovoltaïque 1 200 m².',
    teamIds: ['t1', 't4', 't6', 't8'],
    contactIds: ['c19', 'c15', 'c16'],
    createdAt: '2026-01-10T09:00:00Z',
    updatedAt: '2026-04-01T09:00:00Z'
  },
  {
    id: 'p12',
    name: 'Maison Passive Chartreuse',
    client: 'M. et Mme. Fabre',
    type: 'residential',
    status: 'completed',
    budget: 520000,
    startDate: '2023-06-01',
    endDate: '2024-11-30',
    address: '3 Chemin des Chamois, 38380 Saint-Pierre-de-Chartreuse',
    description: 'Maison passive de 180 m² en ossature bois, certifiée Passivhaus. Triple vitrage, ventilation double flux Zehnder, panneaux solaires thermiques et photovoltaïques.',
    teamIds: ['t2', 't3', 't7'],
    contactIds: ['c20', 'c7'],
    createdAt: '2023-03-01T09:00:00Z',
    updatedAt: '2024-12-10T09:00:00Z'
  }
];

export const seedTenders: TenderResponse[] = [
  {
    id: 'tr1',
    projectId: 'p4',
    projectName: 'Résidence Les Cèdres',
    client: 'Habitat Plus',
    submissionDate: '2026-02-20',
    deadline: '2026-02-28',
    status: 'submitted',
    estimatedFee: 168000,
    notes: 'Projet BBC-Effinergie+ RT2020 avec intégration panneaux solaires. Concurrent principal identifié : Archi Design Studio. Dossier remis en avance. Décision attendue mi-mars.',
    documents: ['Notice technique', 'Planning prévisionnel', 'Références similaires', 'CV équipe', 'Attestation assurance'],
    competitorCount: 4,
    createdAt: '2026-01-20T09:00:00Z',
    updatedAt: '2026-02-20T16:00:00Z'
  },
  {
    id: 'tr2',
    projectId: 'p6',
    projectName: 'Médiathèque de Meylan',
    client: 'Commune de Meylan',
    submissionDate: '',
    deadline: '2026-03-15',
    status: 'draft',
    estimatedFee: 95000,
    notes: 'Concours de maîtrise d\'œuvre ouvert. Phase 1 - Candidature sur références. Préparer book agence mis à jour et maquette numérique.',
    documents: ['Références projets publics', 'CV équipe', 'Attestation capacité financière'],
    competitorCount: 0,
    createdAt: '2026-02-01T09:00:00Z',
    updatedAt: '2026-02-28T14:00:00Z'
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
    notes: 'Remporté avec une offre innovante axée sur la gestion énergétique et la biodiversité. La toiture végétalisée a fait la différence face à 6 concurrents. Taux horaire négocié.',
    documents: ['Dossier complet', 'Planning général', 'Études préliminaires', 'Simulation thermique', 'Notice HQE'],
    competitorCount: 6,
    createdAt: '2024-04-01T09:00:00Z',
    updatedAt: '2024-05-20T10:00:00Z'
  },
  {
    id: 'tr4',
    projectId: 'p10',
    projectName: 'Hôtel Boutique Vieux Lyon',
    client: 'Lyon Heritage Hotels',
    submissionDate: '2025-11-30',
    deadline: '2025-11-30',
    status: 'lost',
    estimatedFee: 220000,
    notes: 'Perdu face au cabinet Berrard & Associés (Paris) qui dispose de plus de références hôtelières 4/5 étoiles. Débrief positif du jury : notre concept créatif était apprécié.',
    documents: ['Concept architectural', 'Étude de faisabilité', 'Perspectives 3D', 'Planning prévisionnel'],
    competitorCount: 5,
    createdAt: '2025-10-01T09:00:00Z',
    updatedAt: '2025-12-05T10:00:00Z'
  },
  {
    id: 'tr5',
    projectId: 'p11',
    projectName: 'Complexe Sportif Municipal',
    client: 'Ville de Voiron',
    submissionDate: '2026-03-18',
    deadline: '2026-03-20',
    status: 'submitted',
    estimatedFee: 285000,
    notes: 'Appel d\'offres ouvert procédure adaptée MAPA. Dossier remis complet le 18/03. Audition jury prévue le 15 avril. Points forts : expérience équipements sportifs p5 et p3.',
    documents: ['Mémoire technique', 'Planning', 'Références sports et loisirs', 'Certificats qualifications', 'CCAP signé'],
    competitorCount: 7,
    createdAt: '2026-02-10T09:00:00Z',
    updatedAt: '2026-03-18T17:30:00Z'
  },
  {
    id: 'tr6',
    projectId: 'p8',
    projectName: 'Immeuble de Bureaux Inovallée',
    client: 'Foncière Alpes Capital',
    submissionDate: '',
    deadline: '2026-06-01',
    status: 'draft',
    estimatedFee: 267000,
    notes: 'Consultation privée sur invitation, 3 agences sélectionnées. Préparer concept LEED Gold avec simulations énergétiques. RDV de présentation fixé au 15 mai.',
    documents: ['Note d\'intention', 'Références tertiaire'],
    competitorCount: 2,
    createdAt: '2026-03-15T09:00:00Z',
    updatedAt: '2026-03-20T10:00:00Z'
  },
  {
    id: 'tr7',
    projectId: '',
    projectName: 'EHPAD Les Acacias - Crolles',
    client: 'Association ADMR Isère',
    submissionDate: '2025-09-12',
    deadline: '2025-09-15',
    status: 'pending',
    estimatedFee: 145000,
    notes: 'Concours restreint pour EHPAD de 80 lits. Résultats attendus fin octobre 2025. Notre offre était la moins-disante sur les honoraires.',
    documents: ['Dossier candidature', 'Concept architectural', 'Planning', 'Attestations'],
    competitorCount: 3,
    createdAt: '2025-08-01T09:00:00Z',
    updatedAt: '2025-09-12T18:00:00Z'
  },
  {
    id: 'tr8',
    projectId: 'p9',
    projectName: 'Résidence Senior Les Tilleuls',
    client: 'Groupe Médical Dauphiné',
    submissionDate: '2025-12-10',
    deadline: '2025-12-15',
    status: 'won',
    estimatedFee: 216000,
    notes: 'Marché remporté après négociation sur les honoraires (-5%) et présentation d\'une approche biophilique pour les jardins thérapeutiques. Démarrage études en février 2026.',
    documents: ['Offre complète', 'Planning phasé', 'Notice accessibilité PMR', 'Références santé', 'Attestation assurance décennale'],
    competitorCount: 4,
    createdAt: '2025-11-01T09:00:00Z',
    updatedAt: '2025-12-20T10:00:00Z'
  },
  {
    id: 'tr9',
    projectId: '',
    projectName: 'ZAC Bonne Extension - 45 logements',
    client: 'Grenoble-Alpes Métropole',
    submissionDate: '',
    deadline: '2026-04-30',
    status: 'draft',
    estimatedFee: 198000,
    notes: 'Concours de maîtrise d\'œuvre pour 45 logements sociaux + commerces de pied d\'immeuble. Phase 1 de présélection en cours. Exigences RE2020 + label E+C-.',
    documents: ['Note de présentation agence'],
    competitorCount: 0,
    createdAt: '2026-03-20T09:00:00Z',
    updatedAt: '2026-04-01T10:00:00Z'
  },
  {
    id: 'tr10',
    projectId: 'p12',
    projectName: 'Maison Passive Chartreuse',
    client: 'M. et Mme. Fabre',
    submissionDate: '2023-05-02',
    deadline: '2023-05-05',
    status: 'won',
    estimatedFee: 36400,
    notes: 'Mission complète sur maison passive. Clients contactés via salon Habitat Durable de Grenoble. Concurrence d\'un seul autre cabinet local. Certification Passivhaus obtenue à la livraison.',
    documents: ['Devis honoraires', 'Contrat MOE signé'],
    competitorCount: 1,
    createdAt: '2023-04-15T09:00:00Z',
    updatedAt: '2023-05-08T10:00:00Z'
  }
];

export const seedSpecs: BuildingSpec[] = [
  {
    id: 'bs1',
    projectId: 'p1',
    projectName: 'Villa Contemporaine Bellevue',
    title: 'CCTP – Lot 01 Gros Œuvre',
    version: '2.1',
    status: 'approved',
    createdBy: 'Thomas Blanc',
    sections: [
      {
        id: 's1',
        title: 'Généralités et objet du marché',
        content: 'Le présent CCTP définit les prescriptions techniques pour l\'exécution des travaux de gros œuvre de la Villa Bellevue. L\'entrepreneur devra se conformer aux DTU en vigueur, aux règles parasismiques (zone 2) et aux prescriptions de l\'étude de sol G2 PRO. Tous les matériaux seront de première qualité avec fiches techniques fournies au maître d\'œuvre.',
        category: 'general',
        order: 1
      },
      {
        id: 's2',
        title: 'Travaux de terrassement et fondations',
        content: 'Terrassement général en déblai sur 1,20 m de profondeur selon plan de masse. Fondations sur semelles filantes en béton armé C25/30 dosé à 350 kg/m³. Profondeur hors-gel à -0,90 m selon étude de sol. Ferraillage HA Fe500 selon plans structure BET. Coulage après contrôle fond de fouilles par le géotechnicien.',
        category: 'structural',
        order: 2
      },
      {
        id: 's3',
        title: 'Murs porteurs et structure',
        content: 'Murs périphériques en parpaings creux 20×20×50 cm classe B40. Béton de remplissage armé tous les 60 cm avec HA12. Chaînages horizontaux 4×HA12 + étriers HA8/20. Chaînages verticaux aux angles et jambes de refend. Conformité DTU 20.1 et NF EN 1996 (Eurocode 6).',
        category: 'structural',
        order: 3
      },
      {
        id: 's4',
        title: 'Dalles et planchers',
        content: 'Dalle de compression 10 cm sur hourdis PSE 16+4. Béton C25/30, treillis soudé ST25. Réservations selon plans techniques. Dalles de terrasses en béton désactivé 15 cm sur hérisson drainant 20 cm. Joint de dilatation tous les 40 m².',
        category: 'structural',
        order: 4
      },
      {
        id: 's5',
        title: 'Façades et enduits extérieurs',
        content: 'Enduit minéral à la chaux hydraulique NHL3.5 en 3 passes (gobetis + corps d\'enduit + finition). Finition grattée ton Pierre Chartreuse, référence Parex V07. Menuiseries aluminium à rupture de pont thermique Uf ≤ 1,0 W/m²K. Allèges et appuis en pierre naturelle calcaire.',
        category: 'exterior',
        order: 5
      },
      {
        id: 's6',
        title: 'Toiture et couverture',
        content: 'Toiture terrasse végétalisée extensive sur étanchéité bicouche soudée. Pente 2% vers relevés. Complexe isolant PIR 180 mm (R ≥ 5,0 m²K/W). Acrotères béton armé H = 0,50 m. Évacuations EP DN100 avec trop-pleins. Toiture zinc pré-patiné en joint debout sur les volumes bas.',
        category: 'exterior',
        order: 6
      }
    ],
    createdAt: '2025-03-01T09:00:00Z',
    updatedAt: '2025-06-15T14:00:00Z'
  },
  {
    id: 'bs2',
    projectId: 'p2',
    projectName: 'Centre Commercial Les Halles',
    title: 'CCTP – Lot 12 CVC et Fluides',
    version: '1.3',
    status: 'review',
    createdBy: 'Marie Dupont',
    sections: [
      {
        id: 's7',
        title: 'Prescriptions générales CVC',
        content: 'Installation de chauffage, ventilation et climatisation conforme à la RE2020. Performance énergétique minimale classe A. Tous les équipements seront dimensionnés selon les calculs de déperditions validés par le BET thermique. Étiquette énergie globale du bâtiment visée : A+.',
        category: 'mechanical',
        order: 1
      },
      {
        id: 's8',
        title: 'Centrale de traitement d\'air (CTA)',
        content: 'CTA double flux à récupération d\'énergie ≥ 85% (selon EN 13053). Filtration G4 + F7 + module UV-C anti-bactérien. Débits réglables par zone selon taux d\'occupation (capteurs CO2 < 900 ppm). Niveau sonore ≤ 35 dB(A) en espace de vente. Maintenance filtre toutes les 2 000 h.',
        category: 'mechanical',
        order: 2
      },
      {
        id: 's9',
        title: 'Distribution hydraulique',
        content: 'Réseau 4 tubes cuivre recuit type UE EN 1057 pour distribution chaud/froid. Calorifugeage laine minérale classe REI 30 épaisseur 50 mm. Régulation par vannes 2 voies motorisées 24V avec retour signal. Intégration GTB Schneider EcoStruxure, protocole BACnet IP.',
        category: 'plumbing',
        order: 3
      },
      {
        id: 's10',
        title: 'Production de froid et pompes à chaleur',
        content: 'Groupe de production frigorifique VRF Daikin VRV 5 – 4 unités extérieures en toiture (zone technique). Puissance frigorifique totale 320 kW. Fluide frigorigène R-32 (GWP = 675). SCOP ≥ 4,2 en mode chauffage. Relevé des performances assuré par sonde comptage energy.',
        category: 'mechanical',
        order: 4
      },
      {
        id: 's11',
        title: 'Plomberie sanitaire',
        content: 'Alimentation eau froide DN50 depuis comptage général. Réseau EU/EV en PVC CR8 Ø 100. WC suspendus Grohe Sensia Arena PMR dans les zones accessibles. Chauffe-eau thermodynamique 300 L pour locaux du personnel. Débourbeur–déshuileur en chaufferie.',
        category: 'plumbing',
        order: 5
      }
    ],
    createdAt: '2024-07-01T09:00:00Z',
    updatedAt: '2026-01-15T10:00:00Z'
  },
  {
    id: 'bs3',
    projectId: 'p3',
    projectName: 'École Primaire Jean Moulin',
    title: 'CCTP – Lot 07 Électricité CFO/CFA',
    version: '1.0',
    status: 'draft',
    createdBy: 'Lucas Martin',
    sections: [
      {
        id: 's12',
        title: 'Généralités et réglementation',
        content: 'L\'installation électrique sera réalisée conformément à la norme NF C 15-100, aux prescriptions EDF, aux règlements d\'accessibilité ERP type R et aux exigences RE2020. L\'établissement recevant du public de 3e catégorie impose la mise en place d\'un système de sécurité incendie SSI de catégorie A.',
        category: 'electrical',
        order: 1
      },
      {
        id: 's13',
        title: 'Tableau général basse tension (TGBT)',
        content: 'TGBT IP55 en acier galvanisé, 4 colonnes 18 modules. Jeu de barres 800 A, disjoncteur général 630 A. Comptage active + réactive. Sectionneurs de départ par circuit. Système de surveillance d\'énergie PM9 Schneider avec archivage des courbes de charge 24 mois.',
        category: 'electrical',
        order: 2
      },
      {
        id: 's14',
        title: 'Éclairage salles de classe',
        content: 'Luminaires LED dalles 600×600 mm, flux lumineux 4 000 lm, IRC ≥ 90, température de couleur 4 000 K. Éclairement moyen E = 500 lux sur plan travail, UGR ≤ 19. Commande par détecteur de présence + sonde de luminosité (DALI). Réduction automatique à 30% quand la salle est vide.',
        category: 'electrical',
        order: 3
      },
      {
        id: 's15',
        title: 'Sûreté et contrôle d\'accès',
        content: 'Contrôle d\'accès biométrique (empreinte + badge RFID 13,56 MHz) sur l\'entrée principale et le portail. Interphonie vidéo couleur avec enregistrement 30 jours. Vidéosurveillance : 12 caméras IP 5 Mpx avec détection périmétrique IA. Câblage catégorie 6A S/FTP pour réseau informatique pédagogique.',
        category: 'electrical',
        order: 4
      }
    ],
    createdAt: '2025-10-01T09:00:00Z',
    updatedAt: '2026-02-10T11:00:00Z'
  },
  {
    id: 'bs4',
    projectId: 'p6',
    projectName: 'Médiathèque de Meylan',
    title: 'CCTP – Lot 03 Charpente et Menuiseries Bois',
    version: '1.1',
    status: 'review',
    createdBy: 'Thomas Blanc',
    sections: [
      {
        id: 's16',
        title: 'Charpente lamellée-collée',
        content: 'Structure principale en bois lamellé-collé GL28h (épicéa certifié PEFC). Poutres maîtresses portée 18 m section 22×90 cm. Poteaux 20×20 cm avec platines acier galvanisé. Assemblages broches inox Ø 20 mm. Traitement fongicide classe 2 NF B 51-011. Plans signés par bureau de contrôle agréé.',
        category: 'structural',
        order: 1
      },
      {
        id: 's17',
        title: 'Éclairage zénithal',
        content: 'Shed de toiture double pente 35°/20° avec vitrage feuilleté SGG Stadip 44.2 antisolaire. Lame d\'air ventilée 80 mm. Ouvrants motorisés avec détecteur de pluie pour ventilation nocturne passive. Facteur solaire g ≤ 0,30. Transmission lumineuse TL ≥ 0,62.',
        category: 'architectural',
        order: 2
      },
      {
        id: 's18',
        title: 'Menuiseries intérieures bois',
        content: 'Portes intérieures en chêne massif huilé, âme pleine 45 mm. Quincaillerie Hafele inox brossé. Façades vitrées des espaces audiovisuels en chêne lamellé avec vitrages acoustiques 44.2 Rw 44 dB. Boiseries de rayonnages intégrées sur mesure (chêne + MDF laqué blanc).',
        category: 'finishes',
        order: 3
      }
    ],
    createdAt: '2026-02-01T09:00:00Z',
    updatedAt: '2026-03-08T15:00:00Z'
  },
  {
    id: 'bs5',
    projectId: 'p9',
    projectName: 'Résidence Senior Les Tilleuls',
    title: 'CCTP – Lot 05 Aménagements intérieurs et accessibilité',
    version: '1.2',
    status: 'approved',
    createdBy: 'Marie Dupont',
    sections: [
      {
        id: 's19',
        title: 'Exigences PMR et réglementation',
        content: 'L\'ensemble des aménagements respecte la réglementation ERP – établissements recevant du public de type J (résidence autonomie). Loi du 11 février 2005, décret du 17 mai 2006 et arrêté du 8 décembre 2014. Cheminement 100% accessible, largeur minimum 1,40 m. Portes 90 cm minimum. Dispositifs d\'appel malade dans chaque logement et sanitaire.',
        category: 'general',
        order: 1
      },
      {
        id: 's20',
        title: 'Revêtements de sols',
        content: 'Circulations communes : carrelage grès cérame rectifié 60×60 R11 antidérapant (norme NF P 98-301). Logements : parquet contrecollé chêne 15 mm colle sur chape, classe UPEC U3P2E2C2. Salle de bains : carrelage mosaïque 5×5 R12 avec bande podotactile au seuil de douche.',
        category: 'finishes',
        order: 2
      },
      {
        id: 's21',
        title: 'Équipements salles de bains',
        content: 'Douche à l\'italienne avec siège rabattable inox et barres d\'appui horizontales + verticales Ø 32 mm. Vasque semi-encastrée H = 0,80 m, espace libre dessous 0,30 m pour fauteuil. Robinetterie à levier allongé. Alarme tirette Legrand avec voyant lumineux et répétiteur en couloir.',
        category: 'plumbing',
        order: 3
      },
      {
        id: 's22',
        title: 'Jardins thérapeutiques',
        content: 'Cheminement extérieur en béton désactivé R11, largeur 1,60 m, pente max 4%. Mobilier urbain avec assises confortables et dossiers (hauteur 0,45 m). Plantes aromatiques et médicinales en bacs surélevés H = 0,75 m. Pergola bois RT2012 avec toile tendue SL3 pour ombrage estival. Luminaires solaires balisage nocturne.',
        category: 'site',
        order: 4
      }
    ],
    createdAt: '2026-02-15T09:00:00Z',
    updatedAt: '2026-03-20T14:00:00Z'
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
    specialization: 'Architecture résidentielle, patrimoine et direction de projet',
    projectIds: ['p1', 'p2', 'p3', 'p5', 'p6', 'p8', 'p9', 'p10', 'p11'],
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
    specialization: 'Architecture commerciale, BIM et maîtrise d\'œuvre d\'exécution',
    projectIds: ['p1', 'p2', 'p4', 'p6', 'p7', 'p10', 'p12'],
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
    specialization: 'Design intérieur, scénographie et aménagements haut de gamme',
    projectIds: ['p1', 'p3', 'p4', 'p6', 'p7', 'p12'],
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
    specialization: 'Structure, génie civil et calculs parasismiques',
    projectIds: ['p2', 'p3', 'p5', 'p9', 'p11'],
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
    specialization: 'Rendu 3D, modélisation Revit et infographie',
    projectIds: ['p2', 'p5', 'p7'],
    avatar: 'EL',
    availability: 'available',
    createdAt: '2025-09-01T09:00:00Z'
  },
  {
    id: 't6',
    firstName: 'Alexandre',
    lastName: 'Garnier',
    role: 'architect',
    email: 'alexandre.garnier@archimanager.fr',
    phone: '04 76 12 34 61',
    specialization: 'Architecture publique, ERP et accessibilité PMR',
    projectIds: ['p4', 'p8', 'p9', 'p11'],
    avatar: 'AG',
    availability: 'busy',
    createdAt: '2022-01-10T09:00:00Z'
  },
  {
    id: 't7',
    firstName: 'Camille',
    lastName: 'Roux',
    role: 'designer',
    email: 'camille.roux@archimanager.fr',
    phone: '04 76 12 34 62',
    specialization: 'Architecture biophilique, paysage et jardins thérapeutiques',
    projectIds: ['p6', 'p9', 'p12'],
    avatar: 'CR',
    availability: 'available',
    createdAt: '2023-04-01T09:00:00Z'
  },
  {
    id: 't8',
    firstName: 'Julien',
    lastName: 'Perez',
    role: 'engineer',
    email: 'julien.perez@archimanager.fr',
    phone: '04 76 12 34 63',
    specialization: 'Performance énergétique, RE2020, certification LEED et BREEAM',
    projectIds: ['p8', 'p11'],
    avatar: 'JP',
    availability: 'available',
    createdAt: '2024-02-15T09:00:00Z'
  },
  {
    id: 't9',
    firstName: 'Nathalie',
    lastName: 'Chevalier',
    role: 'consultant',
    email: 'nathalie.chevalier@archimanager.fr',
    phone: '04 76 12 34 64',
    specialization: 'Restauration du patrimoine, monuments historiques et ABF',
    projectIds: ['p10'],
    avatar: 'NC',
    availability: 'on-leave',
    createdAt: '2021-09-01T09:00:00Z'
  }
];

export const seedTasks: GanttTask[] = [
  // ── Projet p1 – Villa Contemporaine Bellevue ──
  {
    id: 'g1',
    projectId: 'p1',
    projectName: 'Villa Contemporaine Bellevue',
    title: 'Études préliminaires',
    description: 'Analyse du site, relevés topographiques et cadastraux, programme détaillé',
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
    title: 'Esquisse – APS',
    description: 'Avant-projet sommaire avec 3 variantes de parti architectural',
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
    title: 'Validation APS client',
    description: 'Présentation maquette 3D et validation client de la variante retenue',
    startDate: '2025-05-31',
    endDate: '2025-05-31',
    progress: 100,
    status: 'completed',
    assigneeIds: ['t1'],
    dependencies: ['g2'],
    milestone: true,
    reminder: 'Préparer maquette physique 1/100 pour présentation',
    reminderDate: '2025-05-28',
    phase: 'schematic',
    color: '#f59e0b'
  },
  {
    id: 'g4',
    projectId: 'p1',
    projectName: 'Villa Contemporaine Bellevue',
    title: 'APD – Avant-projet définitif',
    description: 'Développement détaillé : plans 1/50, façades, coupes, notice descriptive',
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
    description: 'Constitution et dépôt du PC – plans réglementaires, notice sécurité',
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
    description: 'Jalon – PC obtenu et affiché',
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
    title: 'PRO – DCE',
    description: 'Plans d\'exécution 1/20 et dossier de consultation des entreprises',
    startDate: '2026-02-16',
    endDate: '2026-04-30',
    progress: 45,
    status: 'in-progress',
    assigneeIds: ['t1', 't2', 't4'],
    dependencies: ['g6'],
    milestone: false,
    reminder: 'Coordonner avec bureau d\'études structure',
    reminderDate: '2026-03-01',
    phase: 'construction-docs',
    color: '#3b82f6'
  },
  {
    id: 'g8',
    projectId: 'p1',
    projectName: 'Villa Contemporaine Bellevue',
    title: 'Appel d\'offres entreprises',
    description: 'Consultation 8 entreprises par lot, analyse des offres et rapport comparatif',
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

  // ── Projet p2 – Centre Commercial Les Halles ──
  {
    id: 'g9',
    projectId: 'p2',
    projectName: 'Centre Commercial Les Halles',
    title: 'Études de structure',
    description: 'Calculs Eurocode, plans de coffrage et armatures, descente de charges',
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
    title: 'Travaux Gros Œuvre',
    description: 'Phase fondations, voiles béton, dalles et charpente métallique',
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
    title: 'Travaux Second Œuvre',
    description: 'Cloisons, faux-plafonds, réseaux CVC et finitions intérieures',
    startDate: '2026-01-01',
    endDate: '2026-09-30',
    progress: 30,
    status: 'in-progress',
    assigneeIds: ['t1', 't2', 't4', 't5'],
    dependencies: ['g10'],
    milestone: false,
    reminder: 'Réunion de chantier hebdomadaire le lundi 8h30',
    reminderDate: '2026-03-02',
    phase: 'construction',
    color: '#ef4444'
  },
  {
    id: 'g12',
    projectId: 'p2',
    projectName: 'Centre Commercial Les Halles',
    title: 'Livraison Centre Commercial',
    description: 'Réception des travaux, levée des réserves et remise des DOE',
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
  },

  // ── Projet p3 – École Primaire Jean Moulin ──
  {
    id: 'g13',
    projectId: 'p3',
    projectName: 'École Primaire Jean Moulin',
    title: 'Programme et études préliminaires',
    description: 'Validation du programme pédagogique avec la Mairie, capacités et surfaces',
    startDate: '2025-06-01',
    endDate: '2025-07-31',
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
    id: 'g14',
    projectId: 'p3',
    projectName: 'École Primaire Jean Moulin',
    title: 'Études de conception APS/APD',
    description: 'Schématique puis développement, intégration label HQE',
    startDate: '2025-08-01',
    endDate: '2025-11-30',
    progress: 100,
    status: 'completed',
    assigneeIds: ['t1', 't3', 't4'],
    dependencies: ['g13'],
    milestone: false,
    reminder: '',
    reminderDate: '',
    phase: 'design-development',
    color: '#10b981'
  },
  {
    id: 'g15',
    projectId: 'p3',
    projectName: 'École Primaire Jean Moulin',
    title: 'Dépôt dossier Permis de Construire',
    description: 'Constitution et dépôt du PC – ERP type R 3e catégorie',
    startDate: '2025-12-01',
    endDate: '2026-01-31',
    progress: 100,
    status: 'completed',
    assigneeIds: ['t1', 't4'],
    dependencies: ['g14'],
    milestone: false,
    reminder: '',
    reminderDate: '',
    phase: 'construction-docs',
    color: '#3b82f6'
  },
  {
    id: 'g16',
    projectId: 'p3',
    projectName: 'École Primaire Jean Moulin',
    title: 'Instruction PC – Attente ABF',
    description: 'Suivi instruction urbanisme et retour Architecte des Bâtiments de France',
    startDate: '2026-02-01',
    endDate: '2026-05-31',
    progress: 60,
    status: 'in-progress',
    assigneeIds: ['t1'],
    dependencies: ['g15'],
    milestone: false,
    reminder: 'Relancer la mairie si pas de retour ABF avant le 15/03',
    reminderDate: '2026-03-15',
    phase: 'construction-docs',
    color: '#f97316'
  },

  // ── Projet p6 – Médiathèque de Meylan ──
  {
    id: 'g17',
    projectId: 'p6',
    projectName: 'Médiathèque de Meylan',
    title: 'Études préliminaires et programme',
    description: 'Étude de faisabilité, programme culturel, analyse des besoins DSI',
    startDate: '2026-01-15',
    endDate: '2026-02-28',
    progress: 100,
    status: 'completed',
    assigneeIds: ['t1', 't3', 't7'],
    dependencies: [],
    milestone: false,
    reminder: '',
    reminderDate: '',
    phase: 'pre-design',
    color: '#6366f1'
  },
  {
    id: 'g18',
    projectId: 'p6',
    projectName: 'Médiathèque de Meylan',
    title: 'Esquisse et APS',
    description: 'Concept architectural bois lamellé-collé, éclairage zénithal',
    startDate: '2026-03-01',
    endDate: '2026-05-31',
    progress: 35,
    status: 'in-progress',
    assigneeIds: ['t1', 't2', 't3'],
    dependencies: ['g17'],
    milestone: false,
    reminder: 'Présentation intermédiaire au comité de pilotage le 15/04',
    reminderDate: '2026-04-10',
    phase: 'schematic',
    color: '#8b5cf6'
  },
  {
    id: 'g19',
    projectId: 'p6',
    projectName: 'Médiathèque de Meylan',
    title: 'APD et dépôt PC',
    description: 'Avant-projet définitif, plans réglementaires et dossier PC',
    startDate: '2026-06-01',
    endDate: '2026-10-31',
    progress: 0,
    status: 'not-started',
    assigneeIds: ['t1', 't2', 't4'],
    dependencies: ['g18'],
    milestone: false,
    reminder: '',
    reminderDate: '',
    phase: 'design-development',
    color: '#10b981'
  },

  // ── Projet p7 – Loft Industriel Confluence ──
  {
    id: 'g20',
    projectId: 'p7',
    projectName: 'Loft Industriel Confluence',
    title: 'Diagnostic bâtiment et relevés',
    description: 'Relevé de l\'existant, diagnostic structure, amiante, plomb et acoustique',
    startDate: '2025-08-01',
    endDate: '2025-08-31',
    progress: 100,
    status: 'completed',
    assigneeIds: ['t2', 't5'],
    dependencies: [],
    milestone: false,
    reminder: '',
    reminderDate: '',
    phase: 'pre-design',
    color: '#6366f1'
  },
  {
    id: 'g21',
    projectId: 'p7',
    projectName: 'Loft Industriel Confluence',
    title: 'Permis de construire et déclaration AT',
    description: 'PC de réhabilitation + déclaration de travaux pour surélévation',
    startDate: '2025-09-01',
    endDate: '2025-09-30',
    progress: 100,
    status: 'completed',
    assigneeIds: ['t2'],
    dependencies: ['g20'],
    milestone: false,
    reminder: '',
    reminderDate: '',
    phase: 'construction-docs',
    color: '#3b82f6'
  },
  {
    id: 'g22',
    projectId: 'p7',
    projectName: 'Loft Industriel Confluence',
    title: 'Gros Œuvre et surélévation',
    description: 'Travaux de renforcement structure, démolitions sélectives et surélévation R+1',
    startDate: '2025-10-15',
    endDate: '2026-03-31',
    progress: 70,
    status: 'in-progress',
    assigneeIds: ['t2', 't3', 't5'],
    dependencies: ['g21'],
    milestone: false,
    reminder: 'Contrôle levée de réserves structure avant bardage',
    reminderDate: '2026-03-01',
    phase: 'construction',
    color: '#ef4444'
  },
  {
    id: 'g23',
    projectId: 'p7',
    projectName: 'Loft Industriel Confluence',
    title: 'Aménagements intérieurs lofts',
    description: 'Cloisonnement, domotique KNX, cuisines et salles de bains sur mesure',
    startDate: '2026-04-01',
    endDate: '2026-08-31',
    progress: 0,
    status: 'not-started',
    assigneeIds: ['t2', 't3'],
    dependencies: ['g22'],
    milestone: false,
    reminder: '',
    reminderDate: '',
    phase: 'construction',
    color: '#ef4444'
  },

  // ── Projet p9 – Résidence Senior Les Tilleuls ──
  {
    id: 'g24',
    projectId: 'p9',
    projectName: 'Résidence Senior Les Tilleuls',
    title: 'Programme et faisabilité',
    description: 'Programme médical et social, étude de faisabilité architecturale',
    startDate: '2025-12-01',
    endDate: '2026-01-31',
    progress: 100,
    status: 'completed',
    assigneeIds: ['t1', 't6', 't7'],
    dependencies: [],
    milestone: false,
    reminder: '',
    reminderDate: '',
    phase: 'pre-design',
    color: '#6366f1'
  },
  {
    id: 'g25',
    projectId: 'p9',
    projectName: 'Résidence Senior Les Tilleuls',
    title: 'Conception APS – APD',
    description: 'Plans masse, APS validé par le Groupe Médical Dauphiné, développement APD',
    startDate: '2026-02-01',
    endDate: '2026-06-30',
    progress: 20,
    status: 'in-progress',
    assigneeIds: ['t1', 't4', 't6', 't7'],
    dependencies: ['g24'],
    milestone: false,
    reminder: 'Réunion coordination BET acoustique + thermique en avril',
    reminderDate: '2026-04-05',
    phase: 'design-development',
    color: '#10b981'
  },
  {
    id: 'g26',
    projectId: 'p9',
    projectName: 'Résidence Senior Les Tilleuls',
    title: 'Dépôt Permis de Construire',
    description: 'Dossier PC complet ERP type J + notice accessibilité',
    startDate: '2026-07-01',
    endDate: '2026-08-31',
    progress: 0,
    status: 'not-started',
    assigneeIds: ['t1', 't6'],
    dependencies: ['g25'],
    milestone: false,
    reminder: '',
    reminderDate: '',
    phase: 'construction-docs',
    color: '#3b82f6'
  }
];

export const seedContacts: Contact[] = [
  // CLIENTS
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
    notes: 'Client exigeant mais de confiance. Suivi hebdomadaire par e-mail. Préférence pour les RDV le vendredi après-midi. A exprimé un intérêt pour un projet de chalet en Haute-Savoie.',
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
    notes: 'Promoteur sérieux, plusieurs projets potentiels en cours de négociation. Intérêt déclaré pour un programme mixte bureaux/logements sur Villeurbanne. Budget estimé : 18 M€.',
    projectIds: ['p2'],
    tags: ['Promoteur', 'Commercial', 'Fidèle'],
    createdAt: '2024-03-01T09:00:00Z',
    updatedAt: '2026-02-01T10:00:00Z'
  },
  {
    id: 'c3',
    type: 'authority',
    company: 'Mairie de Grenoble – Direction du Patrimoine',
    firstName: 'Isabelle',
    lastName: 'Bertrand',
    email: 'i.bertrand@grenoble.fr',
    phone: '04 76 78 91 23',
    mobile: '',
    address: 'Hôtel de Ville, Place Verdun',
    city: 'Grenoble',
    country: 'France',
    notes: 'Responsable maîtrise d\'ouvrage publique. Très professionnelle, délais de réponse sous 48 h. Suit également le dossier médiathèque de Meylan à titre consultatif.',
    projectIds: ['p3', 'p6'],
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
    notes: 'Nouveau client, promoteur régional en plein développement. Souhaite signer un accord-cadre pour 3 opérations sur Savoie/Isère sur les 5 prochaines années.',
    projectIds: ['p4'],
    tags: ['Promoteur', 'Résidentiel', 'Fidéliser'],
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
    notes: 'Excellent client, projet p5 livré avec satisfaction. A confirmé une extension de 5 000 m² de l\'entrepôt pour 2027. Budget estimé 2,2 M€. À recontacter en septembre 2026.',
    projectIds: ['p2', 'p5'],
    tags: ['Industriel', 'Fidèle', 'Extension prévue'],
    createdAt: '2022-10-01T09:00:00Z',
    updatedAt: '2025-04-10T10:00:00Z'
  },
  // CONTRACTORS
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
    notes: 'Entreprise générale fiable, collaboration régulière depuis 2020. Qualifiée Qualibat 2112 (gros œuvre). Remporte systématiquement nos lots gros œuvre. Références béton architectonique.',
    projectIds: ['p1', 'p3', 'p7', 'p10'],
    tags: ['Entreprise générale', 'Gros œuvre', 'Fiable'],
    createdAt: '2020-01-15T09:00:00Z',
    updatedAt: '2026-01-05T10:00:00Z'
  },
  {
    id: 'c7',
    type: 'consultant',
    company: 'BET Thermique Alpa',
    firstName: 'Claire',
    lastName: 'Fontaine',
    email: 'c.fontaine@bet-alpa.fr',
    phone: '04 76 89 01 23',
    mobile: '06 89 01 23 45',
    address: '42 Cours Berriat',
    city: 'Grenoble',
    country: 'France',
    notes: 'Expert RE2020 et HQE, certifié LEED AP BD+C. Partenaire privilégié pour études thermiques et simulations STD EnergyPlus. Délai moyen de rendu : 3 semaines.',
    projectIds: ['p1', 'p3', 'p8', 'p12'],
    tags: ['BET', 'Thermique', 'RE2020', 'LEED'],
    createdAt: '2021-03-01T09:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z'
  },
  // CLIENTS (suite)
  {
    id: 'c8',
    type: 'client',
    company: 'Immobilier Durand SA',
    firstName: 'Sophie',
    lastName: 'Durand-Leclerc',
    email: 's.durand@durand-immo.fr',
    phone: '04 72 45 67 90',
    mobile: '06 11 22 33 44',
    address: '25 Rue de la Part-Dieu',
    city: 'Lyon',
    country: 'France',
    notes: 'Directrice de projets chez Durand SA, interlocutrice principale pour le suivi opérationnel du centre commercial. Très réactive par Teams.',
    projectIds: ['p2'],
    tags: ['Promoteur', 'Commercial'],
    createdAt: '2024-04-01T09:00:00Z',
    updatedAt: '2026-02-01T10:00:00Z'
  },
  {
    id: 'c9',
    type: 'authority',
    company: 'DDTM Isère',
    firstName: 'Bruno',
    lastName: 'Auclair',
    email: 'b.auclair@ddtm38.gouv.fr',
    phone: '04 76 70 80 90',
    mobile: '',
    address: '17 Boulevard Joseph Vallier',
    city: 'Grenoble',
    country: 'France',
    notes: 'Instructeur permis de construire p3 et p9. Connaît bien notre agence. Délai d\'instruction moyen observé : 2 mois. Convocation à la CDAC pour les projets > 1 000 m² SDP.',
    projectIds: ['p3', 'p9'],
    tags: ['Administration', 'Urbanisme', 'PC'],
    createdAt: '2025-07-01T09:00:00Z',
    updatedAt: '2026-02-20T10:00:00Z'
  },
  // SUPPLIERS
  {
    id: 'c10',
    type: 'supplier',
    company: 'Menuiseries Alpex',
    firstName: 'Romain',
    lastName: 'Bourcier',
    email: 'r.bourcier@alpex-menuiseries.fr',
    phone: '04 79 33 44 55',
    mobile: '06 33 44 55 66',
    address: 'ZAC Chartreuse, Rue des Artisans',
    city: 'Pontcharra',
    country: 'France',
    notes: 'Fabricant de menuiseries aluminium et bois-alu sur mesure. Certifié ACOTHERM Th9 Ac3. Tarifs négociés pour les projets > 50 fenêtres. Délai de fabrication : 6 semaines.',
    projectIds: ['p4', 'p6'],
    tags: ['Menuiseries', 'Aluminium', 'Partenaire'],
    createdAt: '2023-09-01T09:00:00Z',
    updatedAt: '2026-01-15T10:00:00Z'
  },
  {
    id: 'c11',
    type: 'contractor',
    company: 'Métal Concept Rhône-Alpes',
    firstName: 'Didier',
    lastName: 'Grange',
    email: 'd.grange@metalconcept.fr',
    phone: '04 74 88 99 00',
    mobile: '06 55 66 77 88',
    address: '3 Impasse des Forgerons',
    city: 'Ambérieu-en-Bugey',
    country: 'France',
    notes: 'Charpentier métallique pour structures industrielles. Certifié OPQCB. A réalisé toute la charpente de l\'entrepôt p5. Prix compétitifs, sérieux sur les délais.',
    projectIds: ['p5'],
    tags: ['Charpente métallique', 'Industriel'],
    createdAt: '2022-12-01T09:00:00Z',
    updatedAt: '2025-04-01T10:00:00Z'
  },
  {
    id: 'c12',
    type: 'authority',
    company: 'Commune de Meylan',
    firstName: 'Véronique',
    lastName: 'Chabert',
    email: 'v.chabert@meylan.fr',
    phone: '04 76 90 65 00',
    mobile: '',
    address: '2 Allée des Prés',
    city: 'Meylan',
    country: 'France',
    notes: 'Directrice des services techniques. Pilote le projet de médiathèque. Réunion mensuelle du comité de pilotage. Exige des comptes-rendus dans les 5 jours ouvrés.',
    projectIds: ['p6'],
    tags: ['Collectivité', 'Marché public', 'Culture'],
    createdAt: '2025-12-10T09:00:00Z',
    updatedAt: '2026-03-05T10:00:00Z'
  },
  {
    id: 'c13',
    type: 'client',
    company: 'SCI Confluences 7',
    firstName: 'Éric',
    lastName: 'Vidal',
    email: 'e.vidal@sci-confluences.fr',
    phone: '04 78 12 00 34',
    mobile: '06 77 88 99 00',
    address: '38 Quai Victor Augagneur',
    city: 'Lyon',
    country: 'France',
    notes: 'Investisseur immobilier, SCI détenue à 50% avec un associé belge. Très axé sur le ROI et les délais. Souhaite la livraison avant septembre 2026 pour mise en location.',
    projectIds: ['p7'],
    tags: ['Investisseur', 'Rénovation', 'Premium'],
    createdAt: '2025-07-15T09:00:00Z',
    updatedAt: '2026-02-10T10:00:00Z'
  },
  {
    id: 'c14',
    type: 'client',
    company: 'Foncière Alpes Capital',
    firstName: 'Thierry',
    lastName: 'Magnin',
    email: 't.magnin@alpes-capital.fr',
    phone: '04 76 56 78 90',
    mobile: '06 56 78 90 12',
    address: '10 Place de Verdun',
    city: 'Grenoble',
    country: 'France',
    notes: 'Directeur fonds immobilier. Vise une valorisation LEED Gold pour attirer les locataires tech du parc Inovallée. Budget flexible si la certification est atteinte.',
    projectIds: ['p8'],
    tags: ['Foncière', 'Tertiaire', 'LEED'],
    createdAt: '2026-02-20T09:00:00Z',
    updatedAt: '2026-03-10T10:00:00Z'
  },
  // CONSULTANTS
  {
    id: 'c15',
    type: 'consultant',
    company: 'BET Acoustique Sonorités',
    firstName: 'Maxime',
    lastName: 'Leclercq',
    email: 'm.leclercq@sonorites-bet.fr',
    phone: '04 72 30 40 50',
    mobile: '06 30 40 50 60',
    address: '7 Rue Garibaldi',
    city: 'Lyon',
    country: 'France',
    notes: 'Acousticien agréé, spécialiste ERP et bâtiments de commerce. Collaboration sur p2 et p11. Rend des rapports très détaillés. Disponible pour simulations en phase APS.',
    projectIds: ['p2', 'p11'],
    tags: ['BET', 'Acoustique', 'ERP'],
    createdAt: '2023-06-01T09:00:00Z',
    updatedAt: '2026-01-20T10:00:00Z'
  },
  {
    id: 'c16',
    type: 'consultant',
    company: 'Contrôle Bâtiment Véritas',
    firstName: 'Sandrine',
    lastName: 'Perrot',
    email: 's.perrot@veritech-cb.fr',
    phone: '04 76 44 55 66',
    mobile: '06 44 55 66 77',
    address: '12 Avenue de Constantine',
    city: 'Grenoble',
    country: 'France',
    notes: 'Bureau de contrôle agréé catégories A, B et C. Contrôleur technique attitré sur p3, p9 et p11. Missions SPS + CT. Très rigoureux, réunions de coordination mensuelles.',
    projectIds: ['p3', 'p9', 'p11'],
    tags: ['Bureau de contrôle', 'SPS', 'CT'],
    createdAt: '2022-05-01T09:00:00Z',
    updatedAt: '2026-03-01T10:00:00Z'
  },
  {
    id: 'c17',
    type: 'client',
    company: 'Groupe Médical Dauphiné',
    firstName: 'Laurence',
    lastName: 'Tisserand',
    email: 'l.tisserand@gmd-sante.fr',
    phone: '04 76 47 58 69',
    mobile: '07 47 58 69 80',
    address: '22 Rue Hébert',
    city: 'Grenoble',
    country: 'France',
    notes: 'Directrice générale du Groupe Médical Dauphiné. Gère 4 établissements dans l\'agglomération grenobloise. Décision finale validée en CA. Communication aisée, suit de près la partie jardins.',
    projectIds: ['p9'],
    tags: ['Santé', 'ERP type J', 'PMR'],
    createdAt: '2025-10-01T09:00:00Z',
    updatedAt: '2026-03-01T10:00:00Z'
  },
  {
    id: 'c18',
    type: 'client',
    company: 'Lyon Heritage Hotels',
    firstName: 'Grégoire',
    lastName: 'Astier',
    email: 'g.astier@lyonheritage.com',
    phone: '04 72 57 68 79',
    mobile: '06 57 68 79 80',
    address: '14 Place de la Baleine',
    city: 'Lyon',
    country: 'France',
    notes: 'Propriétaire d\'un groupe de 3 hôtels dans le Vieux-Lyon. Projet p10 perdu face à Berrard & Associés. Relation maintenue – a évoqué un futur projet de restaurant gastronomique.',
    projectIds: ['p10'],
    tags: ['Hôtellerie', 'Patrimoine', 'Prospect futur'],
    createdAt: '2024-10-01T09:00:00Z',
    updatedAt: '2025-12-10T10:00:00Z'
  },
  {
    id: 'c19',
    type: 'authority',
    company: 'Ville de Voiron – Direction des Sports',
    firstName: 'Patrick',
    lastName: 'Lemaire',
    email: 'p.lemaire@ville-voiron.fr',
    phone: '04 76 67 78 89',
    mobile: '',
    address: 'Hôtel de Ville, Place Résistance',
    city: 'Voiron',
    country: 'France',
    notes: 'Directeur des équipements sportifs de la ville. Très enthousiaste sur le projet p11 – a déjà présenté le projet en Conseil Municipal. Budget voté en mars 2026.',
    projectIds: ['p11'],
    tags: ['Collectivité', 'Équipements sportifs', 'Marché public'],
    createdAt: '2026-01-15T09:00:00Z',
    updatedAt: '2026-04-01T10:00:00Z'
  },
  {
    id: 'c20',
    type: 'client',
    company: '',
    firstName: 'Sylvie',
    lastName: 'Fabre',
    email: 's.fabre@email.fr',
    phone: '04 76 92 34 56',
    mobile: '06 92 34 56 78',
    address: '3 Chemin des Chamois',
    city: 'Saint-Pierre-de-Chartreuse',
    country: 'France',
    notes: 'Architecte de profession elle-même (retraitée), très au fait des détails techniques. Très satisfaite de la maison passive p12 – nous a recommandés à deux amis. Référence à valoriser.',
    projectIds: ['p12'],
    tags: ['Résidentiel', 'Passivhaus', 'Prescripteur'],
    createdAt: '2023-02-01T09:00:00Z',
    updatedAt: '2024-12-15T10:00:00Z'
  }
];
