export interface InterventionReport {
  id: string;
  createdAt: string;
  
  // Étape 1 - Informations client
  client: string;
  reference: string;
  clientAddress: string;
  clientContact: string;
  coordinates: string;
  
  // Étape 2 - Techniciens & intervention
  technicians: string[];
  interventionDate: string;
  startTime: string;
  endTime: string;
  
  // Étape 3 - Type d'intervention
  interventionTypes: {
    traitement: boolean;
    controle: boolean;
    reclamation: boolean;
    visite: boolean;
  };
  
  // Étape 4 - Nature de l'intervention
  interventionNatures: {
    deratisation: boolean;
    desinsectisation: boolean;
    deratDesinsectAntiSerp: boolean;
    traitementAntiSerpent: boolean;
    reptiles: boolean;
    desinfection: boolean;
    autre: boolean;
  };
  
  // Étape 5 - Zones d'intervention
  interventionZones: {
    cuisines: boolean;
    zoneExterieure: boolean;
    bureaux: boolean;
    chambres: boolean;
    placards: boolean;
    stocks: boolean;
    bouchesEgouts: boolean;
    refectoires: boolean;
    vestiaires: boolean;
    jardin: boolean;
    armoiresElectriques: boolean;
    terrasses: boolean;
    locauxTechniques: boolean;
    couloirs: boolean;
    escaliers: boolean;
    toilettes: boolean;
    comptoirs: boolean;
    salles: boolean;
    caveSousSol: boolean;
    magasins: boolean;
  };
  
  // Étape 6 - Travaux effectués
  travauxEffectues: {
    insectesVolants: boolean;
    insectesRampants: boolean;
    rongeurs: boolean;
    serpents: boolean;
    scorpions: boolean;
    bacteries: boolean;
    virus: boolean;
    puces: boolean;
    fourmis: boolean;
    mouches: boolean;
  };
  
  // Étape 7 - Techniques utilisées
  techniquesUtilisees: {
    depotPostesRaticides: boolean;
    depotRaticideNu: boolean;
    depotPostesGlu: boolean;
    depotPoudreInsecticide: boolean;
    depotGlu: boolean;
    pulverisationInsecticides: boolean;
    pulverisationDesinfectants: boolean;
    thermonebulisation: boolean;
    depotGelInsecticide: boolean;
    depotRepulsifs: boolean;
    autres: boolean;
  };
  
  // Étape 8 - Produits utilisés
  produitsUtilises: {
    gelInsecticideBlattes: boolean;
    gelInsecticideFourmis: boolean;
    raticide: boolean;
    glu: boolean;
    gluCafard: boolean;
    insecticideLiquidePolyvalent: boolean;
    poudreInsecticide: boolean;
    fumigateurPolyvalent: boolean;
    repulsif: boolean;
    insecticideThermonebulisation: boolean;
    desinfectantBactericide: boolean;
    nomProduits: string;
  };
  
  // Étape 9 - Résultats de l'intervention
  causesInfestation: {
    ras: boolean;
    hygiene: boolean;
    hermetisation: boolean;
    introductionEmballages: boolean;
    introductionMateriels: boolean;
    portesOuvertes: boolean;
  };
  
  hygieneSite: {
    ras: boolean;
    nettoyageInsuffisant: boolean;
    denreesNues: boolean;
    poubelleOuverte: boolean;
    autres: boolean;
  };
  
  // Étape 10 - Sécurité
  incidentChantier: boolean;
  typeIncident: string;
  actionsEntreprises: string;
}

export interface Language {
  code: 'fr' | 'en' | 'ar';
  name: string;
  flag: string;
}

export const LANGUAGES: Language[] = [
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ar', name: 'العربية', flag: '🇲🇦' }
];