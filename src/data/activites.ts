export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
};

export const activites: Activite[] = [
  { id: 'a1', titre: 'Atelier Expo', categorie: 'atelier', lieu: 'Salle B12', description: 'Atelier pratique sur Expo.', capacite: 12, inscrits: 9 },
  { id: 'a2', titre: 'Initiation Git', categorie: 'atelier', lieu: 'Salle Info 2', description: 'Bases de Git.', capacite: 18, inscrits: 18 },
  { id: 'a3', titre: 'Conférence IA', categorie: 'conference', lieu: 'Amphi', description: 'Introduction à l’IA.', capacite: 60, inscrits: 45 },
  { id: 'a4', titre: 'Visite laboratoire', categorie: 'visite', lieu: 'Labo FSA', description: 'Visite du laboratoire.', capacite: 15, inscrits: 12 },
  { id: 'a5', titre: 'UX mobile', categorie: 'atelier', lieu: 'Salle B10', description: 'Design d’interfaces mobiles.', capacite: 20, inscrits: 11 },
  { id: 'a6', titre: 'Forum stages', categorie: 'forum', lieu: 'Hall', description: 'Rencontre pour les stages.', capacite: 80, inscrits: 70 },
];