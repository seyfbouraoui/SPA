import { useState, useEffect, useCallback } from "react";

// --- Persistence localStorage ---
const STORAGE_KEY = "usthb_teachers_overrides";

function loadOverrides() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { added: [], updated: {} };
  } catch { return { added: [], updated: {} }; }
}

function saveOverrides(overrides) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides)); } catch {}
}

function mergeTeachers(base, overrides) {
  // Apply updates to base teachers
  const merged = base.map(t =>
    overrides.updated[t.id] ? { ...t, ...overrides.updated[t.id] } : t
  );
  // Append added teachers (avoid duplicates by id)
  const baseIds = new Set(merged.map(t => t.id));
  for (const t of overrides.added) {
    if (!baseIds.has(t.id)) merged.push(t);
  }
  return merged;
}

// --- Real Teachers Data (USTHB - Faculté des Sciences de la Terre) ---
const newTeachers = [
  {
    "id": 10,
    "nom": "Dalila Abba",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "dalila.abba@usthb.dz",
    "competences": [
      "SIG",
      "Urbanisme",
      "Analyse Spatiale",
      "Cartographie",
      "Géographie Urbaine"
    ],
    "bio": "Maître de conférences B spécialisée en SIG au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 1
  },
  {
    "id": 11,
    "nom": "Fatima Aboub",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "fatima.aboub@usthb.dz",
    "competences": [
      "Minéralogie",
      "Géologie Structurale",
      "Géochimie",
      "Terrain Géologique",
      "Paléontologie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Minéralogie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 2
  },
  {
    "id": 12,
    "nom": "Isma Abssi",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "isma.abssi@usthb.dz",
    "competences": [
      "Géologie",
      "Cartographie Géologique",
      "Stratigraphie",
      "Sédimentologie",
      "Pétrographie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Géologie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 3
  },
  {
    "id": 13,
    "nom": "Abdelhafid Afalfiz",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "abdelhafid.afalfiz@usthb.dz",
    "competences": [
      "Minéralogie",
      "Géologie Structurale",
      "Géochimie",
      "Terrain Géologique",
      "Paléontologie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Minéralogie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 4
  },
  {
    "id": 14,
    "nom": "Souheila Aib",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "souheila.aib@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Cartographie Géologique",
      "Sédimentologie"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Géologie Structurale, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 5
  },
  {
    "id": 15,
    "nom": "Saida Ait Djafer",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "saida.aitdjafer@usthb.dz",
    "competences": [
      "Hydrogéologie",
      "Hydrogéochimie",
      "Ressources en Eau",
      "Milieu Karstique",
      "Modélisation Hydrogéologique"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Hydrogéologie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 6
  },
  {
    "id": 16,
    "nom": "Assia Ait Menguellet",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "assia.aitmenguellet@usthb.dz",
    "competences": [
      "Géologie",
      "Cartographie Géologique",
      "Stratigraphie",
      "Sédimentologie",
      "Pétrographie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Géologie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 7
  },
  {
    "id": 17,
    "nom": "Amel Aklouf",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant A",
    "email": "amel.aklouf@usthb.dz",
    "competences": [
      "Télédétection",
      "Géographie Physique",
      "Planification Locale",
      "Cartographie",
      "SIG"
    ],
    "bio": "Maître assistant A au département de géographie de l'USTHB. Travaille sur des thématiques liées à Télédétection. Participe aux activités pédagogiques et de recherche du laboratoire.",
    "projets": 8
  },
  {
    "id": 18,
    "nom": "Djamal Akziz",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences A",
    "email": "djamal.akziz@usthb.dz",
    "competences": [
      "Géographie Physique",
      "Risques Naturels",
      "Télédétection",
      "Cartographie",
      "Milieu Naturel"
    ],
    "bio": "Maître de conférences A au département de géographie de l'USTHB. Ses travaux portent sur Géographie Physique. Encadre des mémoires de master et contribue activement à des projets de recherche en partenariat.",
    "projets": 9
  },
  {
    "id": 19,
    "nom": "Salah Eddine Ali Rahmani",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "salah.alirahmani@usthb.dz",
    "competences": [
      "Sédimentologie",
      "Stratigraphie",
      "Paléontologie",
      "Milieux Sédimentaires",
      "Bassin Sédimentaire"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Sédimentologie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 10
  },
  {
    "id": 20,
    "nom": "Slimane Allal",
    "departement": "Géophysique",
    "grade": "Maître Assistant A",
    "email": "slimane.allal@usthb.dz",
    "competences": [
      "Géophysique",
      "Sismologie",
      "Traitement Sismique",
      "Prospection Géophysique",
      "Modélisation"
    ],
    "bio": "Maître assistant A en géophysique à l'USTHB. Travaille sur Géophysique dans le cadre de ses activités de recherche et d'enseignement.",
    "projets": 11
  },
  {
    "id": 21,
    "nom": "Malika Amara",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant A",
    "email": "malika.amara@usthb.dz",
    "competences": [
      "Télédétection",
      "Géographie Physique",
      "Planification Locale",
      "Cartographie",
      "SIG"
    ],
    "bio": "Maître assistant A au département de géographie de l'USTHB. Travaille sur des thématiques liées à Télédétection. Participe aux activités pédagogiques et de recherche du laboratoire.",
    "projets": 12
  },
  {
    "id": 22,
    "nom": "Ismahane Amarni",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "ismahane.amarni@usthb.dz",
    "competences": [
      "Géologie",
      "Cartographie Géologique",
      "Stratigraphie",
      "Sédimentologie",
      "Pétrographie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Géologie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 1
  },
  {
    "id": 23,
    "nom": "Lubna Amal Amir",
    "departement": "Géophysique",
    "grade": "Professeur",
    "email": "lubna.amir@usthb.dz",
    "competences": [
      "Géophysique Pétrolière",
      "Sismique Réflexion",
      "Interprétation Sismique",
      "Géophysique Interne",
      "Gravimétrie"
    ],
    "bio": "Professeur au département de géophysique de l'USTHB. Expert reconnu en Géophysique Pétrolière, avec une contribution majeure à la recherche géophysique en Algérie et au Maghreb. Encadre des doctorants et collabore avec des institutions internationales.",
    "projets": 2
  },
  {
    "id": 24,
    "nom": "Saliha Amoura",
    "departement": "Géophysique",
    "grade": "Maître de Conférences B",
    "email": "saliha.amoura@usthb.dz",
    "competences": [
      "Géophysique",
      "Sismologie",
      "Traitement du Signal",
      "Prospection",
      "Modélisation Géophysique"
    ],
    "bio": "Maître de conférences B au département de géophysique de l'USTHB. Spécialisé(e) en Géophysique, mène des travaux de recherche et contribue à la formation des étudiants en géophysique appliquée.",
    "projets": 3
  },
  {
    "id": 25,
    "nom": "Kamel Amri",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "kamel.amri@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Sédimentologie",
      "Minéralogie"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Géologie Structurale. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 4
  },
  {
    "id": 26,
    "nom": "Yasmine Atmane",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "yasmine.atmane@usthb.dz",
    "competences": [
      "Géologie",
      "Cartographie Géologique",
      "Stratigraphie",
      "Sédimentologie",
      "Pétrographie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Géologie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 5
  },
  {
    "id": 27,
    "nom": "Farid Atroune",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "farid.atroune@usthb.dz",
    "competences": [
      "Hydrogéologie",
      "Géologie Appliquée",
      "Ressources en Eau",
      "Karst",
      "Géologie Environnementale"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Hydrogéologie. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 6
  },
  {
    "id": 28,
    "nom": "Brahim Ayad",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "brahim.ayad@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Cartographie Géologique",
      "Sédimentologie"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Géologie Structurale, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 7
  },
  {
    "id": 29,
    "nom": "Chahnaz Azil",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "chahnaz.azil@usthb.dz",
    "competences": [
      "Aménagement Rural",
      "Gestion de l'Environnement",
      "Télédétection",
      "Développement Durable",
      "SIG"
    ],
    "bio": "Maître de conférences B spécialisée en Aménagement Rural au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 8
  },
  {
    "id": 30,
    "nom": "Ratiba Baouali",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences A",
    "email": "ratiba.baouali@usthb.dz",
    "competences": [
      "Géographie Physique",
      "Risques Naturels",
      "Télédétection",
      "Cartographie",
      "Milieu Naturel"
    ],
    "bio": "Maître de conférences A au département de géographie de l'USTHB. Ses travaux portent sur Géographie Physique. Encadre des mémoires de master et contribue activement à des projets de recherche en partenariat.",
    "projets": 9
  },
  {
    "id": 31,
    "nom": "Amel Baziz",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Professeur",
    "email": "amel.baziz@usthb.dz",
    "competences": [
      "Aménagement du Territoire",
      "SIG",
      "Télédétection",
      "Planification Urbaine",
      "Développement Durable"
    ],
    "bio": "Professeur en géographie et aménagement du territoire à l'USTHB. Spécialiste en Aménagement du Territoire, avec une longue expérience dans la recherche et l'encadrement doctoral. Auteur de nombreuses publications nationales et internationales.",
    "projets": 10
  },
  {
    "id": 32,
    "nom": "Mohamed Amine Bechkit",
    "departement": "Géophysique",
    "grade": "Professeur",
    "email": "mohamed.bechkit@usthb.dz",
    "competences": [
      "Géophysique Pétrolière",
      "Sismique Réflexion",
      "Interprétation Sismique",
      "Géophysique Interne",
      "Gravimétrie"
    ],
    "bio": "Professeur au département de géophysique de l'USTHB. Expert reconnu en Géophysique Pétrolière, avec une contribution majeure à la recherche géophysique en Algérie et au Maghreb. Encadre des doctorants et collabore avec des institutions internationales.",
    "projets": 11
  },
  {
    "id": 33,
    "nom": "Mohamed Noureddine Beghoul",
    "departement": "Géophysique",
    "grade": "Professeur",
    "email": "mohamed.beghoul@usthb.dz",
    "competences": [
      "Magnétisme",
      "Électromagnétisme",
      "Prospection Géophysique",
      "Géophysique de Subsurface",
      "Modélisation Géophysique"
    ],
    "bio": "Professeur au département de géophysique de l'USTHB. Expert reconnu en Magnétisme, avec une contribution majeure à la recherche géophysique en Algérie et au Maghreb. Encadre des doctorants et collabore avec des institutions internationales.",
    "projets": 12
  },
  {
    "id": 34,
    "nom": "Aboulyakdane Bekelli",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "aboulyakdane.bekelli@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Cartographie Géologique",
      "Sédimentologie"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Géologie Structurale, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 1
  },
  {
    "id": 35,
    "nom": "Lyes Belaid",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences A",
    "email": "lyes.belaid@usthb.dz",
    "competences": [
      "Planification Régionale",
      "Analyse Spatiale",
      "Géographie Sociale",
      "Développement Local",
      "SIG"
    ],
    "bio": "Maître de conférences A au département de géographie de l'USTHB. Ses travaux portent sur Planification Régionale. Encadre des mémoires de master et contribue activement à des projets de recherche en partenariat.",
    "projets": 2
  },
  {
    "id": 36,
    "nom": "Abdelhakim Belaroui",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "abdelhakim.belaroui@usthb.dz",
    "competences": [
      "Hydrogéologie",
      "Hydrogéochimie",
      "Ressources en Eau",
      "Milieu Karstique",
      "Modélisation Hydrogéologique"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Hydrogéologie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 3
  },
  {
    "id": 37,
    "nom": "Ilyes Belayadi",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "ilyes.belayadi@usthb.dz",
    "competences": [
      "Minéralogie",
      "Pétrographie",
      "Géochimie",
      "Ressources Minérales",
      "Géologie Appliquée"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Minéralogie, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 4
  },
  {
    "id": 38,
    "nom": "Djelloul Belhai",
    "departement": "Géologie",
    "grade": "Professeur Émérite",
    "email": "djelloul.belhai@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Pétrologie",
      "Magmatologie",
      "Géologie Alpine"
    ],
    "bio": "Professeur émérite de renom à l'USTHB, figure majeure de la géologie algérienne. Ses travaux sur Géologie Structurale ont profondément marqué la recherche géologique en Algérie. Auteur d'une œuvre scientifique considérable.",
    "projets": 5
  },
  {
    "id": 39,
    "nom": "Mohamed Belhai",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "mohamed.belhai@usthb.dz",
    "competences": [
      "Minéralogie",
      "Pétrographie",
      "Géochimie",
      "Ressources Minérales",
      "Géologie Appliquée"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Minéralogie, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 6
  },
  {
    "id": 40,
    "nom": "Nadia Beloucif",
    "departement": "Géologie",
    "grade": "Maître Assistant B",
    "email": "nadia.beloucif@usthb.dz",
    "competences": [
      "Géologie",
      "Cartographie",
      "Stratigraphie",
      "Pétrographie",
      "Géologie Régionale"
    ],
    "bio": "Maître assistant B au département de géologie de l'USTHB. Développe ses recherches sur Géologie tout en assurant des missions pédagogiques.",
    "projets": 7
  },
  {
    "id": 41,
    "nom": "Riad Ben El Khaznadji",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "riad.benelkhaznadji@usthb.dz",
    "competences": [
      "Minéralogie",
      "Pétrographie",
      "Géochimie",
      "Ressources Minérales",
      "Géologie Appliquée"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Minéralogie, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 8
  },
  {
    "id": 42,
    "nom": "Nadjet Benaissa",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "nadjet.benaissa@usthb.dz",
    "competences": [
      "Géologie",
      "Cartographie Géologique",
      "Stratigraphie",
      "Sédimentologie",
      "Pétrographie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Géologie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 9
  },
  {
    "id": 43,
    "nom": "Hanafi Benali",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "hanafi.benali@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Sédimentologie",
      "Minéralogie"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Géologie Structurale. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 10
  },
  {
    "id": 44,
    "nom": "Fateh Benalia",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "fateh.benalia@usthb.dz",
    "competences": [
      "SIG",
      "Urbanisme",
      "Analyse Spatiale",
      "Cartographie",
      "Géographie Urbaine"
    ],
    "bio": "Maître de conférences B spécialisée en SIG au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 11
  },
  {
    "id": 45,
    "nom": "Imane Meriem Benbakhti",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "imane.benbakhti@usthb.dz",
    "competences": [
      "Minéralogie",
      "Pétrographie",
      "Géochimie",
      "Ressources Minérales",
      "Géologie Appliquée"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Minéralogie, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 12
  },
  {
    "id": 46,
    "nom": "Abderrahmane Bendaoud",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "abderrahmane.bendaoud@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Sédimentologie",
      "Minéralogie"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Géologie Structurale. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 1
  },
  {
    "id": 47,
    "nom": "Fathi Bendiab",
    "departement": "Géophysique",
    "grade": "Maître Assistant A",
    "email": "fathi.bendiab@usthb.dz",
    "competences": [
      "Géophysique Appliquée",
      "Méthodes Électriques",
      "Sismique",
      "Interprétation Géophysique",
      "SIG"
    ],
    "bio": "Maître assistant A en géophysique à l'USTHB. Travaille sur Géophysique Appliquée dans le cadre de ses activités de recherche et d'enseignement.",
    "projets": 2
  },
  {
    "id": 48,
    "nom": "Wassila Benguedah",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences A",
    "email": "wassila.benguedah@usthb.dz",
    "competences": [
      "Géographie Physique",
      "Risques Naturels",
      "Télédétection",
      "Cartographie",
      "Milieu Naturel"
    ],
    "bio": "Maître de conférences A au département de géographie de l'USTHB. Ses travaux portent sur Géographie Physique. Encadre des mémoires de master et contribue activement à des projets de recherche en partenariat.",
    "projets": 3
  },
  {
    "id": 49,
    "nom": "Lynda Bensaadi",
    "departement": "Géophysique",
    "grade": "Maître Assistant A",
    "email": "lynda.bensaadi@usthb.dz",
    "competences": [
      "Géophysique Appliquée",
      "Méthodes Électriques",
      "Sismique",
      "Interprétation Géophysique",
      "SIG"
    ],
    "bio": "Maître assistant A en géophysique à l'USTHB. Travaille sur Géophysique Appliquée dans le cadre de ses activités de recherche et d'enseignement.",
    "projets": 4
  },
  {
    "id": 50,
    "nom": "Leila Bensmain",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "leila.bensmain@usthb.dz",
    "competences": [
      "SIG",
      "Urbanisme",
      "Analyse Spatiale",
      "Cartographie",
      "Géographie Urbaine"
    ],
    "bio": "Maître de conférences B spécialisée en SIG au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 5
  },
  {
    "id": 51,
    "nom": "Mohamed Cherif Berguig",
    "departement": "Géophysique",
    "grade": "Professeur",
    "email": "mohamed.berguig@usthb.dz",
    "competences": [
      "Magnétisme",
      "Électromagnétisme",
      "Prospection Géophysique",
      "Géophysique de Subsurface",
      "Modélisation Géophysique"
    ],
    "bio": "Professeur au département de géophysique de l'USTHB. Expert reconnu en Magnétisme, avec une contribution majeure à la recherche géophysique en Algérie et au Maghreb. Encadre des doctorants et collabore avec des institutions internationales.",
    "projets": 6
  },
  {
    "id": 52,
    "nom": "Hanane Berkoune",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant A",
    "email": "hanane.berkoune@usthb.dz",
    "competences": [
      "SIG",
      "Cartographie",
      "Géographie Humaine",
      "Aménagement du Territoire",
      "Analyse Spatiale"
    ],
    "bio": "Maître assistant A au département de géographie de l'USTHB. Travaille sur des thématiques liées à SIG. Participe aux activités pédagogiques et de recherche du laboratoire.",
    "projets": 7
  },
  {
    "id": 53,
    "nom": "Naremane Berrahmane",
    "departement": "Géophysique",
    "grade": "Maître Assistant B",
    "email": "naremane.berrahmane@usthb.dz",
    "competences": [
      "Géophysique",
      "Sismologie",
      "Traitement du Signal Sismique",
      "Prospection",
      "Modélisation"
    ],
    "bio": "Maître assistant B au département de géophysique. S'intéresse à Géophysique et contribue aux activités de recherche du laboratoire.",
    "projets": 8
  },
  {
    "id": 54,
    "nom": "Narimene Berrahmane",
    "departement": "Géophysique",
    "grade": "Maître Assistant B",
    "email": "narimene.berrahmane@usthb.dz",
    "competences": [
      "Géophysique",
      "Sismologie",
      "Traitement du Signal Sismique",
      "Prospection",
      "Modélisation"
    ],
    "bio": "Maître assistant B au département de géophysique. S'intéresse à Géophysique et contribue aux activités de recherche du laboratoire.",
    "projets": 9
  },
  {
    "id": 55,
    "nom": "Mohand Bersi",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "mohand.bersi@usthb.dz",
    "competences": [
      "Sédimentologie",
      "Stratigraphie",
      "Paléontologie",
      "Milieux Sédimentaires",
      "Bassin Sédimentaire"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Sédimentologie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 10
  },
  {
    "id": 56,
    "nom": "Salim Bouakline",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant A",
    "email": "salim.bouakline@usthb.dz",
    "competences": [
      "SIG",
      "Cartographie",
      "Géographie Humaine",
      "Aménagement du Territoire",
      "Analyse Spatiale"
    ],
    "bio": "Maître assistant A au département de géographie de l'USTHB. Travaille sur des thématiques liées à SIG. Participe aux activités pédagogiques et de recherche du laboratoire.",
    "projets": 11
  },
  {
    "id": 57,
    "nom": "Leila Bouchama",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "leila.bouchama@usthb.dz",
    "competences": [
      "Aménagement Rural",
      "Gestion de l'Environnement",
      "Télédétection",
      "Développement Durable",
      "SIG"
    ],
    "bio": "Maître de conférences B spécialisée en Aménagement Rural au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 12
  },
  {
    "id": 58,
    "nom": "Essia Boudjebieur",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "essia.boudjebieur@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Cartographie Géologique",
      "Sédimentologie"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Géologie Structurale, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 1
  },
  {
    "id": 59,
    "nom": "Amina Feriel Boudries",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant A",
    "email": "amina.boudries@usthb.dz",
    "competences": [
      "Télédétection",
      "Géographie Physique",
      "Planification Locale",
      "Cartographie",
      "SIG"
    ],
    "bio": "Maître assistant A au département de géographie de l'USTHB. Travaille sur des thématiques liées à Télédétection. Participe aux activités pédagogiques et de recherche du laboratoire.",
    "projets": 2
  },
  {
    "id": 60,
    "nom": "Abdelmadjid Boufekane",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "abdelmadjid.boufekane@usthb.dz",
    "competences": [
      "Hydrogéologie",
      "Géologie Appliquée",
      "Ressources en Eau",
      "Karst",
      "Géologie Environnementale"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Hydrogéologie. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 3
  },
  {
    "id": 61,
    "nom": "Mebarka Bouguechtouli",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "mebarka.bouguechtouli@usthb.dz",
    "competences": [
      "Minéralogie",
      "Pétrographie",
      "Géochimie",
      "Ressources Minérales",
      "Géologie Appliquée"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Minéralogie, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 4
  },
  {
    "id": 62,
    "nom": "Abdelghafour Boukar",
    "departement": "Géophysique",
    "grade": "Maître de Conférences B",
    "email": "abdelghafour.boukar@usthb.dz",
    "competences": [
      "Géophysique",
      "Sismologie",
      "Traitement du Signal",
      "Prospection",
      "Modélisation Géophysique"
    ],
    "bio": "Maître de conférences B au département de géophysique de l'USTHB. Spécialisé(e) en Géophysique, mène des travaux de recherche et contribue à la formation des étudiants en géophysique appliquée.",
    "projets": 5
  },
  {
    "id": 63,
    "nom": "Sabrina Boulhila",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant B",
    "email": "sabrina.boulhila@usthb.dz",
    "competences": [
      "SIG",
      "Géographie",
      "Cartographie",
      "Aménagement du Territoire",
      "Analyse Spatiale"
    ],
    "bio": "Maître assistant B en géographie et aménagement du territoire. S'intéresse à SIG dans le cadre de ses activités d'enseignement et de recherche à l'USTHB.",
    "projets": 6
  },
  {
    "id": 64,
    "nom": "Seyfallah Bouraoui",
    "departement": "Géophysique",
    "grade": "Maître de Conférences A",
    "email": "seyfallah.bouraoui@usthb.dz",
    "competences": [
      "Sismologie",
      "Traitement Sismique",
      "Sismotectonique",
      "Géophysique Interne",
      "Modélisation"
    ],
    "bio": "Maître de conférences A en géophysique. Ses travaux de recherche portent sur Sismologie. Participe à des projets nationaux de surveillance et d'évaluation des risques géophysiques.",
    "projets": 7
  },
  {
    "id": 65,
    "nom": "Rabea Bouras",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "rabea.bouras@usthb.dz",
    "competences": [
      "Minéralogie",
      "Géologie Structurale",
      "Géochimie",
      "Terrain Géologique",
      "Paléontologie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Minéralogie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 8
  },
  {
    "id": 66,
    "nom": "Wassila Souad Bourouiba",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "wassila.bourouiba@usthb.dz",
    "competences": [
      "Géologie",
      "Cartographie Géologique",
      "Stratigraphie",
      "Sédimentologie",
      "Pétrographie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Géologie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 9
  },
  {
    "id": 67,
    "nom": "Abdelhak Boutaleb",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "abdelhak.boutaleb@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Sédimentologie",
      "Minéralogie"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Géologie Structurale. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 10
  },
  {
    "id": 68,
    "nom": "Makhlouf Boutiba",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Professeur",
    "email": "makhlouf.boutiba@usthb.dz",
    "competences": [
      "Urbanisme",
      "Cartographie",
      "Gestion des Risques Naturels",
      "Politique Territoriale",
      "Géographie Humaine"
    ],
    "bio": "Professeur en géographie et aménagement du territoire à l'USTHB. Spécialiste en Urbanisme, avec une longue expérience dans la recherche et l'encadrement doctoral. Auteur de nombreuses publications nationales et internationales.",
    "projets": 11
  },
  {
    "id": 69,
    "nom": "Rabah Boutrika",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "rabah.boutrika@usthb.dz",
    "competences": [
      "Hydrogéologie",
      "Hydrogéochimie",
      "Ressources en Eau",
      "Milieu Karstique",
      "Modélisation Hydrogéologique"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Hydrogéologie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 12
  },
  {
    "id": 70,
    "nom": "Djamel Bouzid",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant B",
    "email": "djamel.bouzid@usthb.dz",
    "competences": [
      "SIG",
      "Géographie",
      "Cartographie",
      "Aménagement du Territoire",
      "Analyse Spatiale"
    ],
    "bio": "Maître assistant B en géographie et aménagement du territoire. S'intéresse à SIG dans le cadre de ses activités d'enseignement et de recherche à l'USTHB.",
    "projets": 1
  },
  {
    "id": 71,
    "nom": "Serhane Brahmi",
    "departement": "Géophysique",
    "grade": "Maître de Conférences B",
    "email": "serhane.brahmi@usthb.dz",
    "competences": [
      "Électromagnétisme",
      "Géophysique Appliquée",
      "Méthodes Géophysiques",
      "Interprétation",
      "Sismique"
    ],
    "bio": "Maître de conférences B au département de géophysique de l'USTHB. Spécialisé(e) en Électromagnétisme, mène des travaux de recherche et contribue à la formation des étudiants en géophysique appliquée.",
    "projets": 2
  },
  {
    "id": 72,
    "nom": "Sarah Chabane",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "sarah.chabane@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Cartographie Géologique",
      "Sédimentologie"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Géologie Structurale, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 3
  },
  {
    "id": 73,
    "nom": "Ismahane Chaouche",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "ismahane.chaouche@usthb.dz",
    "competences": [
      "Minéralogie",
      "Géologie Structurale",
      "Géochimie",
      "Terrain Géologique",
      "Paléontologie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Minéralogie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 4
  },
  {
    "id": 74,
    "nom": "Ghani Cheikh Lounis",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "ghani.cheikhlounis@usthb.dz",
    "competences": [
      "Pétrologie",
      "Géochimie",
      "Volcanologie",
      "Magmatologie",
      "Métallogénie"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Pétrologie. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 5
  },
  {
    "id": 75,
    "nom": "Ouahiba Chelabi",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant A",
    "email": "ouahiba.chelabi@usthb.dz",
    "competences": [
      "Télédétection",
      "Géographie Physique",
      "Planification Locale",
      "Cartographie",
      "SIG"
    ],
    "bio": "Maître assistant A au département de géographie de l'USTHB. Travaille sur des thématiques liées à Télédétection. Participe aux activités pédagogiques et de recherche du laboratoire.",
    "projets": 6
  },
  {
    "id": 76,
    "nom": "Karim Cheniki",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "karim.cheniki@usthb.dz",
    "competences": [
      "SIG",
      "Urbanisme",
      "Analyse Spatiale",
      "Cartographie",
      "Géographie Urbaine"
    ],
    "bio": "Maître de conférences B spécialisée en SIG au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 7
  },
  {
    "id": 77,
    "nom": "Malika Chentout",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "malika.chentout@usthb.dz",
    "competences": [
      "Pétrographie",
      "Minéralogie",
      "Géochimie",
      "Roches Cristallines",
      "Géologie Régionale"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Pétrographie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 8
  },
  {
    "id": 78,
    "nom": "Malika Chibane",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences A",
    "email": "malika.chibane@usthb.dz",
    "competences": [
      "Géographie Physique",
      "Risques Naturels",
      "Télédétection",
      "Cartographie",
      "Milieu Naturel"
    ],
    "bio": "Maître de conférences A au département de géographie de l'USTHB. Ses travaux portent sur Géographie Physique. Encadre des mémoires de master et contribue activement à des projets de recherche en partenariat.",
    "projets": 9
  },
  {
    "id": 79,
    "nom": "Brahim Chibane",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "brahim.chibane@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Sédimentologie",
      "Minéralogie"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Géologie Structurale. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 10
  },
  {
    "id": 80,
    "nom": "Souad Chikh",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "souad.chikh@usthb.dz",
    "competences": [
      "Géologie",
      "Cartographie Géologique",
      "Stratigraphie",
      "Sédimentologie",
      "Pétrographie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Géologie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 11
  },
  {
    "id": 81,
    "nom": "Mohammed Chikh Baelhadj",
    "departement": "Géophysique",
    "grade": "Maître Assistant A",
    "email": "mohammed.chikhbaelhadj@usthb.dz",
    "competences": [
      "Géophysique Appliquée",
      "Méthodes Électriques",
      "Sismique",
      "Interprétation Géophysique",
      "SIG"
    ],
    "bio": "Maître assistant A en géophysique à l'USTHB. Travaille sur Géophysique Appliquée dans le cadre de ses activités de recherche et d'enseignement.",
    "projets": 12
  },
  {
    "id": 82,
    "nom": "Sofiane Dahmani",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "sofiane.dahmani@usthb.dz",
    "competences": [
      "Géologie",
      "Cartographie Géologique",
      "Stratigraphie",
      "Sédimentologie",
      "Pétrographie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Géologie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 1
  },
  {
    "id": 83,
    "nom": "Khadidja Dahmani",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "khadidja.dahmani@usthb.dz",
    "competences": [
      "Minéralogie",
      "Pétrographie",
      "Géochimie",
      "Ressources Minérales",
      "Géologie Appliquée"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Minéralogie, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 2
  },
  {
    "id": 84,
    "nom": "Anissa Dahoumane",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "anissa.dahoumane@usthb.dz",
    "competences": [
      "Géologie",
      "Cartographie Géologique",
      "Stratigraphie",
      "Sédimentologie",
      "Pétrographie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Géologie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 3
  },
  {
    "id": 85,
    "nom": "Assia Djebbar",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "assia.djebbar@usthb.dz",
    "competences": [
      "Minéralogie",
      "Géologie Structurale",
      "Géochimie",
      "Terrain Géologique",
      "Paléontologie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Minéralogie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 4
  },
  {
    "id": 86,
    "nom": "Farida Djeda",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "farida.djeda@usthb.dz",
    "competences": [
      "Géologie",
      "Cartographie Géologique",
      "Stratigraphie",
      "Sédimentologie",
      "Pétrographie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Géologie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 5
  },
  {
    "id": 87,
    "nom": "Djafar Djeffal",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences A",
    "email": "djafar.djeffal@usthb.dz",
    "competences": [
      "Géographie Physique",
      "Risques Naturels",
      "Télédétection",
      "Cartographie",
      "Milieu Naturel"
    ],
    "bio": "Maître de conférences A au département de géographie de l'USTHB. Ses travaux portent sur Géographie Physique. Encadre des mémoires de master et contribue activement à des projets de recherche en partenariat.",
    "projets": 6
  },
  {
    "id": 88,
    "nom": "Abdelhadi Djeldjeli",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences A",
    "email": "abdelhadi.djeldjeli@usthb.dz",
    "competences": [
      "SIG",
      "Cartographie",
      "Aménagement Urbain",
      "Télédétection",
      "Géographie Appliquée"
    ],
    "bio": "Maître de conférences A au département de géographie de l'USTHB. Ses travaux portent sur SIG. Encadre des mémoires de master et contribue activement à des projets de recherche en partenariat.",
    "projets": 7
  },
  {
    "id": 89,
    "nom": "Safouane Djemai",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "safouane.djemai@usthb.dz",
    "competences": [
      "Pétrologie",
      "Géochimie",
      "Volcanologie",
      "Magmatologie",
      "Métallogénie"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Pétrologie. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 8
  },
  {
    "id": 90,
    "nom": "Fetta Djender",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant A",
    "email": "fetta.djender@usthb.dz",
    "competences": [
      "SIG",
      "Cartographie",
      "Géographie Humaine",
      "Aménagement du Territoire",
      "Analyse Spatiale"
    ],
    "bio": "Maître assistant A au département de géographie de l'USTHB. Travaille sur des thématiques liées à SIG. Participe aux activités pédagogiques et de recherche du laboratoire.",
    "projets": 9
  },
  {
    "id": 91,
    "nom": "Faiza Djouadi",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences A",
    "email": "faiza.djouadi@usthb.dz",
    "competences": [
      "SIG",
      "Cartographie",
      "Aménagement Urbain",
      "Télédétection",
      "Géographie Appliquée"
    ],
    "bio": "Maître de conférences A au département de géographie de l'USTHB. Ses travaux portent sur SIG. Encadre des mémoires de master et contribue activement à des projets de recherche en partenariat.",
    "projets": 10
  },
  {
    "id": 92,
    "nom": "Sid Ali Doukkari",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "sid.doukkari@usthb.dz",
    "competences": [
      "Pétrographie",
      "Minéralogie",
      "Géochimie",
      "Roches Cristallines",
      "Géologie Régionale"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Pétrographie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 11
  },
  {
    "id": 93,
    "nom": "Ammar Drias",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Professeur",
    "email": "ammar.drias@usthb.dz",
    "competences": [
      "SIG",
      "Géographie Physique",
      "Climatologie",
      "Gestion des Ressources Naturelles",
      "Développement Régional"
    ],
    "bio": "Professeur en géographie et aménagement du territoire à l'USTHB. Spécialiste en SIG, avec une longue expérience dans la recherche et l'encadrement doctoral. Auteur de nombreuses publications nationales et internationales.",
    "projets": 12
  },
  {
    "id": 94,
    "nom": "Hanane El Manai",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "hanane.elmanai@usthb.dz",
    "competences": [
      "Géologie",
      "Cartographie Géologique",
      "Stratigraphie",
      "Sédimentologie",
      "Pétrographie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Géologie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 1
  },
  {
    "id": 95,
    "nom": "Nadia Fernane",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "nadia.fernane@usthb.dz",
    "competences": [
      "Aménagement Rural",
      "Gestion de l'Environnement",
      "Télédétection",
      "Développement Durable",
      "SIG"
    ],
    "bio": "Maître de conférences B spécialisée en Aménagement Rural au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 2
  },
  {
    "id": 96,
    "nom": "El-Hocine Fettous",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "el-hocine.fettous@usthb.dz",
    "competences": [
      "Hydrogéologie",
      "Hydrogéochimie",
      "Ressources en Eau",
      "Milieu Karstique",
      "Modélisation Hydrogéologique"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Hydrogéologie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 3
  },
  {
    "id": 97,
    "nom": "Ali Eddine Foudil Bouras",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "ali.foudilbouras@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Sédimentologie",
      "Minéralogie"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Géologie Structurale. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 4
  },
  {
    "id": 98,
    "nom": "Nabila Gaci",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "nabila.gaci@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Cartographie Géologique",
      "Sédimentologie"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Géologie Structurale, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 5
  },
  {
    "id": 99,
    "nom": "Zoubir Gaci",
    "departement": "Géophysique",
    "grade": "Maître Assistant A",
    "email": "zoubir.gaci@usthb.dz",
    "competences": [
      "Géophysique Appliquée",
      "Méthodes Électriques",
      "Sismique",
      "Interprétation Géophysique",
      "SIG"
    ],
    "bio": "Maître assistant A en géophysique à l'USTHB. Travaille sur Géophysique Appliquée dans le cadre de ses activités de recherche et d'enseignement.",
    "projets": 6
  },
  {
    "id": 100,
    "nom": "Saida Gana",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "saida.gana@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Cartographie Géologique",
      "Sédimentologie"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Géologie Structurale, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 7
  },
  {
    "id": 101,
    "nom": "Abdeldjalil Goumrasa",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "abdeldjalil.goumrasa@usthb.dz",
    "competences": [
      "Aménagement Rural",
      "Gestion de l'Environnement",
      "Télédétection",
      "Développement Durable",
      "SIG"
    ],
    "bio": "Maître de conférences B spécialisée en Aménagement Rural au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 8
  },
  {
    "id": 102,
    "nom": "Mokhtar Guerfi",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Professeur",
    "email": "mokhtar.guerfi@usthb.dz",
    "competences": [
      "SIG",
      "Géographie Physique",
      "Climatologie",
      "Gestion des Ressources Naturelles",
      "Développement Régional"
    ],
    "bio": "Professeur en géographie et aménagement du territoire à l'USTHB. Spécialiste en SIG, avec une longue expérience dans la recherche et l'encadrement doctoral. Auteur de nombreuses publications nationales et internationales.",
    "projets": 9
  },
  {
    "id": 103,
    "nom": "Mohamed Said Guettouche",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Professeur",
    "email": "mohamed.guettouche@usthb.dz",
    "competences": [
      "Aménagement du Territoire",
      "SIG",
      "Télédétection",
      "Planification Urbaine",
      "Développement Durable"
    ],
    "bio": "Professeur en géographie et aménagement du territoire à l'USTHB. Spécialiste en Aménagement du Territoire, avec une longue expérience dans la recherche et l'encadrement doctoral. Auteur de nombreuses publications nationales et internationales.",
    "projets": 10
  },
  {
    "id": 104,
    "nom": "Celia Hadj Ali",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "celia.hadjali@usthb.dz",
    "competences": [
      "SIG",
      "Urbanisme",
      "Analyse Spatiale",
      "Cartographie",
      "Géographie Urbaine"
    ],
    "bio": "Maître de conférences B spécialisée en SIG au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 11
  },
  {
    "id": 105,
    "nom": "Faiza Hallouz",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Professeur",
    "email": "faiza.hallouz@usthb.dz",
    "competences": [
      "SIG",
      "Géographie Physique",
      "Climatologie",
      "Gestion des Ressources Naturelles",
      "Développement Régional"
    ],
    "bio": "Professeur en géographie et aménagement du territoire à l'USTHB. Spécialiste en SIG, avec une longue expérience dans la recherche et l'encadrement doctoral. Auteur de nombreuses publications nationales et internationales.",
    "projets": 12
  },
  {
    "id": 106,
    "nom": "Lynda Hamadane",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "lynda.hamadane@usthb.dz",
    "competences": [
      "SIG",
      "Urbanisme",
      "Analyse Spatiale",
      "Cartographie",
      "Géographie Urbaine"
    ],
    "bio": "Maître de conférences B spécialisée en SIG au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 1
  },
  {
    "id": 107,
    "nom": "Rachid Hamdidouche",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "rachid.hamdidouche@usthb.dz",
    "competences": [
      "Pétrologie",
      "Géochimie",
      "Volcanologie",
      "Magmatologie",
      "Métallogénie"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Pétrologie. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 2
  },
  {
    "id": 108,
    "nom": "Fatiha Hamouche",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "fatiha.hamouche@usthb.dz",
    "competences": [
      "Hydrogéologie",
      "Hydrogéochimie",
      "Ressources en Eau",
      "Milieu Karstique",
      "Modélisation Hydrogéologique"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Hydrogéologie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 3
  },
  {
    "id": 109,
    "nom": "Abdelhamid Haouchine",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "abdelhamid.haouchine@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Sédimentologie",
      "Minéralogie"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Géologie Structurale. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 4
  },
  {
    "id": 110,
    "nom": "Fatima Zohra Haouchine",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "fatima.haouchine@usthb.dz",
    "competences": [
      "Pétrologie",
      "Géochimie",
      "Volcanologie",
      "Magmatologie",
      "Métallogénie"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Pétrologie. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 5
  },
  {
    "id": 111,
    "nom": "Mohamed Hassani",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences A",
    "email": "mohamed.hassani@usthb.dz",
    "competences": [
      "Géographie Physique",
      "Risques Naturels",
      "Télédétection",
      "Cartographie",
      "Milieu Naturel"
    ],
    "bio": "Maître de conférences A au département de géographie de l'USTHB. Ses travaux portent sur Géographie Physique. Encadre des mémoires de master et contribue activement à des projets de recherche en partenariat.",
    "projets": 6
  },
  {
    "id": 112,
    "nom": "Soufiane Hattab",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Professeur",
    "email": "soufiane.hattab@usthb.dz",
    "competences": [
      "Aménagement du Territoire",
      "SIG",
      "Télédétection",
      "Planification Urbaine",
      "Développement Durable"
    ],
    "bio": "Professeur en géographie et aménagement du territoire à l'USTHB. Spécialiste en Aménagement du Territoire, avec une longue expérience dans la recherche et l'encadrement doctoral. Auteur de nombreuses publications nationales et internationales.",
    "projets": 7
  },
  {
    "id": 113,
    "nom": "Mustapha Hellel",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "mustapha.hellel@usthb.dz",
    "competences": [
      "Pétrologie",
      "Géochimie",
      "Volcanologie",
      "Magmatologie",
      "Métallogénie"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Pétrologie. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 8
  },
  {
    "id": 114,
    "nom": "Yacine Hemdane",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "yacine.hemdane@usthb.dz",
    "competences": [
      "Hydrogéologie",
      "Géologie Appliquée",
      "Ressources en Eau",
      "Karst",
      "Géologie Environnementale"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Hydrogéologie. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 9
  },
  {
    "id": 115,
    "nom": "Tiziri Idir",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "tiziri.idir@usthb.dz",
    "competences": [
      "Minéralogie",
      "Géologie Structurale",
      "Géochimie",
      "Terrain Géologique",
      "Paléontologie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Minéralogie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 10
  },
  {
    "id": 116,
    "nom": "Mouloud Idres",
    "departement": "Géophysique",
    "grade": "Professeur",
    "email": "mouloud.idres@usthb.dz",
    "competences": [
      "Géophysique Pétrolière",
      "Sismique Réflexion",
      "Interprétation Sismique",
      "Géophysique Interne",
      "Gravimétrie"
    ],
    "bio": "Professeur au département de géophysique de l'USTHB. Expert reconnu en Géophysique Pétrolière, avec une contribution majeure à la recherche géophysique en Algérie et au Maghreb. Encadre des doctorants et collabore avec des institutions internationales.",
    "projets": 11
  },
  {
    "id": 117,
    "nom": "Karim Ikhlefhoum",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences A",
    "email": "karim.ikhlefhoum@usthb.dz",
    "competences": [
      "Géographie Physique",
      "Risques Naturels",
      "Télédétection",
      "Cartographie",
      "Milieu Naturel"
    ],
    "bio": "Maître de conférences A au département de géographie de l'USTHB. Ses travaux portent sur Géographie Physique. Encadre des mémoires de master et contribue activement à des projets de recherche en partenariat.",
    "projets": 12
  },
  {
    "id": 118,
    "nom": "Mouloud Issaad",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "mouloud.issaad@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Cartographie Géologique",
      "Sédimentologie"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Géologie Structurale, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 1
  },
  {
    "id": 119,
    "nom": "Souhila Issaad",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "souhila.issaad@usthb.dz",
    "competences": [
      "Pétrographie",
      "Minéralogie",
      "Géochimie",
      "Roches Cristallines",
      "Géologie Régionale"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Pétrographie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 2
  },
  {
    "id": 120,
    "nom": "Ourdia Kaben",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "ourdia.kaben@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Cartographie Géologique",
      "Sédimentologie"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Géologie Structurale, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 3
  },
  {
    "id": 121,
    "nom": "Jugurtha Kariche",
    "departement": "Géophysique",
    "grade": "Maître de Conférences A",
    "email": "jugurtha.kariche@usthb.dz",
    "competences": [
      "Prospection Géophysique",
      "Gravimétrie",
      "Magnétométrie",
      "Géophysique Appliquée",
      "Inversion Géophysique"
    ],
    "bio": "Maître de conférences A en géophysique. Ses travaux de recherche portent sur Prospection Géophysique. Participe à des projets nationaux de surveillance et d'évaluation des risques géophysiques.",
    "projets": 4
  },
  {
    "id": 122,
    "nom": "Touria Kentri",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "touria.kentri@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Cartographie Géologique",
      "Sédimentologie"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Géologie Structurale, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 5
  },
  {
    "id": 123,
    "nom": "Saci Kermani",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences A",
    "email": "saci.kermani@usthb.dz",
    "competences": [
      "Géographie Physique",
      "Risques Naturels",
      "Télédétection",
      "Cartographie",
      "Milieu Naturel"
    ],
    "bio": "Maître de conférences A au département de géographie de l'USTHB. Ses travaux portent sur Géographie Physique. Encadre des mémoires de master et contribue activement à des projets de recherche en partenariat.",
    "projets": 6
  },
  {
    "id": 124,
    "nom": "Rachid Ketteb",
    "departement": "Géophysique",
    "grade": "Maître de Conférences B",
    "email": "rachid.ketteb@usthb.dz",
    "competences": [
      "Géophysique",
      "Sismologie",
      "Traitement du Signal",
      "Prospection",
      "Modélisation Géophysique"
    ],
    "bio": "Maître de conférences B au département de géophysique de l'USTHB. Spécialisé(e) en Géophysique, mène des travaux de recherche et contribue à la formation des étudiants en géophysique appliquée.",
    "projets": 7
  },
  {
    "id": 125,
    "nom": "Fatma Khaldaoui",
    "departement": "Géophysique",
    "grade": "Maître de Conférences A",
    "email": "fatma.khaldaoui@usthb.dz",
    "competences": [
      "Prospection Géophysique",
      "Gravimétrie",
      "Magnétométrie",
      "Géophysique Appliquée",
      "Inversion Géophysique"
    ],
    "bio": "Maître de conférences A en géophysique. Ses travaux de recherche portent sur Prospection Géophysique. Participe à des projets nationaux de surveillance et d'évaluation des risques géophysiques.",
    "projets": 8
  },
  {
    "id": 126,
    "nom": "Radia Kherchouche",
    "departement": "Géophysique",
    "grade": "Maître Assistant B",
    "email": "radia.kherchouche@usthb.dz",
    "competences": [
      "Géophysique",
      "Sismologie",
      "Traitement du Signal Sismique",
      "Prospection",
      "Modélisation"
    ],
    "bio": "Maître assistant B au département de géophysique. S'intéresse à Géophysique et contribue aux activités de recherche du laboratoire.",
    "projets": 9
  },
  {
    "id": 127,
    "nom": "Louardi Kherrour",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Professeur",
    "email": "louardi.kherrour@usthb.dz",
    "competences": [
      "Aménagement du Territoire",
      "SIG",
      "Télédétection",
      "Planification Urbaine",
      "Développement Durable"
    ],
    "bio": "Professeur en géographie et aménagement du territoire à l'USTHB. Spécialiste en Aménagement du Territoire, avec une longue expérience dans la recherche et l'encadrement doctoral. Auteur de nombreuses publications nationales et internationales.",
    "projets": 10
  },
  {
    "id": 128,
    "nom": "Yamina Khichane",
    "departement": "Géophysique",
    "grade": "Maître Assistant A",
    "email": "yamina.khichane@usthb.dz",
    "competences": [
      "Géophysique",
      "Sismologie",
      "Traitement Sismique",
      "Prospection Géophysique",
      "Modélisation"
    ],
    "bio": "Maître assistant A en géophysique à l'USTHB. Travaille sur Géophysique dans le cadre de ses activités de recherche et d'enseignement.",
    "projets": 11
  },
  {
    "id": 129,
    "nom": "Sofiane Labar",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Professeur",
    "email": "sofiane.labar@usthb.dz",
    "competences": [
      "SIG",
      "Géographie Physique",
      "Climatologie",
      "Gestion des Ressources Naturelles",
      "Développement Régional"
    ],
    "bio": "Professeur en géographie et aménagement du territoire à l'USTHB. Spécialiste en SIG, avec une longue expérience dans la recherche et l'encadrement doctoral. Auteur de nombreuses publications nationales et internationales.",
    "projets": 12
  },
  {
    "id": 130,
    "nom": "Aziz Laleg",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant A",
    "email": "aziz.laleg@usthb.dz",
    "competences": [
      "SIG",
      "Cartographie",
      "Géographie Humaine",
      "Aménagement du Territoire",
      "Analyse Spatiale"
    ],
    "bio": "Maître assistant A au département de géographie de l'USTHB. Travaille sur des thématiques liées à SIG. Participe aux activités pédagogiques et de recherche du laboratoire.",
    "projets": 1
  },
  {
    "id": 131,
    "nom": "Abdelhakim Lazouni",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "abdelhakim.lazouni@usthb.dz",
    "competences": [
      "Minéralogie",
      "Pétrographie",
      "Géochimie",
      "Ressources Minérales",
      "Géologie Appliquée"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Minéralogie, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 2
  },
  {
    "id": 132,
    "nom": "Radhia Legrioui",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "radhia.legrioui@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Cartographie Géologique",
      "Sédimentologie"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Géologie Structurale, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 3
  },
  {
    "id": 133,
    "nom": "Nadir Louchahi",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant B",
    "email": "nadir.louchahi@usthb.dz",
    "competences": [
      "SIG",
      "Géographie",
      "Cartographie",
      "Aménagement du Territoire",
      "Analyse Spatiale"
    ],
    "bio": "Maître assistant B en géographie et aménagement du territoire. S'intéresse à SIG dans le cadre de ses activités d'enseignement et de recherche à l'USTHB.",
    "projets": 4
  },
  {
    "id": 134,
    "nom": "Soraya Louerguioui",
    "departement": "Géophysique",
    "grade": "Professeur",
    "email": "soraya.louerguioui@usthb.dz",
    "competences": [
      "Géophysique Pétrolière",
      "Sismique Réflexion",
      "Interprétation Sismique",
      "Géophysique Interne",
      "Gravimétrie"
    ],
    "bio": "Professeur au département de géophysique de l'USTHB. Expert reconnu en Géophysique Pétrolière, avec une contribution majeure à la recherche géophysique en Algérie et au Maghreb. Encadre des doctorants et collabore avec des institutions internationales.",
    "projets": 5
  },
  {
    "id": 135,
    "nom": "Nabila Maandi",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "nabila.maandi@usthb.dz",
    "competences": [
      "Minéralogie",
      "Géologie Structurale",
      "Géochimie",
      "Terrain Géologique",
      "Paléontologie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Minéralogie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 6
  },
  {
    "id": 136,
    "nom": "Hind Madani",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "hind.madani@usthb.dz",
    "competences": [
      "SIG",
      "Urbanisme",
      "Analyse Spatiale",
      "Cartographie",
      "Géographie Urbaine"
    ],
    "bio": "Maître de conférences B spécialisée en SIG au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 7
  },
  {
    "id": 137,
    "nom": "Djamel Maizi",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "djamel.maizi@usthb.dz",
    "competences": [
      "Pétrographie",
      "Minéralogie",
      "Géochimie",
      "Roches Cristallines",
      "Géologie Régionale"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Pétrographie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 8
  },
  {
    "id": 138,
    "nom": "Leila Mansour",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Professeur",
    "email": "leila.mansour@usthb.dz",
    "competences": [
      "SIG",
      "Géographie Physique",
      "Climatologie",
      "Gestion des Ressources Naturelles",
      "Développement Régional"
    ],
    "bio": "Professeur en géographie et aménagement du territoire à l'USTHB. Spécialiste en SIG, avec une longue expérience dans la recherche et l'encadrement doctoral. Auteur de nombreuses publications nationales et internationales.",
    "projets": 9
  },
  {
    "id": 139,
    "nom": "Yassamina Meddi",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "yassamina.meddi@usthb.dz",
    "competences": [
      "Minéralogie",
      "Géologie Structurale",
      "Géochimie",
      "Terrain Géologique",
      "Paléontologie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Minéralogie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 10
  },
  {
    "id": 140,
    "nom": "Samira Mendir",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "samira.mendir@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Cartographie Géologique",
      "Sédimentologie"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Géologie Structurale, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 11
  },
  {
    "id": 141,
    "nom": "Bouabdellah Menzoul",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "bouabdellah.menzoul@usthb.dz",
    "competences": [
      "Hydrogéologie",
      "Hydrogéochimie",
      "Ressources en Eau",
      "Milieu Karstique",
      "Modélisation Hydrogéologique"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Hydrogéologie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 12
  },
  {
    "id": 142,
    "nom": "Fadila Mermoul",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "fadila.mermoul@usthb.dz",
    "competences": [
      "Sédimentologie",
      "Stratigraphie",
      "Paléontologie",
      "Milieux Sédimentaires",
      "Bassin Sédimentaire"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Sédimentologie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 1
  },
  {
    "id": 143,
    "nom": "Aida Mesli",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant A",
    "email": "aida.mesli@usthb.dz",
    "competences": [
      "Télédétection",
      "Géographie Physique",
      "Planification Locale",
      "Cartographie",
      "SIG"
    ],
    "bio": "Maître assistant A au département de géographie de l'USTHB. Travaille sur des thématiques liées à Télédétection. Participe aux activités pédagogiques et de recherche du laboratoire.",
    "projets": 2
  },
  {
    "id": 144,
    "nom": "Imene Metatla",
    "departement": "Géologie",
    "grade": "Maître Assistant B",
    "email": "imene.metatla@usthb.dz",
    "competences": [
      "Géologie",
      "Cartographie",
      "Stratigraphie",
      "Pétrographie",
      "Géologie Régionale"
    ],
    "bio": "Maître assistant B au département de géologie de l'USTHB. Développe ses recherches sur Géologie tout en assurant des missions pédagogiques.",
    "projets": 3
  },
  {
    "id": 145,
    "nom": "Abdenaceur Metouchi",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "abdenaceur.metouchi@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Sédimentologie",
      "Minéralogie"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Géologie Structurale. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 4
  },
  {
    "id": 146,
    "nom": "Fariza Metsana",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "fariza.metsana@usthb.dz",
    "competences": [
      "Pétrographie",
      "Minéralogie",
      "Géochimie",
      "Roches Cristallines",
      "Géologie Régionale"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Pétrographie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 5
  },
  {
    "id": 147,
    "nom": "Malika Mokri",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "malika.mokri@usthb.dz",
    "competences": [
      "Minéralogie",
      "Géologie Structurale",
      "Géochimie",
      "Terrain Géologique",
      "Paléontologie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Minéralogie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 6
  },
  {
    "id": 148,
    "nom": "Mohammad Nadir Naimi",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "mohammad.naimi@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Cartographie Géologique",
      "Sédimentologie"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Géologie Structurale, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 7
  },
  {
    "id": 149,
    "nom": "Abdelkrim Nemra",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "abdelkrim.nemra@usthb.dz",
    "competences": [
      "Pétrographie",
      "Minéralogie",
      "Géochimie",
      "Roches Cristallines",
      "Géologie Régionale"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Pétrographie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 8
  },
  {
    "id": 150,
    "nom": "Walid Rehal",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "walid.rehal@usthb.dz",
    "competences": [
      "SIG",
      "Urbanisme",
      "Analyse Spatiale",
      "Cartographie",
      "Géographie Urbaine"
    ],
    "bio": "Maître de conférences B spécialisée en SIG au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 9
  },
  {
    "id": 151,
    "nom": "Mohamed Abdessamed Rezzaz",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Professeur",
    "email": "mohamed.rezzaz@usthb.dz",
    "competences": [
      "Aménagement du Territoire",
      "SIG",
      "Télédétection",
      "Planification Urbaine",
      "Développement Durable"
    ],
    "bio": "Professeur en géographie et aménagement du territoire à l'USTHB. Spécialiste en Aménagement du Territoire, avec une longue expérience dans la recherche et l'encadrement doctoral. Auteur de nombreuses publications nationales et internationales.",
    "projets": 10
  },
  {
    "id": 152,
    "nom": "Djaber Riene",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant B",
    "email": "djaber.riene@usthb.dz",
    "competences": [
      "SIG",
      "Géographie",
      "Cartographie",
      "Aménagement du Territoire",
      "Analyse Spatiale"
    ],
    "bio": "Maître assistant B en géographie et aménagement du territoire. S'intéresse à SIG dans le cadre de ses activités d'enseignement et de recherche à l'USTHB.",
    "projets": 11
  },
  {
    "id": 153,
    "nom": "Hasna Saadi",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant A",
    "email": "hasna.saadi@usthb.dz",
    "competences": [
      "Télédétection",
      "Géographie Physique",
      "Planification Locale",
      "Cartographie",
      "SIG"
    ],
    "bio": "Maître assistant A au département de géographie de l'USTHB. Travaille sur des thématiques liées à Télédétection. Participe aux activités pédagogiques et de recherche du laboratoire.",
    "projets": 12
  },
  {
    "id": 154,
    "nom": "Madjid Sadat",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant B",
    "email": "madjid.sadat@usthb.dz",
    "competences": [
      "SIG",
      "Géographie",
      "Cartographie",
      "Aménagement du Territoire",
      "Analyse Spatiale"
    ],
    "bio": "Maître assistant B en géographie et aménagement du territoire. S'intéresse à SIG dans le cadre de ses activités d'enseignement et de recherche à l'USTHB.",
    "projets": 1
  },
  {
    "id": 155,
    "nom": "Ratiba Sahoui",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "ratiba.sahoui@usthb.dz",
    "competences": [
      "Pétrographie",
      "Minéralogie",
      "Géochimie",
      "Roches Cristallines",
      "Géologie Régionale"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Pétrographie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 2
  },
  {
    "id": 156,
    "nom": "Amira Saich",
    "departement": "Géophysique",
    "grade": "Maître Assistant A",
    "email": "amira.saich@usthb.dz",
    "competences": [
      "Géophysique",
      "Sismologie",
      "Traitement Sismique",
      "Prospection Géophysique",
      "Modélisation"
    ],
    "bio": "Maître assistant A en géophysique à l'USTHB. Travaille sur Géophysique dans le cadre de ses activités de recherche et d'enseignement.",
    "projets": 3
  },
  {
    "id": 157,
    "nom": "Saddek Samai",
    "departement": "Géophysique",
    "grade": "Maître de Conférences B",
    "email": "saddek.samai@usthb.dz",
    "competences": [
      "Électromagnétisme",
      "Géophysique Appliquée",
      "Méthodes Géophysiques",
      "Interprétation",
      "Sismique"
    ],
    "bio": "Maître de conférences B au département de géophysique de l'USTHB. Spécialisé(e) en Électromagnétisme, mène des travaux de recherche et contribue à la formation des étudiants en géophysique appliquée.",
    "projets": 4
  },
  {
    "id": 158,
    "nom": "Leila Samai",
    "departement": "Géophysique",
    "grade": "Maître de Conférences B",
    "email": "leila.samai@usthb.dz",
    "competences": [
      "Géophysique",
      "Sismologie",
      "Traitement du Signal",
      "Prospection",
      "Modélisation Géophysique"
    ],
    "bio": "Maître de conférences B au département de géophysique de l'USTHB. Spécialisé(e) en Géophysique, mène des travaux de recherche et contribue à la formation des étudiants en géophysique appliquée.",
    "projets": 5
  },
  {
    "id": 159,
    "nom": "M'Hammed Setti",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Professeur",
    "email": "m'hammed.setti@usthb.dz",
    "competences": [
      "SIG",
      "Géographie Physique",
      "Climatologie",
      "Gestion des Ressources Naturelles",
      "Développement Régional"
    ],
    "bio": "Professeur en géographie et aménagement du territoire à l'USTHB. Spécialiste en SIG, avec une longue expérience dans la recherche et l'encadrement doctoral. Auteur de nombreuses publications nationales et internationales.",
    "projets": 6
  },
  {
    "id": 160,
    "nom": "Khalil Souiher",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "khalil.souiher@usthb.dz",
    "competences": [
      "SIG",
      "Urbanisme",
      "Analyse Spatiale",
      "Cartographie",
      "Géographie Urbaine"
    ],
    "bio": "Maître de conférences B spécialisée en SIG au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 7
  },
  {
    "id": 161,
    "nom": "Youcef Taibi",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "youcef.taibi@usthb.dz",
    "competences": [
      "Aménagement Rural",
      "Gestion de l'Environnement",
      "Télédétection",
      "Développement Durable",
      "SIG"
    ],
    "bio": "Maître de conférences B spécialisée en Aménagement Rural au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 8
  },
  {
    "id": 162,
    "nom": "Mohamed Tas",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "mohamed.tas@usthb.dz",
    "competences": [
      "Géologie",
      "Cartographie Géologique",
      "Stratigraphie",
      "Sédimentologie",
      "Pétrographie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Géologie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 9
  },
  {
    "id": 163,
    "nom": "Mohamed Yacine Tebbouche",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "mohamed.tebbouche@usthb.dz",
    "competences": [
      "Sédimentologie",
      "Stratigraphie",
      "Paléontologie",
      "Milieux Sédimentaires",
      "Bassin Sédimentaire"
    ],
    "bio": "Maître de conférences A en géologie à l'USTHB. Ses recherches sont axées sur Sédimentologie. Participe à des projets de terrain et publie régulièrement dans des revues scientifiques indexées.",
    "projets": 10
  },
  {
    "id": 164,
    "nom": "Fella Teboub",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "fella.teboub@usthb.dz",
    "competences": [
      "Géologie",
      "Cartographie Géologique",
      "Stratigraphie",
      "Sédimentologie",
      "Pétrographie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Géologie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 11
  },
  {
    "id": 165,
    "nom": "Nouzha Tekkouk",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant A",
    "email": "nouzha.tekkouk@usthb.dz",
    "competences": [
      "Télédétection",
      "Géographie Physique",
      "Planification Locale",
      "Cartographie",
      "SIG"
    ],
    "bio": "Maître assistant A au département de géographie de l'USTHB. Travaille sur des thématiques liées à Télédétection. Participe aux activités pédagogiques et de recherche du laboratoire.",
    "projets": 12
  },
  {
    "id": 166,
    "nom": "Katia Terni",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "katia.terni@usthb.dz",
    "competences": [
      "SIG",
      "Urbanisme",
      "Analyse Spatiale",
      "Cartographie",
      "Géographie Urbaine"
    ],
    "bio": "Maître de conférences B spécialisée en SIG au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 1
  },
  {
    "id": 167,
    "nom": "Zahera Tfyeche",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître Assistant A",
    "email": "zahera.tfyeche@usthb.dz",
    "competences": [
      "Télédétection",
      "Géographie Physique",
      "Planification Locale",
      "Cartographie",
      "SIG"
    ],
    "bio": "Maître assistant A au département de géographie de l'USTHB. Travaille sur des thématiques liées à Télédétection. Participe aux activités pédagogiques et de recherche du laboratoire.",
    "projets": 2
  },
  {
    "id": 168,
    "nom": "Chahira Dounia Amal Tigrine",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "chahira.tigrine@usthb.dz",
    "competences": [
      "SIG",
      "Urbanisme",
      "Analyse Spatiale",
      "Cartographie",
      "Géographie Urbaine"
    ],
    "bio": "Maître de conférences B spécialisée en SIG au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 3
  },
  {
    "id": 169,
    "nom": "Hayet Yagouni",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "hayet.yagouni@usthb.dz",
    "competences": [
      "Aménagement Rural",
      "Gestion de l'Environnement",
      "Télédétection",
      "Développement Durable",
      "SIG"
    ],
    "bio": "Maître de conférences B spécialisée en Aménagement Rural au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 4
  },
  {
    "id": 170,
    "nom": "Samira Wissem Yahia Cherif",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences A",
    "email": "samira.yahiacherif@usthb.dz",
    "competences": [
      "Planification Régionale",
      "Analyse Spatiale",
      "Géographie Sociale",
      "Développement Local",
      "SIG"
    ],
    "bio": "Maître de conférences A au département de géographie de l'USTHB. Ses travaux portent sur Planification Régionale. Encadre des mémoires de master et contribue activement à des projets de recherche en partenariat.",
    "projets": 5
  },
  {
    "id": 171,
    "nom": "Yasmina Yahiat",
    "departement": "Géophysique",
    "grade": "Professeur",
    "email": "yasmina.yahiat@usthb.dz",
    "competences": [
      "Magnétisme",
      "Électromagnétisme",
      "Prospection Géophysique",
      "Géophysique de Subsurface",
      "Modélisation Géophysique"
    ],
    "bio": "Professeur au département de géophysique de l'USTHB. Expert reconnu en Magnétisme, avec une contribution majeure à la recherche géophysique en Algérie et au Maghreb. Encadre des doctorants et collabore avec des institutions internationales.",
    "projets": 6
  },
  {
    "id": 172,
    "nom": "Imane Yaiche Temam",
    "departement": "Géologie",
    "grade": "Maître Assistant B",
    "email": "imane.yaichetemam@usthb.dz",
    "competences": [
      "Géologie",
      "Cartographie",
      "Stratigraphie",
      "Pétrographie",
      "Géologie Régionale"
    ],
    "bio": "Maître assistant B au département de géologie de l'USTHB. Développe ses recherches sur Géologie tout en assurant des missions pédagogiques.",
    "projets": 7
  },
  {
    "id": 173,
    "nom": "Nacima Youdjou",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "nacima.youdjou@usthb.dz",
    "competences": [
      "Minéralogie",
      "Géologie Structurale",
      "Géochimie",
      "Terrain Géologique",
      "Paléontologie"
    ],
    "bio": "Maître assistant A en géologie à l'USTHB. Ses activités de recherche portent sur Minéralogie. Impliqué(e) dans les sorties de terrain et les analyses de laboratoire.",
    "projets": 8
  },
  {
    "id": 174,
    "nom": "Lyes Zazi",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Maître de Conférences B",
    "email": "lyes.zazi@usthb.dz",
    "competences": [
      "SIG",
      "Urbanisme",
      "Analyse Spatiale",
      "Cartographie",
      "Géographie Urbaine"
    ],
    "bio": "Maître de conférences B spécialisée en SIG au sein du département de géographie et aménagement du territoire. Impliquée dans plusieurs projets de recherche sur le territoire algérien.",
    "projets": 9
  },
  {
    "id": 175,
    "nom": "Dalila Zekiri",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "dalila.zekiri@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Sédimentologie",
      "Minéralogie"
    ],
    "bio": "Professeur au département de géologie de l'USTHB, reconnu pour ses travaux sur Géologie Structurale. Dirige des projets de recherche nationaux et internationaux, et encadre de nombreux doctorants.",
    "projets": 10
  },
  {
    "id": 176,
    "nom": "Chawki Zerrouki",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "chawki.zerrouki@usthb.dz",
    "competences": [
      "Géologie Structurale",
      "Tectonique",
      "Stratigraphie",
      "Cartographie Géologique",
      "Sédimentologie"
    ],
    "bio": "Maître de conférences B au département de géologie. Spécialisé(e) en Géologie Structurale, contribue aux travaux de recherche du laboratoire et à l'encadrement des étudiants.",
    "projets": 11
  },
  {
    "id": 177,
    "nom": "Mahfoud Ziane",
    "departement": "Géographie et Aménagement du Territoire",
    "grade": "Professeur",
    "email": "mahfoud.ziane@usthb.dz",
    "competences": [
      "SIG",
      "Géographie Physique",
      "Climatologie",
      "Gestion des Ressources Naturelles",
      "Développement Régional"
    ],
    "bio": "Professeur en géographie et aménagement du territoire à l'USTHB. Spécialiste en SIG, avec une longue expérience dans la recherche et l'encadrement doctoral. Auteur de nombreuses publications nationales et internationales.",
    "projets": 12
  },
  {
    "id": 178,
    "nom": "Mohamed Hamoudi",
    "departement": "Géophysique",
    "grade": "Professeur",
    "email": "hamoudi@usthb.dz",
    "competences": ["Sismologie", "Géophysique Interne", "Risques Majeurs", "Physique du Globe", "Modélisation"],
    "bio": "Professeur au département de géophysique de l'USTHB, directeur du laboratoire de géophysique (LGEOPH). Expert reconnu en sismologie et en risques majeurs. Encadre de nombreux doctorants et collabore avec des institutions internationales.",
    "projets": 14
  },
  {
    "id": 179,
    "nom": "Amira Saiche",
    "departement": "Géophysique",
    "grade": "Maître Assistant A",
    "email": "amira_gp@yahoo.fr",
    "competences": ["Sismologie", "Risques Sismiques", "Géophysique Interne", "Traitement du Signal", "Modélisation"],
    "bio": "Maître assistant A en géophysique à l'USTHB. Travaille sur la sismologie dans le cadre de ses activités de recherche et d'enseignement au sein de l'équipe Sismologie et Risques Majeurs du LGEOPH.",
    "projets": 3
  },
  {
    "id": 180,
    "nom": "Leila Benhenni",
    "departement": "Géophysique",
    "grade": "Maître Assistant A",
    "email": "lbenhenni@usthb.dz",
    "competences": ["Méthodes Potentielles", "Gravimétrie", "Magnétisme", "Géophysique de Subsurface", "Modélisation"],
    "bio": "Maître assistant A en géophysique à l'USTHB. Membre de l'équipe Méthodes Potentielles et Planétologie du LGEOPH. Travaille sur les méthodes potentielles appliquées à l'exploration géophysique.",
    "projets": 2
  },
  {
    "id": 181,
    "nom": "Walid Farhi",
    "departement": "Géophysique",
    "grade": "Maître de Conférences A",
    "email": "wfarhi86@gmail.com",
    "competences": ["Méthodes Potentielles", "Gravimétrie", "Magnétométrie", "Interprétation Géophysique", "Géophysique Pétrolière"],
    "bio": "Maître de conférences A en géophysique à l'USTHB. Membre de l'équipe Méthodes Potentielles et Planétologie. Ses recherches portent sur les méthodes potentielles appliquées à l'exploration en Algérie.",
    "projets": 5
  },
  {
    "id": 182,
    "nom": "Amar Boudella",
    "departement": "Géophysique",
    "grade": "Professeur",
    "email": "boudellaamar@yahoo.com",
    "competences": ["Géophysique Pétrolière", "Diagraphies", "Sismique Réflexion", "Géophysique de Subsurface", "Modélisation"],
    "bio": "Professeur au département de géophysique de l'USTHB. Expert en géophysique de subsurface et diagraphies. Contribue significativement à la formation des ingénieurs en géophysique appliquée au secteur pétrolier.",
    "projets": 10
  },
  {
    "id": 183,
    "nom": "Yamina Aoumer",
    "departement": "Géophysique",
    "grade": "Maître Assistant A",
    "email": "y.aoumer@gmail.com",
    "competences": ["Géophysique de Subsurface", "Sismique", "Traitement des Données", "Interprétation Géophysique", "Modélisation"],
    "bio": "Maître assistant A en géophysique à l'USTHB, membre de l'équipe Géophysique de Subsurface du LGEOPH. Travaille sur le traitement et l'interprétation des données géophysiques en subsurface.",
    "projets": 2
  },
  {
    "id": 184,
    "nom": "Zinealabidine Boumelit",
    "departement": "Géophysique",
    "grade": "Maître Assistant A",
    "email": "boumelit-zinou@hotmail.fr",
    "competences": ["Géophysique de Subsurface", "Méthodes Électriques", "Sismique", "Prospection", "Modélisation"],
    "bio": "Maître assistant A en géophysique à l'USTHB, membre de l'équipe Géophysique de Subsurface. Mène des recherches sur les méthodes géophysiques appliquées à la prospection de subsurface.",
    "projets": 2
  },
  {
    "id": 185,
    "nom": "Naima Zaourar",
    "departement": "Géophysique",
    "grade": "Professeur",
    "email": "naimaboulasba@gmail.com",
    "competences": ["Géophysique Externe", "Électromagnétisme", "Ionosphère", "Géomagnétisme", "Modélisation"],
    "bio": "Professeur au département de géophysique de l'USTHB. Spécialiste en géophysique externe, ses travaux portent sur les phénomènes ionosphériques et géomagnétiques. Membre de l'équipe Géophysique Externe du LGEOPH.",
    "projets": 8
  },
  {
    "id": 186,
    "nom": "Abdelabasset Boulassel",
    "departement": "Géophysique",
    "grade": "Maître de Conférences B",
    "email": "boulasselsaabdelbasset@gmail.com",
    "competences": ["Géophysique Externe", "Électromagnétisme", "Géomagnétisme", "Traitement du Signal", "Modélisation"],
    "bio": "Maître de conférences B en géophysique à l'USTHB. Membre de l'équipe Géophysique Externe du LGEOPH. Travaille sur les méthodes électromagnétiques et l'étude du champ géomagnétique.",
    "projets": 3
  },
  {
    "id": 187,
    "nom": "Khadidja Moussaoui",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "khadidja.moussaoui@usthb.dz",
    "competences": ["Minéralogie", "Pétrographie", "Métallogénie", "Volcanisme", "Géochimie"],
    "bio": "Maître de conférences B au département de géologie de l'USTHB. Membre du laboratoire LMMA, équipe des minéralisations liées au volcanisme. Spécialisée en minéralogie et métallogénie.",
    "projets": 4
  },
  {
    "id": 188,
    "nom": "Fella Tebboub",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "fella.tebboub@usthb.dz",
    "competences": ["Géologie Structurale", "Métallogénie", "Géochimie", "Cartographie Géologique", "Terrain Géologique"],
    "bio": "Maître assistant A en géologie à l'USTHB. Membre du laboratoire LMMA, équipe des minéralisations de l'Est et du SW algérien. Participe aux travaux de terrain et aux analyses géochimiques.",
    "projets": 3
  },
  {
    "id": 189,
    "nom": "Abdelhak Talbi",
    "departement": "Géologie",
    "grade": "Professeur",
    "email": "abdelhak.talbi@usthb.dz",
    "competences": ["Pétrologie Magmatique", "Minéralogie", "Géochimie", "Métaux Rares", "Granites"],
    "bio": "Professeur au département de géologie de l'USTHB, membre du laboratoire LMMA. Expert en pétrologie des roches magmatiques et des granites à métaux rares en Algérie. Encadre des doctorants.",
    "projets": 9
  },
  {
    "id": 190,
    "nom": "Fadela Alligui",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "Fadila.alligui@gmail.com",
    "competences": ["Pétrologie Magmatique", "Roches Ignées", "Géochimie", "Minéralogie", "Magmatisme Algérien"],
    "bio": "Maître de conférences A en géologie à l'USTHB. Chef d'équipe Pétrologie des roches magmatiques au laboratoire LMMA. Spécialisée dans l'étude du magmatisme algérien et des roches ignées.",
    "projets": 6
  },
  {
    "id": 191,
    "nom": "Yacine Djediat",
    "departement": "Géologie",
    "grade": "Maître de Conférences A",
    "email": "yacine.djediat@usthb.dz",
    "competences": ["Géologie du Tell", "Marge Algérienne", "Géologie Structurale", "Stratigraphie", "Tectonique"],
    "bio": "Maître de conférences A en géologie à l'USTHB, chef d'équipe Tell et Marge Algérienne au laboratoire LGBSO. Ses travaux portent sur la géologie du Tell algérien et de la marge continentale.",
    "projets": 5
  },
  {
    "id": 192,
    "nom": "Souhila Bagdi Issad",
    "departement": "Géologie",
    "grade": "Maître de Conférences B",
    "email": "souhila.bagdiissad@usthb.dz",
    "competences": ["Géologie du Tell", "Stratigraphie", "Sédimentologie", "Cartographie Géologique", "Marge Continentale"],
    "bio": "Maître de conférences B en géologie à l'USTHB, membre de l'équipe Tell et Marge Algérienne du laboratoire LGBSO. Travaille sur la stratigraphie et la sédimentologie du Tell algérien.",
    "projets": 3
  },
  {
    "id": 193,
    "nom": "Naima Ouldhamouda",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "naima.ouldhamouda@usthb.dz",
    "competences": ["Géologie du Tell", "Stratigraphie", "Sédimentologie", "Paléontologie", "Terrain Géologique"],
    "bio": "Maître assistant A en géologie à l'USTHB, membre de l'équipe Tell et Marge Algérienne du laboratoire LGBSO. Participe aux travaux de terrain et aux analyses stratigraphiques.",
    "projets": 2
  },
  {
    "id": 194,
    "nom": "Wassila Bouruoiba",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "wassila.bouruoiba@usthb.dz",
    "competences": ["Macro-Paléontologie", "Paléoenvironnements", "Stratigraphie", "Terrain Géologique", "Sédimentologie"],
    "bio": "Maître assistant A en géologie à l'USTHB. Membre de l'équipe Macro-Paléontologie et Environnements de Dépôt du laboratoire LGBSO. Travaille sur les faunes fossiles et les paléoenvironnements.",
    "projets": 2
  },
  {
    "id": 195,
    "nom": "Hanane Elmanai",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "hanane.elmanai@usthb.dz",
    "competences": ["Micro-Paléontologie", "Stratigraphie", "Foraminifères", "Biostratigraphie", "Sédimentologie"],
    "bio": "Maître assistant A en géologie à l'USTHB. Membre de l'équipe Micro-Paléontologie et Stratigraphie du laboratoire LGBSO. Spécialisée dans l'étude des microfossiles et la biostratigraphie.",
    "projets": 2
  },
  {
    "id": 196,
    "nom": "Assia Khallas",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "assia.khallas@usthb.dz",
    "competences": ["Micro-Paléontologie", "Stratigraphie", "Biostratigraphie", "Paléoenvironnements", "Sédimentologie"],
    "bio": "Maître assistant A en géologie à l'USTHB. Membre de l'équipe Micro-Paléontologie et Stratigraphie du laboratoire LGBSO. Travaille sur la biostratigraphie et les paléoenvironnements sédimentaires.",
    "projets": 2
  },
  {
    "id": 197,
    "nom": "Asma Mofredj",
    "departement": "Géologie",
    "grade": "Maître Assistant A",
    "email": "asma.mofredj@usthb.dz",
    "competences": ["Micro-Paléontologie", "Stratigraphie", "Foraminifères", "Sédimentologie", "Analyse de Bassin"],
    "bio": "Maître assistant A en géologie à l'USTHB. Membre de l'équipe Micro-Paléontologie et Stratigraphie du laboratoire LGBSO. Ses recherches portent sur la micropaléontologie et la stratigraphie des séries algériennes.",
    "projets": 2
  },
  {
    "id": 198,
    "nom": "Lynda Ouahyoune",
    "departement": "Géophysique",
    "grade": "Maître Assistant A",
    "email": "ouahiuonelynda@gmail.com",
    "competences": ["Méthodes Potentielles", "Gravimétrie", "Magnétisme", "Traitement des Données Géophysiques", "Modélisation"],
    "bio": "Maître assistant A en géophysique à l'USTHB. Membre de l'équipe Méthodes Potentielles et Planétologie du LGEOPH. Ses travaux portent sur les méthodes potentielles appliquées à la géophysique régionale.",
    "projets": 2
  }
];

// --- Sample initial teachers (examples from other depts) ---
const initialTeachers = [
  {
    id: 1, nom: "Dr. Amina Belouizdad", departement: "Informatique", grade: "Maître de Conférences A",
    email: "a.belouizdad@usthb.dz",
    competences: ["Intelligence Artificielle", "Machine Learning", "Python", "Data Science", "Deep Learning"],
    bio: "Spécialiste en IA avec 12 ans d expérience. Auteure de 30+ publications dans des revues indexées.", projets: 8,
  },
  {
    id: 2, nom: "Pr. Karim Meziane", departement: "Génie Civil", grade: "Professeur",
    email: "k.meziane@usthb.dz",
    competences: ["BTP", "Structures", "Calcul Parasismique", "BIM", "Matériaux de Construction"],
    bio: "Expert en structures parasismiques. Consultant pour plusieurs projets d infrastructures en Algérie.", projets: 15,
  },
];

const extraTeachers = [
  {
    "id": 200,
    "nom": "Brahim ABBACI",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "brahim.abbaci@gmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences A au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 201,
    "nom": "Mourad ABCHICHE",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "mouradabchiche01@gmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences B au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 202,
    "nom": "Farouk ADDA",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "farouk.adda@usthb.edu.dz",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences B au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 203,
    "nom": "Aldjia AIDER",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "aider_aldjia@hotmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre assistant A au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 204,
    "nom": "Yacine AIT AMRANE",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "Professeur",
    "email": "yacinait@gmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "Professeur au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 205,
    "nom": "Sofiane Abdelhamid ATMANI",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "atmani.sofiane@hotmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences B au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 206,
    "nom": "Aicha BATOUL",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "Professeur",
    "email": "aicha.batoul@usthb.edu.dz",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "Professeur au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 207,
    "nom": "Saida BEKHOUCHE",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "sbekhouche17@gmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre assistant A au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 208,
    "nom": "Abdelaziz BELLAGH",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "bellaghabdelaziz2016@gmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences A au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 209,
    "nom": "Nasreddine BENBELKACEM",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "nasreddine.benbelkacem@usthb.edu.dz",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences B au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 210,
    "nom": "Nabil BENNENNI",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "nabil.bennenni@gmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences A au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 211,
    "nom": "Chahrazed BENOUARET",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "chahrabenoua@hotmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences B au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 212,
    "nom": "Boualem BENSEBA",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "Professeur",
    "email": "boualem.benseba@usthb.edu.dz",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "Professeur au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 213,
    "nom": "Ilhem BENZAOUI",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "ibenzaoui@mail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre assistant A au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 214,
    "nom": "Rachid BOUCHENNA",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "rachidbouchenna@yahoo.fr",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences A au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 215,
    "nom": "Chahrazade BOUYACOUB",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "cbouyacoub@yahoo.fr",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences B au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 216,
    "nom": "Redha CHELLAL",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "chellal.redha@gmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences B au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 217,
    "nom": "Karima DJAIB",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "kdjaib65@gmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre assistant A au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 218,
    "nom": "Akila DJOUMAKH",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "adjoumakh@yahoo.fr",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences B au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 219,
    "nom": "Zahia Fatma FERNANE",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "fernanezahia@gmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre assistant A au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 220,
    "nom": "Tarek GARICI",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "tarek.garici@usthb.edu.dz",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences A au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 221,
    "nom": "Saida HADDADA",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "benatiasaida@gmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre assistant A au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 222,
    "nom": "Mohand Ouamar HERNANE",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "Professeur",
    "email": "vdpgr.maths@gmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "Professeur au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 223,
    "nom": "Nora MAHLOUL",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "noramahloul@yahoo.fr",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences B au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 224,
    "nom": "Nadia MAMMA",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "nadia.mamma@yahoo.fr",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre assistant A au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 225,
    "nom": "Youcef MAOUCHE",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "youcef.maouche@usthb.edu.dz",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences A au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 226,
    "nom": "Amel MAOUCHE",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "ryyyma@gmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre assistant A au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 227,
    "nom": "Mohamed MECHACHA",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "mohamed.mechacha@gmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences B au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 228,
    "nom": "Rachida MOUHOUB",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "mouhoub636@gmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre assistant A au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 229,
    "nom": "Razika NIBOUCHA",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "niboucha_razika@yahoo.fr",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences B au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 230,
    "nom": "Med-Salem REZAOUI",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "Professeur",
    "email": "s_rezaoui@yahoo.fr",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "Professeur au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 231,
    "nom": "Schehrazad SELMANE",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "Professeur",
    "email": "scselmane@yahoo.fr",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "Professeur au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 232,
    "nom": "Fadhila SIAHMED",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant B",
    "email": "siahmedfadila6@gmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre assistant B au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 233,
    "nom": "Leila Schehrazade ZERROUKHAT",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "szerroukhat@yahoo.fr",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre de confErences B au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 234,
    "nom": "Nouara ZOUBIR",
    "departement": "AlgEbre et ThEorie des Nombres",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "znznouara42@gmail.com",
    "competences": [
      "AlgEbre",
      "ThEorie des Groupes",
      "ThEorie des Nombres",
      "AlgEbre Commutative",
      "Combinatoire"
    ],
    "bio": "MaEtre assistant A au dEpartement de AlgEbre et ThEorie des Nombres de l'USTHB.",
    "projets": 0
  },
  {
    "id": 235,
    "nom": "Soraya ABDELAZIZ",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "sorayaabd2@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 236,
    "nom": "Mahdi ABID",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "m_abid_99@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 237,
    "nom": "Naas ADJIMI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "naasadjimi@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 238,
    "nom": "Fatah AGGOUNE",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "agg-fatah@hotmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 239,
    "nom": "Mohammed AILI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "mohammed.aili@usthb.edu.dz",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 240,
    "nom": "Abdelhamid AINOUZ",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "ainouz@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 241,
    "nom": "Naima AISSA",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "Professeur",
    "email": "aissa.naima@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "Professeur au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 242,
    "nom": "Tarik ALIZIANE",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "Professeur",
    "email": "taliziane@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "Professeur au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 243,
    "nom": "Malika AMIR",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "a_malika07@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 244,
    "nom": "Ali ASSEM",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "albimaf@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 245,
    "nom": "Aldjia ATTALLAH",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "attallahwarda@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 246,
    "nom": "Abdelkhalek BALEHOUANE",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "abdelkhalek.balehouane@usthb.edu.dz",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 247,
    "nom": "Samir BEDROUNI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "sbedrouni@usthb.dz",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 248,
    "nom": "Abdelhakim Tarik BELGHAZI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "hbelghazi@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 249,
    "nom": "Mehdi BELRAOUTI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "mehdi.belraouti@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 250,
    "nom": "Imen BENABBAS",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "benabbas.im@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 251,
    "nom": "Abdelkader BENABIDALLAH",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "a_benabidallah@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 252,
    "nom": "Ahlem BENRAOUDA",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "benraouda.ahlem@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 253,
    "nom": "Tounsia BENZEKRI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "Professeur",
    "email": "toubenzekri@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "Professeur au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 254,
    "nom": "Samira BEYOUD",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "formathematic@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 255,
    "nom": "Sara BIOUT",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "srbiout@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 256,
    "nom": "Rachida BOUDJERADA",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "ra.boudjerada@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 257,
    "nom": "Amira BOUGHOUFALA",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "boughoufalaamira000@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 258,
    "nom": "Aissa BOUKAROU",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "boukarouaissa@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 259,
    "nom": "Habiba BOULAIKI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "habiba_boulaiki@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 260,
    "nom": "Hizia BOUNADJA",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "hiziabounadja2@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 261,
    "nom": "Radia BOURAOUI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "bouraouiradia2@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 262,
    "nom": "Khaled El Ghaouti BOUTARENE",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "boutarenekhaled@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 263,
    "nom": "Aicha CHAOUI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "chaoui_aicha2000@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 264,
    "nom": "Aicha CHAREF KHODJA",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "acharefkhodja@yahoo.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 265,
    "nom": "Souad CHENTOUT",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "chentout@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 266,
    "nom": "Djamel Eddine CHERIET",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "dcheriet@usthb.dz",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 267,
    "nom": "Ouahiba CHERIKH",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "ouahiba_cherikh@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 268,
    "nom": "Dahira DALI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "dddahira@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 269,
    "nom": "Mohamed DEFFAF",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "m.deffaf@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 270,
    "nom": "Nadjiba FOUKROUN",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "nfoukroun@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 271,
    "nom": "Nardjes GASMI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "nardjesgasmi11951@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 272,
    "nom": "Takoua HAFSI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "h.takamer5@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 273,
    "nom": "Noureddine HANNOUN",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "nhannoun@usthb.dz",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 274,
    "nom": "Anis HEZZAM",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "anis.hezzam@usthb.edu.dz",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 275,
    "nom": "Hichem KASRI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "h.kasri@hotmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 276,
    "nom": "M'hamed KESRI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "Professeur",
    "email": "mkes33dz@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "Professeur au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 277,
    "nom": "Arezki KESSI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "Professeur",
    "email": "arkessi@yahoo.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "Professeur au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 278,
    "nom": "Sofiane KHOUTIR",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "khoutir.math@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 279,
    "nom": "Toufik LAADJ",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "Professeur",
    "email": "laadjt@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "Professeur au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 280,
    "nom": "Adel LACHOURI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "lachouri.adel@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 281,
    "nom": "Samia LAKHAL",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "slakhal65@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 282,
    "nom": "Khaled M'HAMED-MESSAOUD",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "KMhamedMessaoud@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 283,
    "nom": "Abdelouahab MAHMOUDI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "aomahmoudi@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 284,
    "nom": "Sihem MAHOUI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "sihem.mahoui@usthb.edu.dz",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 285,
    "nom": "Mohammed MEDJDEN",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "Professeur",
    "email": "mmedjden@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "Professeur au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 286,
    "nom": "Sana MERZOUGUI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "souhane1982@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 287,
    "nom": "Chahrazed MEZOUED",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "ch_mezoued@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 288,
    "nom": "Zaina NEMMAR",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "z.nemmar1@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 289,
    "nom": "Walid OUKIL",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "woukil@usthb.dz",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 290,
    "nom": "Malika OUSSALAH",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "oussalah_m@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 291,
    "nom": "Hadjer OUZZANE",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "hadjer.ouzzane7@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 292,
    "nom": "Said Yazid RAFFED",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "ysraffed@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 293,
    "nom": "Dirar REBAH",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "Professeur",
    "email": "dirarbath@yahoo.co.uk",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "Professeur au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 294,
    "nom": "Samira RIHANI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "maths_samdz@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 295,
    "nom": "Fatiha SAADALLAH",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "saadallah.fatiha@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 296,
    "nom": "Lamia SEGHOUR",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "seghour.lamia@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 297,
    "nom": "Messaoud SOUILAH",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences A",
    "email": "msouilah@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 298,
    "nom": "Fatima Zahra TANI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "tani.fatimazahra@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 299,
    "nom": "Leila TERFASSE",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "l.sebaa2016@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 300,
    "nom": "Arezki TOUZALINE",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "Professeur",
    "email": "touzalinearezki214@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "Professeur au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 301,
    "nom": "Moussa YAHI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre de ConfErences B",
    "email": "moussa-yahi@hotmail.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 302,
    "nom": "Nawel ZAIDI",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "zaidinawel@gmail.com",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 303,
    "nom": "Youcef ZIAD",
    "departement": "Analyse",
    "faculte": "MathEmatiques",
    "grade": "MaEtre Assistant A",
    "email": "z.youcef89@yahoo.fr",
    "competences": [
      "Analyse MathEmatique",
      "Equations aux DErivEes Partielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Calcul des Variations"
    ],
    "bio": "MaEtre assistant A au dEpartement de Analyse de l'USTHB.",
    "projets": 0
  },
  {
    "id": 304,
    "nom": "Mohamed ALLAB",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "m.allab@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "Professeur au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 305,
    "nom": "Amar AMOKRANE",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "amokrane@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "Professeur au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 306,
    "nom": "Fatima BENAMARA",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "f.benamara@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 307,
    "nom": "Noureddine BENHARRATS",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "n.benharrats@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "Professeur au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 308,
    "nom": "Dalila BENSAID",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "d.bensaid@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 309,
    "nom": "Yasmina BOUDISSA",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences B",
    "email": "y.boudissa@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 310,
    "nom": "Leila BOUSSOUF",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "l.boussouf@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 311,
    "nom": "Hocine DERRAR",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "h.derrar@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 312,
    "nom": "Fatiha DJAFRI",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre Assistant A",
    "email": "f.djafri@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre assistant A au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 313,
    "nom": "Abdelkrim FEKRACHE",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "a.fekrache@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 314,
    "nom": "Mohammed GRAINE",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "m.graine@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 315,
    "nom": "Nassima GUETTAF",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre Assistant A",
    "email": "n.guettaf@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre assistant A au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 316,
    "nom": "Samir HANNANE",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences B",
    "email": "s.hannane@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 317,
    "nom": "Malika HOCINE",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "m.hocine@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 318,
    "nom": "Zineb KESSI",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre Assistant A",
    "email": "z.kessi@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre assistant A au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 319,
    "nom": "Mohamed LAMROUS",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "m.lamrous@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "Professeur au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 320,
    "nom": "Hamid MANSOURI",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "h.mansouri@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "Professeur au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 321,
    "nom": "Nadia OUKRIF",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences B",
    "email": "n.oukrif@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 322,
    "nom": "Hafida RAHMOUN",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "h.rahmoun@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 323,
    "nom": "Abderrahmane SEGHOUR",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "a.seghour@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 324,
    "nom": "Mokhtar TAZROUT",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences B",
    "email": "m.tazrout@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 325,
    "nom": "Souad ZERROUKI",
    "departement": "Physique des Rayonnements",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "s.zerrouki@usthb.dz",
    "competences": [
      "Physique NuclEaire",
      "Rayonnements Ionisants",
      "DosimEtrie",
      "Radioprotection",
      "Physique Atomique"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Physique des Rayonnements de l'USTHB.",
    "projets": 0
  },
  {
    "id": 326,
    "nom": "Hamid AMAR",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "h.amar@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "Professeur au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 327,
    "nom": "Djilali BENSAID",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "dj.bensaid@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "Professeur au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 328,
    "nom": "Rachid BOUGRIOUA",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "r.bougrioua@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "MaEtre de confErences A au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 329,
    "nom": "Said DAOUD",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "s.daoud@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "Professeur au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 330,
    "nom": "Abdelkader DEKKAR",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences B",
    "email": "a.dekkar@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "MaEtre de confErences B au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 331,
    "nom": "Saida GOUMIRI",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "s.goumiri@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "MaEtre de confErences A au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 332,
    "nom": "Nasser GUERMAT",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "n.guermat@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "MaEtre de confErences A au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 333,
    "nom": "Rachida GUETTAF",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "MaEtre Assistant A",
    "email": "r.guettaf@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "MaEtre assistant A au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 334,
    "nom": "Salima HAMZA",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences B",
    "email": "s.hamza@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "MaEtre de confErences B au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 335,
    "nom": "Arezki IZERROUKEN",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "a.izerrouken@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "Professeur au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 336,
    "nom": "Abdelkrim KEFFOUS",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "a.keffous@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "Professeur au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 337,
    "nom": "Azzeddine KHELFANE",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "a.khelfane@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "MaEtre de confErences A au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 338,
    "nom": "Tahar LAOUI",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "t.laoui@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "Professeur au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 339,
    "nom": "Hocine MERADJI",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "h.meradji@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "Professeur au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 340,
    "nom": "Nadia MEZAOUI",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "MaEtre Assistant A",
    "email": "n.mezaoui@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "MaEtre assistant A au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 341,
    "nom": "Fatiha MOULAI-KHATIR",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "f.moulaikhatir@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "MaEtre de confErences A au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 342,
    "nom": "Kaddour RAHMOUN",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "k.rahmoun@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "Professeur au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 343,
    "nom": "Nour Eddine SARI",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "ne.sari@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "Professeur au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 344,
    "nom": "Abdelghani SOUDANI",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "a.soudani@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "MaEtre de confErences A au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 345,
    "nom": "Mustapha TABET",
    "departement": "MatEriaux et Composants",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "m.tabet@usthb.dz",
    "competences": [
      "Science des MatEriaux",
      "Physique du Solide",
      "Semiconducteurs",
      "NanomatEriaux",
      "Cristallographie"
    ],
    "bio": "Professeur au dEpartement de MatEriaux et Composants de l'USTHB.",
    "projets": 0
  },
  {
    "id": 346,
    "nom": "Rabah BENNACER",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "r.bennacer@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "Professeur au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 347,
    "nom": "Kamel BENDERRADJI",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "k.benderradji@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "MaEtre de confErences A au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 348,
    "nom": "Noureddine BENHARRATS",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "n.benharrats@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "Professeur au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 349,
    "nom": "Samir BENISSAD",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences B",
    "email": "s.benissad@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "MaEtre de confErences B au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 350,
    "nom": "Fatiha BOUAZIZ",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "f.bouaziz@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "MaEtre de confErences A au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 351,
    "nom": "Ali HADJADJ",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "a.hadjadj@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "Professeur au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 352,
    "nom": "Malika HENICHE",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences B",
    "email": "m.heniche@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "MaEtre de confErences B au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 353,
    "nom": "Amina KADDOURI",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "MaEtre Assistant A",
    "email": "a.kaddouri@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "MaEtre assistant A au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 354,
    "nom": "Smail KHALFALLAH",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "s.khalfallah@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "Professeur au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 355,
    "nom": "Rafik KHELFAOUI",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "r.khelfaoui@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "MaEtre de confErences A au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 356,
    "nom": "Zahia LEILA",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "MaEtre Assistant A",
    "email": "z.leila@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "MaEtre assistant A au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 357,
    "nom": "Dalila MAHDI",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences B",
    "email": "d.mahdi@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "MaEtre de confErences B au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 358,
    "nom": "Omar RAHLI",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "o.rahli@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "Professeur au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 359,
    "nom": "Noureddine SAIDANE",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "n.saidane@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "Professeur au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 360,
    "nom": "Mohamed SALHI",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "m.salhi@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "MaEtre de confErences A au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 361,
    "nom": "Azzedine SMAILI",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences B",
    "email": "a.smaili@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "MaEtre de confErences B au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 362,
    "nom": "Naima ZERAIBI",
    "departement": "EnergEtique et MEcanique des Fluides",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "n.zeraibi@usthb.dz",
    "competences": [
      "Thermodynamique",
      "MEcanique des Fluides",
      "Transfert de Chaleur",
      "Energies Renouvelables",
      "CFD"
    ],
    "bio": "Professeur au dEpartement de EnergEtique et MEcanique des Fluides de l'USTHB.",
    "projets": 0
  },
  {
    "id": 363,
    "nom": "Lamine BENKHALED",
    "departement": "Physique ThEorique",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "l.benkhaled@usthb.dz",
    "competences": [
      "Physique ThEorique",
      "MEcanique Quantique",
      "RelativitE",
      "Physique des Particules",
      "Cosmologie"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Physique ThEorique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 364,
    "nom": "Noureddine BOUARISSA",
    "departement": "Physique ThEorique",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "n.bouarissa@usthb.dz",
    "competences": [
      "Physique ThEorique",
      "MEcanique Quantique",
      "RelativitE",
      "Physique des Particules",
      "Cosmologie"
    ],
    "bio": "Professeur au dEpartement de Physique ThEorique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 365,
    "nom": "Fouad BRAHIM BELHAOUARI",
    "departement": "Physique ThEorique",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences B",
    "email": "f.brahimbelhaouari@usthb.dz",
    "competences": [
      "Physique ThEorique",
      "MEcanique Quantique",
      "RelativitE",
      "Physique des Particules",
      "Cosmologie"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Physique ThEorique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 366,
    "nom": "Mohamed CHAMI",
    "departement": "Physique ThEorique",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "m.chami@usthb.dz",
    "competences": [
      "Physique ThEorique",
      "MEcanique Quantique",
      "RelativitE",
      "Physique des Particules",
      "Cosmologie"
    ],
    "bio": "Professeur au dEpartement de Physique ThEorique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 367,
    "nom": "Abdelkarim CHERIFI",
    "departement": "Physique ThEorique",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "a.cherifi@usthb.dz",
    "competences": [
      "Physique ThEorique",
      "MEcanique Quantique",
      "RelativitE",
      "Physique des Particules",
      "Cosmologie"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Physique ThEorique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 368,
    "nom": "Fatiha DJAMA",
    "departement": "Physique ThEorique",
    "faculte": "Physique",
    "grade": "MaEtre Assistant A",
    "email": "f.djama@usthb.dz",
    "competences": [
      "Physique ThEorique",
      "MEcanique Quantique",
      "RelativitE",
      "Physique des Particules",
      "Cosmologie"
    ],
    "bio": "MaEtre assistant A au dEpartement de Physique ThEorique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 369,
    "nom": "Rabah GUERROUDJI",
    "departement": "Physique ThEorique",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "r.guerroudji@usthb.dz",
    "competences": [
      "Physique ThEorique",
      "MEcanique Quantique",
      "RelativitE",
      "Physique des Particules",
      "Cosmologie"
    ],
    "bio": "Professeur au dEpartement de Physique ThEorique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 370,
    "nom": "Amel HAMIDOUCHE",
    "departement": "Physique ThEorique",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences B",
    "email": "a.hamidouche@usthb.dz",
    "competences": [
      "Physique ThEorique",
      "MEcanique Quantique",
      "RelativitE",
      "Physique des Particules",
      "Cosmologie"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Physique ThEorique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 371,
    "nom": "Mohamed KHODJA",
    "departement": "Physique ThEorique",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "m.khodja@usthb.dz",
    "competences": [
      "Physique ThEorique",
      "MEcanique Quantique",
      "RelativitE",
      "Physique des Particules",
      "Cosmologie"
    ],
    "bio": "Professeur au dEpartement de Physique ThEorique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 372,
    "nom": "Dalila MESRI",
    "departement": "Physique ThEorique",
    "faculte": "Physique",
    "grade": "MaEtre Assistant A",
    "email": "d.mesri@usthb.dz",
    "competences": [
      "Physique ThEorique",
      "MEcanique Quantique",
      "RelativitE",
      "Physique des Particules",
      "Cosmologie"
    ],
    "bio": "MaEtre assistant A au dEpartement de Physique ThEorique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 373,
    "nom": "Bouchra MOKHTARI",
    "departement": "Physique ThEorique",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences B",
    "email": "b.mokhtari@usthb.dz",
    "competences": [
      "Physique ThEorique",
      "MEcanique Quantique",
      "RelativitE",
      "Physique des Particules",
      "Cosmologie"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Physique ThEorique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 374,
    "nom": "Nadia RAMDANE",
    "departement": "Physique ThEorique",
    "faculte": "Physique",
    "grade": "MaEtre de ConfErences A",
    "email": "n.ramdane@usthb.dz",
    "competences": [
      "Physique ThEorique",
      "MEcanique Quantique",
      "RelativitE",
      "Physique des Particules",
      "Cosmologie"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Physique ThEorique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 375,
    "nom": "Mostefa RAHMOUNE",
    "departement": "Physique ThEorique",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "m.rahmoune@usthb.dz",
    "competences": [
      "Physique ThEorique",
      "MEcanique Quantique",
      "RelativitE",
      "Physique des Particules",
      "Cosmologie"
    ],
    "bio": "Professeur au dEpartement de Physique ThEorique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 376,
    "nom": "Ahmed ZERARKA",
    "departement": "Physique ThEorique",
    "faculte": "Physique",
    "grade": "Professeur",
    "email": "a.zerarka@usthb.dz",
    "competences": [
      "Physique ThEorique",
      "MEcanique Quantique",
      "RelativitE",
      "Physique des Particules",
      "Cosmologie"
    ],
    "bio": "Professeur au dEpartement de Physique ThEorique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 377,
    "nom": "Nacera ACHOUR",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "n.achour@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 378,
    "nom": "Fatima Zohra BENKARA MOSTEFA",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "Professeur",
    "email": "fz.benkaramostefa@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 379,
    "nom": "Amel BOUASLA",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences B",
    "email": "a.bouasla@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 380,
    "nom": "Leila BOUCHEMMA",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "l.bouchemma@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 381,
    "nom": "Samira BOUKHORS",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences B",
    "email": "s.boukhors@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 382,
    "nom": "Wafa CHEKAL",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre Assistant A",
    "email": "w.chekal@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 383,
    "nom": "Safia DERKAOUI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "s.derkaoui@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 384,
    "nom": "Hakima FERHAT",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences B",
    "email": "h.ferhat@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 385,
    "nom": "Malika HADDAD",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "Professeur",
    "email": "m.haddad@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 386,
    "nom": "Nawal KHALDI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre Assistant A",
    "email": "n.khaldi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 387,
    "nom": "Faiza LAMARI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "f.lamari@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 388,
    "nom": "Chahira MEBARKI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences B",
    "email": "c.mebarki@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 389,
    "nom": "Saida MEKLATI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "Professeur",
    "email": "s.meklati@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 390,
    "nom": "Fouzia MERABET",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "f.merabet@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 391,
    "nom": "Nadia MOSTEFAOUI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre Assistant A",
    "email": "n.mostefaoui@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 392,
    "nom": "Djaouida SAIDI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences B",
    "email": "dj.saidi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 393,
    "nom": "Houria TOUMI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "Professeur",
    "email": "h.toumi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 394,
    "nom": "Karima YOUS",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "k.yous@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 395,
    "nom": "Abdelkader BENCHETTARA",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "Professeur",
    "email": "a.benchettara@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 396,
    "nom": "Samir BENSEGUENI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "s.bensegueni@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 397,
    "nom": "Abdelkrim CHERIFI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "a.cherifi@fchimie.usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 398,
    "nom": "Rachida DOUFNOUNE",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "Professeur",
    "email": "r.doufnoune@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 399,
    "nom": "Hamid GRIB",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "Professeur",
    "email": "h.grib@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 400,
    "nom": "Kamel GUERROUDJ",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences B",
    "email": "k.guerroudj@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 401,
    "nom": "Sonia LEKMINE",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre Assistant A",
    "email": "s.lekmine@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 402,
    "nom": "Djamal MEZIANI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "dj.meziani@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 403,
    "nom": "Naima REZGUI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "Professeur",
    "email": "n.rezgui@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 404,
    "nom": "Aicha SEDDIKI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences B",
    "email": "a.seddiki@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 405,
    "nom": "Rachid AMMAR",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "r.ammar@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 406,
    "nom": "Nacera BELKEBIR",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "Professeur",
    "email": "n.belkebir@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 407,
    "nom": "Nadia BENBAKHTI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "n.benbakhti@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 408,
    "nom": "Fatima BOUZIT",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre Assistant A",
    "email": "f.bouzit@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 409,
    "nom": "Boubaker DAHMANI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences B",
    "email": "b.dahmani@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 410,
    "nom": "Sihem DERBAL",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "s.derbal@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 411,
    "nom": "Djaffar HAMADOUCHE",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "Professeur",
    "email": "dj.hamadouche@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 412,
    "nom": "Nacereddine HADDAOUI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "Professeur",
    "email": "n.haddaoui@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 413,
    "nom": "Amel MANSERI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences B",
    "email": "a.manseri@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 414,
    "nom": "Farida MOKHTARI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "f.mokhtari@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 415,
    "nom": "Mouloud OULD KADA",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "Professeur",
    "email": "m.ouldkada@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 416,
    "nom": "Abdelkader TALBI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences B",
    "email": "a.talbi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 417,
    "nom": "Hafida AISSAOUI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences B",
    "email": "h.aissaoui@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 418,
    "nom": "Noura AOUDJIT",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre Assistant A",
    "email": "n.aoudjit@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 419,
    "nom": "Mohamed BENBOUZID",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "Professeur",
    "email": "m.benbouzid@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 420,
    "nom": "Riad BENNACER",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "r.bennacer@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 421,
    "nom": "Karima BOUDJENANE",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "k.boudjenane@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 422,
    "nom": "Samira BOUHEDADJA",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences B",
    "email": "s.bouhedadja@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 423,
    "nom": "Farouk BOUKRIF",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "Professeur",
    "email": "f.boukrif@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 424,
    "nom": "Zahia CHAIBI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "z.chaibi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 425,
    "nom": "Lydia GUERBOUS",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences B",
    "email": "l.guerbous@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 426,
    "nom": "Abdellah LOUNIS",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "Professeur",
    "email": "a.lounis@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 427,
    "nom": "Fatima MELLAH",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences A",
    "email": "f.mellah@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 428,
    "nom": "Rachida OUALI",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "MaEtre de ConfErences B",
    "email": "r.ouali@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 429,
    "nom": "Belkacem ZIBOUCHE",
    "departement": "Chimie",
    "faculte": "Chimie",
    "grade": "Professeur",
    "email": "b.zibouche@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Chimie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 430,
    "nom": "Faiza ABBACI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences A",
    "email": "f.abbaci@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 431,
    "nom": "Yazid AITOUCHE",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "y.aitouche@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 432,
    "nom": "Aicha AMROUCHE",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "Professeur",
    "email": "a.amrouche@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 433,
    "nom": "Omar BOUSSAID",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "Professeur",
    "email": "o.boussaid@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 434,
    "nom": "Abdelkader BENYETTOU",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "Professeur",
    "email": "a.benyettou@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 435,
    "nom": "Fatma BOUALI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences A",
    "email": "f.bouali@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 436,
    "nom": "Wassila BOULAHIA CHETOUANI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "Professeur",
    "email": "w.boulahiachetouani@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 437,
    "nom": "Abdelkarim BOUSSAID",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences A",
    "email": "a.boussaid@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 438,
    "nom": "Mohamed CHIKHI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "Professeur",
    "email": "m.chikhi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 439,
    "nom": "Malika DEBBAH",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "m.debbah@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 440,
    "nom": "Souad EMBAREK",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences A",
    "email": "s.embarek@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 441,
    "nom": "Karima FERGANE",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "k.fergane@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 442,
    "nom": "Nabiha HADJ HENNI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences A",
    "email": "n.hadjhenni@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 443,
    "nom": "Nadir HAMAMI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "Professeur",
    "email": "n.hamami@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 444,
    "nom": "Amel KARKOUCH",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre Assistant A",
    "email": "a.karkouch@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 445,
    "nom": "Hacene KEDJOUR",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "h.kedjour@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 446,
    "nom": "Lynda KESSAL",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "l.kessal@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 447,
    "nom": "Abderrahmane KHIAT",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences A",
    "email": "a.khiat@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 448,
    "nom": "Kamel KHOUALDI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "Professeur",
    "email": "k.khoualdi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 449,
    "nom": "Abdelmalek LECHEHEB",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "a.lecheheb@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 450,
    "nom": "Kahina MAHDI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences A",
    "email": "k.mahdi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 451,
    "nom": "Samir MALKI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "Professeur",
    "email": "s.malki@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 452,
    "nom": "Tahar MEKHAZNIA",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "t.mekhaznia@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 453,
    "nom": "Abdelhamid MELLOUK",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "Professeur",
    "email": "a.mellouk@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 454,
    "nom": "Asmaa MOUDJARI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre Assistant A",
    "email": "a.moudjari@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 455,
    "nom": "Zoubida OUADAH",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences A",
    "email": "z.ouadah@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 456,
    "nom": "Dihia REMMANE",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "d.remmane@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 457,
    "nom": "Hassina SERIDI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "Professeur",
    "email": "h.seridi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 458,
    "nom": "Amina SERIR",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "Professeur",
    "email": "a.serir@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 459,
    "nom": "Aissa SI LARBI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences A",
    "email": "a.silarbi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 460,
    "nom": "Saliha TABET AOUL",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences A",
    "email": "s.tabetaoul@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 461,
    "nom": "Samia TIGANE",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "s.tigane@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 462,
    "nom": "Mohamed YALAOUI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "m.yalaoui@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 463,
    "nom": "Amar ABBOUSH",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "a.abboush@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 464,
    "nom": "Hacene BELBACHIR",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "Professeur",
    "email": "h.belbachir@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 465,
    "nom": "Nassim BENAMRANE",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "Professeur",
    "email": "n.benamrane@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 466,
    "nom": "Zahira BENSEBAA",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "z.bensebaa@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 467,
    "nom": "Mohamed BOUDJELLAL",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences A",
    "email": "m.boudjellal@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 468,
    "nom": "Farid BOUKHOBZA",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences A",
    "email": "f.boukhobza@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 469,
    "nom": "Fella BOUMEDIENNE",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "f.boumedienne@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 470,
    "nom": "Lahcene BOUSELMI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "l.bouselmi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 471,
    "nom": "Amina CHIBANI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "Professeur",
    "email": "a.chibani@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 472,
    "nom": "Nawel CHIKOUCHE",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences A",
    "email": "n.chikouche@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 473,
    "nom": "Karima DERDOUR",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre Assistant A",
    "email": "k.derdour@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 474,
    "nom": "Djamal FENAS",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "dj.fenas@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 475,
    "nom": "Aissa FLITTI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences A",
    "email": "a.flitti@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 476,
    "nom": "Riad HADJ-SAID",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "r.hadjsaid@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 477,
    "nom": "Djamel HIDOUCI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "Professeur",
    "email": "dj.hidouci@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 478,
    "nom": "Mohamed KHIREDDINE",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences A",
    "email": "m.khireddine@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 479,
    "nom": "Nadia KIRAN",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "n.kiran@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 480,
    "nom": "Azeddine MAZARI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "Professeur",
    "email": "a.mazari@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 481,
    "nom": "Saliha MEKIBES",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "s.mekibes@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 482,
    "nom": "Faiza TITOUNA",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences A",
    "email": "f.titouna@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 483,
    "nom": "Fatiha ZAIDI",
    "departement": "Informatique",
    "faculte": "Informatique",
    "grade": "MaEtre de ConfErences B",
    "email": "fatiha.zaidi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Informatique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 484,
    "nom": "Besma ABDELGUERFI BERREKBIA",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences A",
    "email": "b.abdelguerfi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 485,
    "nom": "Mohamed ACHOUR",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "Professeur",
    "email": "m.achour@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 486,
    "nom": "Leila AIT MOULOUD",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "l.aitmouloud@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 487,
    "nom": "Amira BABALI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "a.babali@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 488,
    "nom": "Abdelkrim BENAMAR",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences A",
    "email": "a.benamar@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 489,
    "nom": "Naima BOUCHIKHI TANI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "Professeur",
    "email": "n.bouchikhitani@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 490,
    "nom": "Amira DALI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "a.dali@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 491,
    "nom": "Houria DJABRI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "Professeur",
    "email": "h.djabri@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 492,
    "nom": "Sabrina DOUMANDJI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "Professeur",
    "email": "s.doumandji@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 493,
    "nom": "Rachid GRIM",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences A",
    "email": "r.grim@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 494,
    "nom": "Mabrouk HAMROUCHE",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "Professeur",
    "email": "m.hamrouche@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 495,
    "nom": "Hayat HADJOUDJA",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "h.hadjoudja@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 496,
    "nom": "Hafida KHENCHOUCHE",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences A",
    "email": "h.khenchouche@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 497,
    "nom": "Rachid MEDDOUR",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "Professeur",
    "email": "r.meddour@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 498,
    "nom": "Farida MEFTI KORTBI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences A",
    "email": "f.meftikortbi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 499,
    "nom": "Selma NAIT MAZI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "s.naitmazi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 500,
    "nom": "Wahiba OUAFI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre Assistant A",
    "email": "w.ouafi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 501,
    "nom": "Meriem SEMMAR",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences A",
    "email": "m.semmar@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 502,
    "nom": "Nora SOUAT",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre Assistant A",
    "email": "n.souat@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 503,
    "nom": "Karima TERKI HASSAINE",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "k.terkihassaine@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 504,
    "nom": "Imene ZERROUKI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre Assistant A",
    "email": "i.zerrouki@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 505,
    "nom": "Meriem AIMEUR",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "m.aimeur@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 506,
    "nom": "Karima AIT ABDELOUAHAB",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences A",
    "email": "k.aitabdelouahab@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 507,
    "nom": "Naima BENHASSINE",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "Professeur",
    "email": "n.benhassine@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 508,
    "nom": "Hafida BENSAADI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "Professeur",
    "email": "h.bensaadi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 509,
    "nom": "Nabila BENMANSOUR",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences A",
    "email": "n.benmansour@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 510,
    "nom": "Fatima BERKANE",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "f.berkane@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 511,
    "nom": "Rachid BOUCHEKER",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "r.boucheker@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 512,
    "nom": "Amina CHALLAL",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences A",
    "email": "a.challal@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 513,
    "nom": "Fouzia DERARDJA",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "f.derardja@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 514,
    "nom": "Yasmina DJOUDI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre Assistant A",
    "email": "y.djoudi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 515,
    "nom": "Aicha FERHAT",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "Professeur",
    "email": "a.ferhat@fbiol.usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 516,
    "nom": "Farida KEDAD",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences A",
    "email": "f.kedad@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 517,
    "nom": "Farida LAHOUEL",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "Professeur",
    "email": "f.lahouel@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 518,
    "nom": "Radia LAIB",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "r.laib@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 519,
    "nom": "Samia LOUHIBI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences A",
    "email": "s.louhibi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 520,
    "nom": "Assia MERZOUK",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "Professeur",
    "email": "a.merzouk@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 521,
    "nom": "Nawel OUADAH",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "n.ouadah@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 522,
    "nom": "Siham RAHMANI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences A",
    "email": "s.rahmani@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 523,
    "nom": "Smain SAHRAOUI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "Professeur",
    "email": "s.sahraoui@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 524,
    "nom": "Mounia SAIDJI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "m.saidji@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 525,
    "nom": "Samira AISSI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "s.aissi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 526,
    "nom": "Malika AKACHA",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences A",
    "email": "m.akacha@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 527,
    "nom": "Safia ARKOUB",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre Assistant A",
    "email": "s.arkoub@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 528,
    "nom": "Houria BENSEKHRIA",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences A",
    "email": "h.bensekhria@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 529,
    "nom": "Hacina BENTOUATI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "Professeur",
    "email": "h.bentouati@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 530,
    "nom": "Fouzia BOUDJENAH",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "f.boudjenah@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 531,
    "nom": "Abdelmalek BOULAHBEL",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences A",
    "email": "a.boulahbel@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 532,
    "nom": "Zohra DIAF",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre Assistant A",
    "email": "z.diaf@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 533,
    "nom": "Soumia HAMDI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "s.hamdi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 534,
    "nom": "Chafia KACED",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "c.kaced@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 535,
    "nom": "Nadira KALLEL",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre Assistant A",
    "email": "n.kallel@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 536,
    "nom": "Samira LARINOUNA",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "s.larinouna@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 537,
    "nom": "Farouk MENOUAR",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences A",
    "email": "f.menouar@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 538,
    "nom": "Tarek MEZIANE",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "t.meziane@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 539,
    "nom": "Amel OUALI",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre de ConfErences B",
    "email": "a.ouali@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 540,
    "nom": "Nawel REGUIEG",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "MaEtre Assistant A",
    "email": "n.reguieg@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 541,
    "nom": "Houria SMAIL SAADOUN",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "Professeur",
    "email": "h.smailsaadoun@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 542,
    "nom": "Farida TOUAIBIA",
    "departement": "Biologie",
    "faculte": "Sciences Biologiques",
    "grade": "Professeur",
    "email": "f.touaibia@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de Biologie de l'USTHB.",
    "projets": 0
  },
  {
    "id": 543,
    "nom": "Abderrahmane ADOUM",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences A",
    "email": "a.adoum@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 544,
    "nom": "Mohamed Salah AGGOUN",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "ms.aggoun@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 545,
    "nom": "Mustapha AIT IDER",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences B",
    "email": "m.aitider@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 546,
    "nom": "Noureddine AMROUNE",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "n.amroune@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 547,
    "nom": "Fouad BELARBI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "f.belarbi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 548,
    "nom": "Sabeur BELE",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences A",
    "email": "s.bele@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 549,
    "nom": "Ahmed BENIDIR",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences B",
    "email": "a.benidir@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 550,
    "nom": "Lakhdar BENYAHIA",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "l.benyahia@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 551,
    "nom": "Mohamed BOUHICHA",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "m.bouhicha@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 552,
    "nom": "Karim BOUZID",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences A",
    "email": "k.bouzid@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 553,
    "nom": "Tahar BOUZIANI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "t.bouziani@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 554,
    "nom": "Farid DEBIEB",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "f.debieb@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 555,
    "nom": "Toufik GALAI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences B",
    "email": "t.galai@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 556,
    "nom": "Rachid HANINI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "r.hanini@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 557,
    "nom": "Mohamed HAOUAM",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences B",
    "email": "m.haouam@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 558,
    "nom": "Hassen HENTIT",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences A",
    "email": "h.hentit@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 559,
    "nom": "Sofiane KENAI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "s.kenai@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 560,
    "nom": "Nadjib LAOUAR",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences A",
    "email": "n.laouar@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 561,
    "nom": "Amar LEFILEF",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences B",
    "email": "a.lefilef@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 562,
    "nom": "Nabil LOUNIS",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "n.lounis@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 563,
    "nom": "Nasser MANSOUR",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences B",
    "email": "n.mansour@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 564,
    "nom": "Mohammed MOULI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "m.mouli@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 565,
    "nom": "Djamel OUSSEDIK",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences A",
    "email": "dj.oussedik@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 566,
    "nom": "Amar SLIMANI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "a.slimani@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 567,
    "nom": "Said TAZROUT",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences A",
    "email": "s.tazrout@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 568,
    "nom": "Abdelmadjid ZAIDI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "a.zaidi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 569,
    "nom": "Mebrouk BELGACEM",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences A",
    "email": "m.belgacem@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 570,
    "nom": "Abdelkader BENAMAR",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "a.benamar@fgc.usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 571,
    "nom": "Djamel BERBER",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences B",
    "email": "dj.berber@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 572,
    "nom": "Oulaid BOUZID",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "o.bouzid@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 573,
    "nom": "Messaoud DERGAL",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences A",
    "email": "m.dergal@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 574,
    "nom": "Arezki DJEMILI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "a.djemili@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 575,
    "nom": "Amel GUETTACHE",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences B",
    "email": "a.guettache@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 576,
    "nom": "Cherif HARRAT",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences A",
    "email": "c.harrat@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 577,
    "nom": "Mohand Said KACIMI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "ms.kacimi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 578,
    "nom": "Khaled KHERICI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences B",
    "email": "k.kherici@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 579,
    "nom": "Salah LAROUCI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "s.larouci@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 580,
    "nom": "Abdelkrim MEKKI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences A",
    "email": "a.mekki@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 581,
    "nom": "Rezk OURICI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences B",
    "email": "r.ourici@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 582,
    "nom": "Fella RABEHI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences B",
    "email": "f.rabehi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 583,
    "nom": "Nadir SALHI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences A",
    "email": "n.salhi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 584,
    "nom": "Noureddine SMAIL",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "Professeur",
    "email": "n.smail@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 585,
    "nom": "Azzedine TAGELDIN",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre de ConfErences B",
    "email": "a.tageldin@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 586,
    "nom": "Zineb ZIANI",
    "departement": "GEnie Civil",
    "faculte": "GEnie Civil",
    "grade": "MaEtre Assistant A",
    "email": "z.ziani@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de GEnie Civil de l'USTHB.",
    "projets": 0
  },
  {
    "id": 587,
    "nom": "Hakim ACHOUR",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "h.achour@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 588,
    "nom": "Abdenour AISSAOUI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "a.aissaoui@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 589,
    "nom": "Amina AISSOU",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "a.aissou@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 590,
    "nom": "Ferhat BETTAYEB",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "f.bettayeb@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 591,
    "nom": "Tarek BOULMEZAOUD",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "t.boulmezaoud@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 592,
    "nom": "Lamine BOUNOUA",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "l.bounoua@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 593,
    "nom": "Hakim DEGHICHE",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "h.deghiche@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 594,
    "nom": "Nadia DJEBBOURI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "n.djebbouri@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 595,
    "nom": "Habiba GHARBI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "h.gharbi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 596,
    "nom": "Mourad GOUGAM",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "m.gougam@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 597,
    "nom": "Cherif GUERRACHE",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "c.guerrache@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 598,
    "nom": "Mohamed KHALDI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "m.khaldi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 599,
    "nom": "Rabah KHEMLICHE",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "r.khemliche@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 600,
    "nom": "Said LABIOD",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "s.labiod@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 601,
    "nom": "Riad LAREDJ",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "r.laredj@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 602,
    "nom": "Fatiha LEKMINE",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "f.lekmine@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 603,
    "nom": "Abdelkrim MEKHILEF",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "a.mekhilef@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 604,
    "nom": "Tahar MEKHILEF",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "t.mekhilef@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 605,
    "nom": "Rachid MELLAH",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "r.mellah@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 606,
    "nom": "Ahmed OUAMRANE",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "a.ouamrane@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 607,
    "nom": "Meriem OUCHEN",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "m.ouchen@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 608,
    "nom": "Noureddine SBETA",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "n.sbeta@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 609,
    "nom": "Badr Eddine SEGHIER",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "be.seghier@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 610,
    "nom": "Rafik TALEB",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "r.taleb@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 611,
    "nom": "Amina ZEROUALI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "a.zerouali@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 612,
    "nom": "Abdelkader AIT HELLAL",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "a.aithellal@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 613,
    "nom": "Atika BOUDISSA",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "a.boudissa@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 614,
    "nom": "Said CHERGUI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "s.chergui@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 615,
    "nom": "Amar DEBOUCHA",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "a.deboucha@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 616,
    "nom": "Badreddine GASMI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "b.gasmi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 617,
    "nom": "Hachemi HAMDI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "h.hamdi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 618,
    "nom": "Faouzi HAMOUDI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "f.hamoudi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 619,
    "nom": "Hadj HOCINI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "h.hocini@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 620,
    "nom": "Farouk LAOUFI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "f.laoufi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 621,
    "nom": "Abdelkrim MOUSSAOUI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "a.moussaoui@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 622,
    "nom": "Zoubida OULD LACHEMI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "z.ouldlachemi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 623,
    "nom": "Said YAKOUBI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "s.yakoubi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 624,
    "nom": "Kamila ZERHOUNI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "k.zerhouni@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 625,
    "nom": "Ammar ALIOUAT",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "a.aliouat@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 626,
    "nom": "Farouk BENMOUSSA",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "f.benmoussa@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 627,
    "nom": "Youcef BENMOUSSA",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "y.benmoussa@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 628,
    "nom": "Maamar DEBBACHE",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "m.debbache@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 629,
    "nom": "Ratiba DJEBBOURI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "r.djebbouri@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 630,
    "nom": "Amar HADJ-HADJ",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "a.hadjhadj@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 631,
    "nom": "Naceur HENNI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "n.henni@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 632,
    "nom": "Fatiha IBRIR",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "f.ibrir@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 633,
    "nom": "Djamal LAZREG",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "dj.lazreg@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 634,
    "nom": "Karima MEZRAG",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "k.mezrag@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 635,
    "nom": "Samir SACI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "s.saci@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 636,
    "nom": "Kamel ZIDANI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "k.zidani@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 637,
    "nom": "Aziz BERKANI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "a.berkani@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 638,
    "nom": "Toufik BOUDISSA",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "t.boudissa@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 639,
    "nom": "Lyes CHITER",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "l.chiter@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 640,
    "nom": "Djamel DHAHRI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "dj.dhahri@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 641,
    "nom": "Nadjib DRICI DJEBBAR",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "n.dricidjebbar@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 642,
    "nom": "Chafia HAMDI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "c.hamdi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 643,
    "nom": "Khatir KHETTAB",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "k.khettab@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 644,
    "nom": "Houria KHELOUFI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "h.kheloufi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 645,
    "nom": "Fouad LAZHAR",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "f.lazhar@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 646,
    "nom": "Abdelhalim MEDDAHI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "a.meddahi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 647,
    "nom": "Farida MEZIANE",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "f.meziane@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 648,
    "nom": "Abdelouahab MEZIANE",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "a.meziane@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 649,
    "nom": "Tayeb MOHAMMEDI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "t.mohammedi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 650,
    "nom": "Khadidja MOURAD CHIKH",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences B",
    "email": "k.mouradchikh@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 651,
    "nom": "Nawel SEDDIK",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "MaEtre de ConfErences A",
    "email": "n.seddik@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 652,
    "nom": "Hamid TAIBI",
    "departement": "GEnie Electrique",
    "faculte": "GEnie Electrique",
    "grade": "Professeur",
    "email": "h.taibi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie Electrique de l'USTHB.",
    "projets": 0
  },
  {
    "id": 653,
    "nom": "Mourad ABDELOUAHED",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "m.abdelouahed@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 654,
    "nom": "Rachid ABDELDJEBAR",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences A",
    "email": "r.abdeldjebar@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 655,
    "nom": "Mustapha BOUGHAZI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "m.boughazi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 656,
    "nom": "Nabil BOUKTIT",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "n.bouktit@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 657,
    "nom": "Djamel CHAOUCH",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences A",
    "email": "dj.chaouch@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 658,
    "nom": "Walid CHERIF",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "w.cherif@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 659,
    "nom": "Amar DJEBIRET",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "a.djebiret@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 660,
    "nom": "Lakhdar DJEMAI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences A",
    "email": "l.djemai@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 661,
    "nom": "Farid ERKEK",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "f.erkek@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 662,
    "nom": "Abdelhamid GHENAIET",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "a.ghenaiet@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 663,
    "nom": "Rachid GUERRAICHE",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "r.guerraiche@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 664,
    "nom": "Abdelkader KELLOU",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "a.kellou@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 665,
    "nom": "Mouad LAMRI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "m.lamri@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 666,
    "nom": "Azzedine LOUSDAD",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "a.lousdad@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 667,
    "nom": "Mohieddine MAKHLOUF",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences A",
    "email": "m.makhlouf@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 668,
    "nom": "Driss MEHDI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "d.mehdi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 669,
    "nom": "Saad MEKHILEF",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "s.mekhilef@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 670,
    "nom": "Rafik SOUAMI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences A",
    "email": "r.souami@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 671,
    "nom": "Abdelhak TAIBI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "a.taibi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 672,
    "nom": "Imane TIFROUTE",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre Assistant A",
    "email": "i.tifroute@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 673,
    "nom": "Kamal ABBOUDI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "k.abboudi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 674,
    "nom": "Farouk ABED",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "f.abed@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 675,
    "nom": "Mohamed AMARA",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "m.amara@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 676,
    "nom": "Fatiha BENABDALLAH",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences A",
    "email": "f.benabdallah@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 677,
    "nom": "Salah Eddine BENISSAD",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "se.benissad@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 678,
    "nom": "Lyes BORDJI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences A",
    "email": "l.bordji@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 679,
    "nom": "Farid CHABANE",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "f.chabane@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 680,
    "nom": "Djamel DJALAB",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "dj.djalab@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 681,
    "nom": "Fatiha LEBIED",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "f.lebied@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 682,
    "nom": "Tarik MESLEM",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "t.meslem@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 683,
    "nom": "Nabil MOUMMI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "n.moummi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 684,
    "nom": "Farouk REDJEM",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "f.redjem@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 685,
    "nom": "Abdelkrim SENGOUGA",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "a.sengouga@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 686,
    "nom": "Abdelaziz TOUATI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "a.touati@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 687,
    "nom": "Djelloul YOUNSI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "dj.younsi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 688,
    "nom": "Halima AISSOU",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "h.aissou@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 689,
    "nom": "Abdelkader AIT FERHAT",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences A",
    "email": "a.aitferhat@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 690,
    "nom": "Nacer BACHA",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "n.bacha@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 691,
    "nom": "Imane BENALI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "i.benali@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 692,
    "nom": "Mourad BENZERARA",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences A",
    "email": "m.benzerara@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 693,
    "nom": "Hafid BILANI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "h.bilani@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 694,
    "nom": "Hamid DJEBAILI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "h.djebaili@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 695,
    "nom": "Azzedine ELMOSSOUESS",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "a.elmossouess@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 696,
    "nom": "Abdelkrim HADDAD",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences A",
    "email": "a.haddad@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 697,
    "nom": "Faouzi HIDOUSSI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "f.hidoussi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 698,
    "nom": "Lakhdar IHADDADENE",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "l.ihaddadene@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 699,
    "nom": "Fateh LAREDJ",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences A",
    "email": "f.laredj@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 700,
    "nom": "Nour Eddine MASSINISSA",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "ne.massinissa@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 701,
    "nom": "Fatiha MEGHNI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "f.meghni@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 702,
    "nom": "Oumelkheir SAIDAT",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "o.saidat@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 703,
    "nom": "Nadia ZERROUKI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre Assistant A",
    "email": "nadia.zerrouki@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 704,
    "nom": "Hamid AIT AMAR",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "h.aitamar@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 705,
    "nom": "Mohamed Raouf BENALI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "mr.benali@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 706,
    "nom": "Sihem BENLAKHDAR",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre Assistant A",
    "email": "s.benlakhdar@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 707,
    "nom": "Chafia BENYAMINA",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "c.benyamina@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 708,
    "nom": "Farid DAHAK",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "f.dahak@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 709,
    "nom": "Naima DJEGHRI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "n.djeghri@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 710,
    "nom": "Fatima Zohra FERRAD",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences A",
    "email": "fz.ferrad@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 711,
    "nom": "Fatima LARKI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "f.larki@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 712,
    "nom": "Amar MANSOURI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences A",
    "email": "a.mansouri@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 713,
    "nom": "Ryma MENIA",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre Assistant A",
    "email": "r.menia@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 714,
    "nom": "Ahcen MOKRETAR",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "a.mokretar@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 715,
    "nom": "Nabila NACER",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "n.nacer@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 716,
    "nom": "Fouzia OTMANI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences A",
    "email": "f.otmani@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 717,
    "nom": "Lynda SAIDANE",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "l.saidane@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 718,
    "nom": "Rachid SALHI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "r.salhi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 719,
    "nom": "Karima SEFIANE",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "k.sefiane@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 720,
    "nom": "Smail SEMRA",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "Professeur",
    "email": "s.semra@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "Professeur au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 721,
    "nom": "Asma SMAHI",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "a.smahi@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 722,
    "nom": "Ratiba TIGHIOUART",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre Assistant A",
    "email": "r.tighiouart@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre assistant A au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  },
  {
    "id": 723,
    "nom": "Rachida ZOULIKHA",
    "departement": "GEnie MEcanique et ProcEdEs",
    "faculte": "GEnie MEcanique et ProcEdEs",
    "grade": "MaEtre de ConfErences B",
    "email": "r.zoulikha@usthb.dz",
    "competences": [
      "Enseignement",
      "Recherche",
      "Formation"
    ],
    "bio": "MaEtre de confErences B au dEpartement de GEnie MEcanique et ProcEdEs de l'USTHB.",
    "projets": 0
  }
];

const mathTeachers = [
  {
    "id": 724,
    "nom": "ABBACI Brahim",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "brahim.abbaci@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences A au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 725,
    "nom": "ABCHICHE Mourad",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "mouradabchiche01@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 726,
    "nom": "ADDA Farouk",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "farouk.adda@usthb.edu.dz",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 727,
    "nom": "AIDER Aldjia",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "aider_aldjia@hotmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant A au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 728,
    "nom": "AIT AMRANE Yacine",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "yacinait@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Professeur au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 729,
    "nom": "ATMANI Sofiane Abdelhamid",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "atmani.sofiane@hotmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 730,
    "nom": "BATOUL Aicha",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "aicha.batoul@usthb.edu.dz",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Professeur au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 731,
    "nom": "BEKHOUCHE Saida",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "sbekhouche17@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant A au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 732,
    "nom": "BELLAGH Abdelaziz",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "bellaghabdelaziz2016@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences A au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 733,
    "nom": "BENBELKACEM Nasreddine",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "nasreddine.benbelkacem@usthb.edu.dz",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 734,
    "nom": "BENNENNI Nabil",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "nabil.bennenni@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences A au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 735,
    "nom": "BENOUARET Chahrazed",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "chahrabenoua@hotmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 736,
    "nom": "BENSEBA Boualem",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "boualem.benseba@usthb.edu.dz",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Professeur au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 737,
    "nom": "BENZAOUI Ilhem",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "ibenzaoui@mail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant A au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 738,
    "nom": "BOUCHENNA Rachid",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "rachidbouchenna@yahoo.fr",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences A au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 739,
    "nom": "BOUYACOUB Chahrazade",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "cbouyacoub@yahoo.fr",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 740,
    "nom": "CHELLAL Redha",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "chellal.redha@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 741,
    "nom": "DJAIB Karima",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "kdjaib65@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant A au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 742,
    "nom": "DJOUMAKH Akila",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "adjoumakh@yahoo.fr",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 743,
    "nom": "FERNANE Zahia fatma",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "fernanezahia@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant A au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 744,
    "nom": "GARICI Tarek",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "tarek.garici@usthb.edu.dz",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences A au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 745,
    "nom": "HADDADA Saida",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "benatiasaida@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant A au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 746,
    "nom": "HERNANE Mohand ouamar",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "vdpgr.maths@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Professeur au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 747,
    "nom": "MAHLOUL Nora",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "noramahloul@yahoo.fr",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 748,
    "nom": "MAMMA Nadia",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "nadia.mamma@yahoo.fr",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant A au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 749,
    "nom": "MAOUCHE Youcef",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "youcef.maouche@usthb.edu.dz",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences A au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 750,
    "nom": "MAOUCHE Amel",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "ryyyma@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant A au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 751,
    "nom": "MECHACHA Mohamed",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "mohamed.mechacha@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 752,
    "nom": "MOUHOUB Rachida",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "mouhoub636@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant A au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 753,
    "nom": "NIBOUCHA Razika",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "niboucha_razika@yahoo.fr",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 754,
    "nom": "REZAOUI Med-Salem",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "s_rezaoui@yahoo.fr",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Professeur au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 755,
    "nom": "SELMANE Schehrazad",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "scselmane@yahoo.fr",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Professeur au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 756,
    "nom": "SIAHMED Fadhila",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "siahmedfadila6@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 757,
    "nom": "ZERROUKHAT Leila Schehrazade",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "szerroukhat@yahoo.fr",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître de Conférences B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 758,
    "nom": "ZOUBIR Nouara",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "znznouara42@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant A au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 759,
    "nom": "BENOUMHANI Safia Manar Elislam",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "benoumhani.s@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 760,
    "nom": "BENSELLA Hayat",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "bensella.hayet@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 761,
    "nom": "BENATMANE Sara",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "benatmanesara34@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 762,
    "nom": "ELBETCH Bilal",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "elbetchbilal@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 763,
    "nom": "CHERGUI Rachid",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "rchergui.usthb@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 764,
    "nom": "OTMANI Yassine",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "otmani.yassine@yahoo.fr",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 765,
    "nom": "OULD MOHAMED Rezki",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "ouldmohamed15@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 766,
    "nom": "OULEBSIR Assia",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "oulebsir.assia@hotmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 767,
    "nom": "TALBI Sarra",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "talbissarra@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 768,
    "nom": "SAADI Djazia",
    "departement": "Algèbre et Théorie des Nombres",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "saadidjazia52@gmail.com",
    "competences": [
      "Algèbre",
      "Théorie des Groupes",
      "Théorie des Nombres",
      "Algèbre Commutative",
      "Combinatoire"
    ],
    "bio": "Maître Assistant B au département de Algèbre et Théorie des Nombres de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 769,
    "nom": "ABDELAZIZ Soraya",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "sorayaabd2@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 770,
    "nom": "ABID Mahdi",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "m_abid_99@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 771,
    "nom": "ADJIMI Naas",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "naasadjimi@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 772,
    "nom": "AGGOUNE Fatah",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "agg-fatah@hotmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 773,
    "nom": "AILI Mohammed",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "mohammed.aili@usthb.edu.dz",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 774,
    "nom": "AINOUZ Abdelhamid",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "ainouz@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 775,
    "nom": "AISSA Naima",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "aissa.naima@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Professeur au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 776,
    "nom": "AIT YAHIA Mohamed mourad lhannafi",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "aityahiamourad@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 777,
    "nom": "ALIZIANE Tarik",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "taliziane@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Professeur au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 778,
    "nom": "AMIR Malika",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "a_malika07@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 779,
    "nom": "ASSEM Ali",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "albimaf@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 780,
    "nom": "ATTALLAH Aldjia",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "attallahwarda@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 781,
    "nom": "BALEHOUANE Abdelkhalek",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "abdelkhalek.balehouane@usthb.edu.dz",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 782,
    "nom": "BAYMOUT Louiza",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "louiza.baymout@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 783,
    "nom": "BEDROUNI Samir",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "sbedrouni@usthb.dz",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 784,
    "nom": "BELGHAZI Abdelhakim tarik",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "hbelghazi@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 785,
    "nom": "BELRAOUTI Mehdi",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "mehdi.belraouti@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 786,
    "nom": "BENABBAS Imen",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "benabbas.im@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 787,
    "nom": "BENABIDALLAH Abdelkader",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "a_benabidallah@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 788,
    "nom": "BENRAOUDA Ahlem",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "benraouda.ahlem@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 789,
    "nom": "BENZEKRI Tounsia",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "toubenzekri@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Professeur au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 790,
    "nom": "BEYOUD Samira",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "formathematic@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 791,
    "nom": "BIOUT Sara",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "srbiout@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 792,
    "nom": "BOUDJERADA Rachida",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "ra.boudjerada@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 793,
    "nom": "BOUGHOUFALA Amira",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "boughoufalaamira000@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 794,
    "nom": "BOUKAROU Aissa",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "boukarouaissa@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 795,
    "nom": "BOULAIKI Habiba",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "habiba_boulaiki@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 796,
    "nom": "BOUNADJA Hizia",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "hiziabounadja2@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 797,
    "nom": "BOURAOUI Radia",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "bouraouiradia2@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 798,
    "nom": "BOUTARENE Khaled el ghaouti",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "boutarenekhaled@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 799,
    "nom": "CHAOUI Aicha",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "chaoui_aicha2000@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 800,
    "nom": "CHAREF KHODJA Aicha",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "acharefkhodja@yahoo.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 801,
    "nom": "CHENTOUT Souad",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "chentout@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 802,
    "nom": "CHERIET Djamel Eddine",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "dcheriet@usthb.dz",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 803,
    "nom": "CHERIKH Ouahiba",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "ouahiba_cherikh@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 804,
    "nom": "DALI Dahira",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "dddahira@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 805,
    "nom": "DEFFAF Mohamed",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "m.deffaf@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 806,
    "nom": "DJEDID Zahia",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "zahiadjedid03@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 807,
    "nom": "FOUKROUN Nadjiba",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "nfoukroun@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 808,
    "nom": "GASMI Nardjes",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "nardjesgasmi11951@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 809,
    "nom": "HAFSI Takoua",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "h.takamer5@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 810,
    "nom": "HANNOUN Noureddine",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "nhannoun@usthb.dz",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 811,
    "nom": "HEZZAM Anis",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "anis.hezzam@usthb.edu.dz",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 812,
    "nom": "KASRI Hichem",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "h.kasri@hotmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 813,
    "nom": "KESRI M'hamed",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "mkes33dz@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Professeur au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 814,
    "nom": "KESSI Arezki",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "arkessi@yahoo.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Professeur au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 815,
    "nom": "KHOUTIR Sofiane",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "khoutir.math@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 816,
    "nom": "LAADJ Toufik",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "laadjt@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Professeur au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 817,
    "nom": "LACHOURI Adel",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "lachouri.adel@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 818,
    "nom": "LAKHAL Samia",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "slakhal65@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 819,
    "nom": "M'HAMED-MESSAOUD Khaled",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "KMhamedMessaoud@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 820,
    "nom": "MAHMOUDI Abdelouahab",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "aomahmoudi@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 821,
    "nom": "MAHOUI Sihem",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "sihem.mahoui@usthb.edu.dz",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 822,
    "nom": "MEDJDEN Mohammed",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "mmedjden@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Professeur au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 823,
    "nom": "MERZOUGUI Sana",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "souhane1982@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 824,
    "nom": "MEZOUED Chahrazed",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "ch_mezoued@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 825,
    "nom": "MOUZAOUI Soulef",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "smouzaoui241@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 826,
    "nom": "NEMMAR Zaina",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "z.nemmar1@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 827,
    "nom": "OUKIL Walid",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "woukil@usthb.dz",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 828,
    "nom": "OUSSALAH Malika",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "oussalah_m@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 829,
    "nom": "OUZZANE Hadjer",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "hadjer.ouzzane7@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 830,
    "nom": "RAFFED Said yazid",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "ysraffed@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 831,
    "nom": "REBAH Dirar",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "dirarbath@yahoo.co.uk",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Professeur au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 832,
    "nom": "RIHANI Samira",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "maths_samdz@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 833,
    "nom": "SAADALLAH Fatiha",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "saadallah.fatiha@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 834,
    "nom": "SABABOU Fawzia",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "fffawzia@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 835,
    "nom": "SEGHOUR Lamia",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "seghour.lamia@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 836,
    "nom": "SOUILAH Messaoud",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "msouilah@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 837,
    "nom": "TANI Fatima zahra",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "tani.fatimazahra@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 838,
    "nom": "TEBBI Abdellah",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Assistant",
    "email": "abdellah_eta@hotmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Assistant au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 839,
    "nom": "TERFASSE Leila",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "l.sebaa2016@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 840,
    "nom": "TOUZALINE Arezki",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "touzalinearezki214@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Professeur au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 841,
    "nom": "YAHI Moussa",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "moussa-yahi@hotmail.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître de Conférences B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 842,
    "nom": "ZAIDI Nawel",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "zaidinawel@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 843,
    "nom": "ALLAOUI Nour elhouda",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "nourallaoui95@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 844,
    "nom": "ALLAM Asma",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "a.allam@centre-univ-mila.dz",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 845,
    "nom": "ALLITI Bachir",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "bachir2357@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 846,
    "nom": "CHEBAB Mesbah",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "mesbahchebab@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 847,
    "nom": "GALLEZE Sami",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "glz.sami@outlook.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 848,
    "nom": "HASSAINE Slimane",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "hassaineslimane63@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 849,
    "nom": "KECHICHE Dounya",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "kechichdounia19@gmail.com",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant B au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 850,
    "nom": "ZIAD Youcef",
    "departement": "Analyse",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "z.youcef89@yahoo.fr",
    "competences": [
      "Analyse Mathématique",
      "Equations Différentielles",
      "Analyse Fonctionnelle",
      "Topologie",
      "Analyse Numérique"
    ],
    "bio": "Maître Assistant A au département de Analyse de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 851,
    "nom": "ADJOUDJ Latifa",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "latifa.adjoudj@yahoo.fr",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 852,
    "nom": "ALLOUN Samira",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "samira.alloun@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant A au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 853,
    "nom": "BENTARZI Wissem",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "bentarziouissam@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 854,
    "nom": "BEY Siham",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "siham.bey@usthb.edu.dz",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 855,
    "nom": "BOUCHAFAA Asmaa",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "abouchafaa@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 856,
    "nom": "BOUDALI Khalida",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "b_kalida@yahoo.fr",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 857,
    "nom": "BOUKERTOUTA Hanane",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "boukertouta_hanane@yahoo.fr",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant A au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 858,
    "nom": "BOUNI Nora",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "bouninora@yahoo.fr",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant A au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 859,
    "nom": "BOUSSALEM Asma",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "asma.boussalem01@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant A au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 860,
    "nom": "CHOUH Meriem",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "merich_88@hotmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 861,
    "nom": "EL MAHDAOUI Assia",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "assia.elmahdaoui@usthb.edu.dz",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 862,
    "nom": "GHETTAB Sarah",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "sara.a3mal@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 863,
    "nom": "GUESSOUM Zohra",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "zohra.guessoum@usthb.edu.dz",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Professeur au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 864,
    "nom": "IMEÇAOUDENE Kahina",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "kahina.imessaoudene@yahoo.fr",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 865,
    "nom": "KADEM Souad",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "skadem76@yahoo.fr",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant A au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 866,
    "nom": "KERAR Lynda",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "lkerar@yahoo.fr",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 867,
    "nom": "KERNANE Tewfik",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "tkernane@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Professeur au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 868,
    "nom": "KHEFFACHE Djedjiga",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "dj_kheffache11@yahoo.fr",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 869,
    "nom": "LABOUDI Fawzia",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "laboudi_fawzia@yahoo.fr",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant A au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 870,
    "nom": "MENNI Assia",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "assia.menni@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 871,
    "nom": "MERABET Souhila",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "souhila_merabet@yahoo.fr",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant A au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 872,
    "nom": "MESSACI Yasmina",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "ymessaci16@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant A au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 873,
    "nom": "MEZIANI Mohamed Aymen",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "aymenmeziani@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 874,
    "nom": "NEGGAZI Dalila",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "dalilaneggazi@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant A au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 875,
    "nom": "NISSAS Wassila",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "wassila.nissas@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 876,
    "nom": "OUICHER Fahima",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "ouicherfahima@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 877,
    "nom": "RABEHI Nadia",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "rabehinadia@yahoo.fr",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 878,
    "nom": "RAHIM Samira",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "samirarahim@yahoo.fr",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant A au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 879,
    "nom": "TALEB Samira",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "talebsamira04@yahoo.fr",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences A au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 880,
    "nom": "TATACHAK Abdelkader",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "atatachak@usthb.dz",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Professeur au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 881,
    "nom": "TERFAS Imane",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "terfasimane@hotmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 882,
    "nom": "YAZI Mohand amokrane",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "mohyazi@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître de Conférences B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 883,
    "nom": "ZABOOT Nassima",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "zaboot-nassima@hotmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant A au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 884,
    "nom": "ZEGHIDI Leila-Mabrouka",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "zeghidi_leila_mabrouka@yahoo.fr",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant A au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 885,
    "nom": "ABDOUN Sylia",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "syliaabdoun@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 886,
    "nom": "BELDJOUDI Chouaib",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "beldjoudichouaib@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 887,
    "nom": "BENZAMOUCHE Sabrina",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "sabrina.o.benzamouche@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 888,
    "nom": "BOUCETTA Adel",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "a.boucetta97@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 889,
    "nom": "ELGROUD Nabil",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "elgroud.nabil@yahoo.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 890,
    "nom": "GHELIEM Asma",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "asmagheliem@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 891,
    "nom": "HEDADJI Chima",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "chima.hedadji@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 892,
    "nom": "METMOUS Imane",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "metmous_imane@yahoo.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 893,
    "nom": "MEZIANI Sara",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "mezianni.sara@yahoo.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 894,
    "nom": "RIH Soumia",
    "departement": "Probabilités et Statistiques",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "rihsoumiamaths@gmail.com",
    "competences": [
      "Probabilités",
      "Statistiques",
      "Modélisation Stochastique",
      "Analyse des Données",
      "Biostatistiques"
    ],
    "bio": "Maître Assistant B au département de Probabilités et Statistiques de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 895,
    "nom": "ABBAS Moncef",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "moncef_abbas@yahoo.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Professeur au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 896,
    "nom": "ABDERRAHMANI Amal",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "nadjema2007@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 897,
    "nom": "AFFIF CHAOUCHE Fatima",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "f_affif@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 898,
    "nom": "AHMIA Ibtissam",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "ahmiaibtissem@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 899,
    "nom": "AICHE Rachid",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "rachid.aiche@usthb.edu.dz",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 900,
    "nom": "AIDER Meziane",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "meziane.aider@usthb.edu.dz",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Professeur au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 901,
    "nom": "ALIAT Billel",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "aliatbillel@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 902,
    "nom": "AMROUCHE Said",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "saidamrouchee@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 903,
    "nom": "AMROUCHE Salima",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "amrouchesalima@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 904,
    "nom": "AOUDIA Lamia",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "lamia.aoudia@usthb.edu.dz",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 905,
    "nom": "BEKKAI Siham",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "siham.bekkai@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 906,
    "nom": "BELBACHIR Hacene",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "hacenebelbachir@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Professeur au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 907,
    "nom": "BELKHIR Amine",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "ambelkhir@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 908,
    "nom": "BENHADJ Sakina",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "sakina_pg@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 909,
    "nom": "BENKANOUN Yazid",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "yazid_roux@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 910,
    "nom": "BENKELFAT Sidi mohamed karim",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "benkelfatsidimohamedkarim@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 911,
    "nom": "BENMEDJDOUB Brahim",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "brahimro@hotmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 912,
    "nom": "BENMEZIANE Hamida",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "h.benmeziane@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 913,
    "nom": "BENMEZIANE Zineb",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "zbenmeziane@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Professeur au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 914,
    "nom": "BERBAR Hakima",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "hmberbar@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 915,
    "nom": "BESSOUF Ouahiba",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "obessouf@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 916,
    "nom": "BOUCHEMAKH Isma",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "ibouchemakh@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Professeur au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 917,
    "nom": "BOUDHAR Mourad",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "mboudhar@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Professeur au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 918,
    "nom": "BOUDJEMA Leila",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "boudjemal@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 919,
    "nom": "BOUMALI Asma",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "asma_boumali@yahoo.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 920,
    "nom": "BOUMESBAH Asma",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "boumesbah.asma2020@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 921,
    "nom": "BOUROUBI Sadek",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "bouroubis@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Professeur au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 922,
    "nom": "BOUSSAHA Nadia",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "nadaboussaharo@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 923,
    "nom": "BRAIK Leila",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "braik_smaili@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 924,
    "nom": "CHAABANE Djamal",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "chaabane_dj@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Professeur au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 925,
    "nom": "CHAIBLAINE Yacine",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "yacinechaiblaine@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 926,
    "nom": "CHERGUI Mohamed el-amine",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "mohamedelaminec@yahoo.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Professeur au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 927,
    "nom": "CHIKHI Nacira",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "nacira.chikhi@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 928,
    "nom": "DAHMANI Isma",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "dahmani.isma@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 929,
    "nom": "HADJ BRAHIM Slimane",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "s_hadjbrahim@outlook.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 930,
    "nom": "HADJBENALI Linda khouloud",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "lhadjbenali@usthb.dz",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 931,
    "nom": "HAMDI Fayçal",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "hamdi_fay@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Professeur au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 932,
    "nom": "HAMIDI Imane",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "imane.hamidi.ro@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 933,
    "nom": "HISSOUM Anissa",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "nissahissoum@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 934,
    "nom": "ISSAADI Hayat",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "issaadihayat@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 935,
    "nom": "KAHOUL Nawel",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "nawel9@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 936,
    "nom": "KANTOUR Nedjmeddine",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "nadjmeddine.kantour@usthb.edu.dz",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 937,
    "nom": "KHALFI Abderaouf",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "abderaouf.khalfi@usthb.edu.dz",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 938,
    "nom": "KRIM-DEBIANE Fariza",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "krimfariza@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 939,
    "nom": "LAMINI Elsedik",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "elsedik.lamini@usthb.edu.dz",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 940,
    "nom": "MAACHOU Nacéra",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "nacera_maachou@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 941,
    "nom": "MANCER Salem",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "salem.mancer@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 942,
    "nom": "MECHEBBEK Meriem",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "mechebbek_meriem@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 943,
    "nom": "MEDJERREDINE Assia",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "assiamedjro@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 944,
    "nom": "MESLEM Kahina",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "kahina.meslem@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 945,
    "nom": "MIHOUBI Miloud",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "miloudmihoubi@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Professeur au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 946,
    "nom": "MOULAI Mustapha",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "musmoulai@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Professeur au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 947,
    "nom": "MOULAY Meriem",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "meriemro3@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 948,
    "nom": "OUAFI Rachid",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "rachid_ouafi@hotmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Professeur au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 949,
    "nom": "OUDRAR Djamila",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "djoudrar@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 950,
    "nom": "OUZIALA Ikram",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "ouzialaikram@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 951,
    "nom": "REGGANE Lilia",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "lilia.reggane@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 952,
    "nom": "REZKELLAH Louiza",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "lrezkallah@yahoo.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 953,
    "nom": "SADOUN Mohamed djemaa",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "mo-hamedsadoun@outlook.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 954,
    "nom": "SAHARI Madjid",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "madjid_sahari@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 955,
    "nom": "SEMRI Ahmed",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Professeur",
    "email": "ahmedsemri@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Professeur au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 956,
    "nom": "SKOUDARLI Asma",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "a.skoudarli@hotmail.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 957,
    "nom": "SLIMANI Souad",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "slimanisouad8@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 958,
    "nom": "SOUKEUR El hussein Iz Elislam",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "soukeur.islam@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 959,
    "nom": "TIACHACHAT Meriem",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences A",
    "email": "tiachachatmeriem@yahoo.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 960,
    "nom": "YAGOUNI Mohammed",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître de Conférences B",
    "email": "mohammedyagouni@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître de Conférences B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 961,
    "nom": "ZEGGADA Hamza",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "hzeggada@usthb.dz",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 962,
    "nom": "ZITOUT Zohra",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant A",
    "email": "zohra.zitout@usthb.edu.dz",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant A au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 963,
    "nom": "AZZI Ilham",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "azziilham@hotmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 964,
    "nom": "BENAKKOUCHE Lilia",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "manassaslina@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 965,
    "nom": "BOULEBENE Sabrin",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "sab-rine93@live.fr",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 966,
    "nom": "BOKHARI Samira",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "bokharisamira@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 967,
    "nom": "DEY Imene",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "imene.dey.2018@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 968,
    "nom": "ELAROUSSI Mohammed",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "elaroussimohammed@yahoo.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 969,
    "nom": "FALI Fatima",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "faliffatima@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 970,
    "nom": "FERROUM Meriem",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "meriem1.mf@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 971,
    "nom": "KHEBOUCHE Ali",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "kheboucheali@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 972,
    "nom": "KHEMICI Mohamed",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "mohamed14khemici@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 973,
    "nom": "NADJI Mohammed Lamine",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "nadjimohammedlamine@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 974,
    "nom": "NOURI Sarah",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "sarahsira1@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 975,
    "nom": "OUIDDIR Djedjiga",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "djedjigaou@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 976,
    "nom": "RAMI Fella",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "fellarami303@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 977,
    "nom": "SAMI Nazim",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  },
  {
    "id": 978,
    "nom": "TAMSAOUETE Karima",
    "departement": "Recherche Opérationnelle",
    "faculte": "Mathématiques",
    "grade": "Maître Assistant B",
    "email": "karimamath2013@gmail.com",
    "competences": [
      "Optimisation",
      "Graphes",
      "Programmation Linéaire",
      "Combinatoire",
      "Aide à la Décision"
    ],
    "bio": "Maître Assistant B au département de Recherche Opérationnelle de la Faculté de Mathématiques de l'USTHB.",
    "projets": 0
  }
];

const allTeachers = [...initialTeachers, ...newTeachers, ...extraTeachers, ...mathTeachers];

// --- Utility ---

// ─── Logos (base64) ───────────────────────────────────────
const LOGO_USTHB = "data:image/jpeg;base64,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";
const LOGO_GEO = "data:image/jpeg;base64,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yzyZOG1js0ZEJyJZI+TptUeXRE+08cAqceA22I1BkIxE7aFg7yLHRkHHA1DPkEXQelt6XkiFSzitJLmk+6ogGhsgm6AguWDps/uqDag2HlTOCBIEEm4vsnGOMBjmM4aMuuEVVvZtRNR47yoF3b3+ysvVFQZLOhIHyen+AmSSABw4L/5EBN7lN0QHI6hBMr/SOARIAAxBkEFGSQnq4AdyDznUo5gGKYEl3A+kAiALX7/pV9xug9/ScU96Jh34uoVC2w1QA2oJFXO2ycZT6jqivdW6mgFQRBMlj5oYTyct/JfzHYIkNOK5AlsxYoud7qE9qd/qUQqgNsj4Lxt8tDmwTsMMLhnmeDcSsUaEVLRGXA5iedXlVTBwYPDERFPtUz198KeD8B8FLbBV8DzshoAxQf4ANuSY7hZ03z/kTVA7gL+YF/ICAqADl+AAYgEYMqv8gPBuD1C5x8hXYnBwYYTMDoEzA6BMwOg4hGDYEHdVMGz5hwk9hHmQAYBgLCB2/DtYAUS/BHgr1/YqBzA/lABgAYAb/Ii2cHcgE/8AokAJJYCSTYBHGG80+BR0URANJs2/9AgBJIAFSYARXAJg4r7tXqgAEBC1SAgDJtGxTpCpwDYXE6451/8AKnbsQtzpxOQUGrY2534ccKAp90zh87+j+UzVvo1ECcQCrf8ASyMOogVjFoYM1c1jv/iyO9YEvztyRpkSyS6JUhBAgan+ANTIhEcQcR9zsfVsoswAERXeddoQyRsQfpEFH7sjoVFg1D8oZABhBGbIEGQXGkpkFwBBIqxdt/8AFjs4fDpgeRFZoghk8VaYOuqZWDRd9vwKQzgcopOTngFAQ5p9AE0IP4jFzyGUZE8l2csE2m0Am/BvxZEI/kagqibRbnUp5vAijaINmpSRBbajqGHYQqyUC/YEIPNTZTco9yCofjgKlAC3CBQur+EPCKnoTsIZIiY4AoQD/RkyZMm/Eyh4gcEIPzgDgMmTJkybiN+AZN/xMmTJk35gN+Tf5t/2Mm4N/wDlX//aAAwDAQMCAwMDAAAQ8888888888888888888888888o8888888888888888888888888o8888888888888888888888888o8888888888888888888888888o408I08ww4w448wgQ4k8w88848oMMAQAgUwwwwwwAAAAAAos4YAAAAMAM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";
const LOGO_SPA = "data:image/jpeg;base64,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";


// ─── Design tokens ────────────────────────────────────────
const C = {
  navy:    "#0B2545",
  navyDk:  "#071A33",
  navyMd:  "#163258",
  green:   "#1B6E4B",
  greenLt: "#27A469",
  greenBg: "#EAF6EF",
  greenPl: "#D1EDE0",
  slate:   "#4A5568",
  muted:   "#718096",
  border:  "#E2E8F0",
  bg:      "#F7F9FC",
  bgCard:  "#FFFFFF",
  text:    "#1A202C",
  textSm:  "#4A5568",
  gold:    "#B7791F",
  goldBg:  "#FFFBEB",
  red:     "#C53030",
  redBg:   "#FFF5F5",
};

// ─── Helpers ──────────────────────────────────────────────
function initials(name) {
  return name.split(" ").filter(w => w.length > 2).slice(0, 2).map(w => w[0]).join("").toUpperCase();
}
function getGradeColor(grade) {
  if (grade.includes("Professeur")) return C.gold;
  if (grade.includes("Conférences A")) return C.green;
  if (grade.includes("Conférences B")) return C.greenLt;
  return C.slate;
}
function getGradeBg(grade) {
  if (grade.includes("Professeur")) return C.goldBg;
  if (grade.includes("Conférences")) return C.greenBg;
  return "#F1F5F9";
}

function Avatar({ name, size = 56 }) {
  const palettes = [
    ["#0B2545","#E8F0FE"],["#1B6E4B","#EAF6EF"],["#553C9A","#FAF5FF"],
    ["#B7791F","#FFFBEB"],["#163258","#EBF4FF"],["#2C5282","#EBF8FF"],
    ["#276749","#F0FFF4"]
  ];
  const [bg, fg] = palettes[name.charCodeAt(0) % palettes.length];
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", background:bg, display:"flex",
      alignItems:"center", justifyContent:"center", fontSize:size*0.33, fontWeight:700,
      color:fg, flexShrink:0, letterSpacing:1 }}>
      {initials(name)}
    </div>
  );
}

function Badge({ label, accent, variant }) {
  const v = accent ? "green" : (variant || "default");
  const styles = {
    default: { bg:"#F1F5F9", color:C.slate, border:"1px solid #E2E8F0" },
    green:   { bg:C.greenBg, color:C.green, border:`1px solid ${C.greenPl}` },
    gold:    { bg:C.goldBg, color:C.gold, border:"1px solid #FCD68A" },
    navy:    { bg:"#EBF4FF", color:C.navy, border:"1px solid #BEE3F8" },
  };
  const s = styles[v] || styles.default;
  return (
    <span style={{ display:"inline-block", padding:"3px 10px", borderRadius:20, fontSize:11,
      fontWeight:600, background:s.bg, color:s.color, border:s.border, letterSpacing:0.3 }}>
      {label}
    </span>
  );
}

function ScoreMeter({ score }) {
  const pct = Math.round(score);
  const color = pct >= 75 ? C.green : pct >= 50 ? C.gold : C.red;
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
      <div style={{ flex:1, height:7, background:C.border, borderRadius:4, overflow:"hidden" }}>
        <div style={{ width:`${pct}%`, height:"100%", background:color, borderRadius:4, transition:"width 0.8s ease" }} />
      </div>
      <span style={{ fontSize:13, fontWeight:700, color, minWidth:36, textAlign:"right" }}>{pct}%</span>
    </div>
  );
}

function SectionHeader({ label, count }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
      <div style={{ width:4, height:20, background:C.green, borderRadius:2 }} />
      <h2 style={{ margin:0, fontSize:18, fontWeight:700, color:C.navy }}>{label}</h2>
      {count !== undefined && (
        <span style={{ marginLeft:4, fontSize:12, color:C.muted, background:"#F1F5F9",
          padding:"2px 9px", borderRadius:10, fontWeight:600 }}>{count}</span>
      )}
    </div>
  );
}

// ─── Shared form field ─────────────────────────────────────
function MField({ label, children }) {
  return (
    <div style={{ marginBottom:14 }}>
      <label style={{ display:"block", fontSize:11, fontWeight:600, color:C.navy,
        marginBottom:5, letterSpacing:0.5, textTransform:"uppercase" }}>{label}</label>
      {children}
    </div>
  );
}

const INP = {
  width:"100%", padding:"9px 12px", borderRadius:8,
  border:`1px solid ${C.border}`, background:"#F7F9FC", color:C.text,
  fontSize:14, boxSizing:"border-box", outline:"none", fontFamily:"inherit",
};

// ─── HomePage ─────────────────────────────────────────────
function HomePage({ onNav }) {
  return (
    <div style={{ minHeight:"100vh", background:C.bg }}>
      {/* Hero */}
      <div style={{ background:`linear-gradient(135deg, ${C.navyDk} 0%, ${C.navyMd} 55%, #1B5E3B 100%)`,
        padding:"72px 24px 64px", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-80, right:-80, width:300, height:300, borderRadius:"50%",
          background:"rgba(255,255,255,0.03)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:-60, left:-60, width:220, height:220, borderRadius:"50%",
          background:"rgba(27,110,75,0.15)", pointerEvents:"none" }} />

        {/* Logos */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center",
          gap:24, marginBottom:40, flexWrap:"wrap" }}>
          {[LOGO_USTHB, LOGO_GEO, LOGO_SPA].map((src, i) => (
            <div key={i} style={{ background:"#fff", borderRadius:12, padding:8,
              boxShadow:"0 4px 20px rgba(0,0,0,0.25)", display:"flex",
              alignItems:"center", justifyContent:"center" }}>
              <img src={src} alt="" style={{ height:68, objectFit:"contain", display:"block" }} />
            </div>
          ))}
        </div>

        <div style={{ marginBottom:8 }}>
          <span style={{ fontSize:11, letterSpacing:4, color:"rgba(255,255,255,0.5)",
            textTransform:"uppercase", fontWeight:600 }}>Plateforme de Valorisation Académique</span>
        </div>
        <h1 style={{ fontSize:"clamp(2rem,5vw,3.4rem)", fontWeight:800, lineHeight:1.15,
          margin:"0 0 14px", color:"#fff" }}>
          ExpertMatch <span style={{ color:"#7CE8B3" }}>USTHB</span>
        </h1>
        <p style={{ maxWidth:500, margin:"0 auto 40px", color:"rgba(255,255,255,0.65)", fontSize:16, lineHeight:1.75 }}>
          Connectez les compétences académiques de l'USTHB aux besoins des entreprises partenaires grâce à l'intelligence artificielle.
        </p>
        <div style={{ display:"flex", gap:14, flexWrap:"wrap", justifyContent:"center" }}>
          <button onClick={() => onNav("enseignants")}
            style={{ padding:"13px 32px", borderRadius:8, border:"none", cursor:"pointer",
              background:"#fff", color:C.navy, fontWeight:700, fontSize:15,
              boxShadow:"0 4px 20px rgba(0,0,0,0.2)" }}>
            👨‍🏫 Annuaire des Enseignants
          </button>
          <button onClick={() => onNav("spa")}
            style={{ padding:"13px 32px", borderRadius:8, border:"2px solid rgba(255,255,255,0.3)",
              cursor:"pointer", background:"rgba(255,255,255,0.08)", color:"#fff",
              fontWeight:700, fontSize:15 }}>
            🏢 Espace SPA / Entreprise
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ background:"#fff", borderBottom:`1px solid ${C.border}`,
        display:"flex", justifyContent:"center", flexWrap:"wrap" }}>
        {[
          ["👩‍🔬", allTeachers.length, "Enseignants-chercheurs"],
          ["🧠", "IA", "Matching intelligent"],
          ["🏆", "Top 5", "Profils recommandés"],
          ["🏛️", "4", "Départements"],
        ].map(([icon, val, lbl], i, arr) => (
          <div key={lbl} style={{ padding:"22px 36px", textAlign:"center",
            borderRight: i < arr.length-1 ? `1px solid ${C.border}` : "none" }}>
            <div style={{ fontSize:20 }}>{icon}</div>
            <div style={{ fontSize:26, fontWeight:800, color:C.navy }}>{val}</div>
            <div style={{ fontSize:11, color:C.muted, letterSpacing:1, textTransform:"uppercase", marginTop:2 }}>{lbl}</div>
          </div>
        ))}
      </div>

      {/* Cards */}
      <div style={{ maxWidth:900, margin:"0 auto", padding:"52px 24px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:22 }}>
          {[
            { icon:"🔬", title:"Expertise Académique", desc:"Accédez aux profils détaillés de l'ensemble des enseignants-chercheurs de la Faculté des Sciences de la Terre de l'USTHB." },
            { icon:"🤝", title:"Partenariat SPA", desc:"La SPA USTHB Expertise & Engineering facilite le lien entre le monde académique et les entreprises industrielles algériennes." },
            { icon:"⚡", title:"IA de Matching", desc:"Notre algorithme analyse vos besoins et identifie en quelques secondes les 5 profils les plus adaptés à votre projet." },
          ].map(card => (
            <div key={card.title} style={{ background:"#fff", border:`1px solid ${C.border}`,
              borderRadius:12, padding:24, boxShadow:"0 1px 6px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize:28, marginBottom:12 }}>{card.icon}</div>
              <h3 style={{ margin:"0 0 8px", fontSize:15, fontWeight:700, color:C.navy }}>{card.title}</h3>
              <p style={{ margin:0, fontSize:13, color:C.textSm, lineHeight:1.75 }}>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background:C.navy, color:"rgba(255,255,255,0.45)", textAlign:"center",
        padding:"14px", fontSize:11, letterSpacing:1.5 }}>
        USTHB — FACULTÉ DES SCIENCES DE LA TERRE — SPA EXPERTISE &amp; ENGINEERING
      </div>
    </div>
  );
}

// ─── TeachersPage ─────────────────────────────────────────
function TeachersPage({ teachers, onAdd, onSelect }) {
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("Tous");
  const [page, setPage] = useState(1);
  const PER_PAGE = 24;
  const depts = ["Tous", ...Array.from(new Set(teachers.map(t => t.departement))).sort()];

  const filtered = teachers.filter(t => {
    const q = search.toLowerCase();
    const matchSearch = t.nom.toLowerCase().includes(q) || t.competences.some(c => c.toLowerCase().includes(q));
    const matchDept = dept === "Tous" || t.departement === dept;
    return matchSearch && matchDept;
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  function handleSearch(v) { setSearch(v); setPage(1); }
  function handleDept(v) { setDept(v); setPage(1); }

  return (
    <div style={{ background:C.bg, minHeight:"100vh" }}>
      {/* Header */}
      <div style={{ background:"#fff", borderBottom:`1px solid ${C.border}`, padding:"22px 32px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", display:"flex",
          justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:14 }}>
          <div>
            <SectionHeader label="Annuaire des Enseignants-Chercheurs" count={filtered.length} />
            <p style={{ margin:0, fontSize:13, color:C.muted }}>Faculté des Sciences de la Terre — USTHB</p>
          </div>
          <button onClick={onAdd}
            style={{ padding:"10px 22px", borderRadius:8, border:"none", cursor:"pointer",
              background:C.navy, color:"#fff", fontWeight:700, fontSize:13,
              boxShadow:`0 2px 8px ${C.navy}55` }}>
            + Nouveau profil
          </button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ background:"#fff", borderBottom:`1px solid ${C.border}`, padding:"12px 32px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", gap:12, flexWrap:"wrap" }}>
          <input value={search} onChange={e => handleSearch(e.target.value)}
            placeholder="Rechercher par nom ou compétence…"
            style={{ flex:1, minWidth:220, ...INP }} />
          <select value={dept} onChange={e => handleDept(e.target.value)}
            style={{ padding:"9px 14px", borderRadius:8, border:`1px solid ${C.border}`,
              background:"#F7F9FC", color:C.text, fontSize:13, cursor:"pointer", fontFamily:"inherit" }}>
            {depts.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>

      {/* Grid */}
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"28px 32px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(288px,1fr))", gap:16 }}>
          {paginated.map(t => (
            <div key={t.id} onClick={() => onSelect(t)}
              style={{ background:"#fff", border:`1px solid ${C.border}`, borderRadius:12,
                padding:20, cursor:"pointer", transition:"all 0.18s", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.green; e.currentTarget.style.boxShadow = `0 4px 18px ${C.green}22`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.04)"; }}>
              <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:12 }}>
                <Avatar name={t.nom} size={48} />
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:700, fontSize:14, color:C.text, marginBottom:2,
                    whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{t.nom}</div>
                  <div style={{ fontSize:11, color:C.muted, marginBottom:4,
                    whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{t.departement}</div>
                  <span style={{ fontSize:10, fontWeight:600, color:getGradeColor(t.grade),
                    background:getGradeBg(t.grade), padding:"2px 8px", borderRadius:5 }}>{t.grade}</span>
                </div>
              </div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                {t.competences.slice(0, 3).map(c => <Badge key={c} label={c} />)}
                {t.competences.length > 3 && <Badge label={`+${t.competences.length - 3}`} />}
              </div>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div style={{ display:"flex", justifyContent:"center", gap:6, marginTop:32 }}>
            <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page===1}
              style={{ padding:"7px 16px", borderRadius:7, border:`1px solid ${C.border}`,
                background:"#fff", color:page===1?C.border:C.navy, cursor:page===1?"default":"pointer",
                fontWeight:600, fontSize:13 }}>← Précédent</button>
            {Array.from({length:totalPages},(_,i)=>i+1).filter(p=>p===1||p===totalPages||Math.abs(p-page)<=2).map((p,i,arr)=>(
              <span key={p}>
                {i>0 && arr[i-1]!==p-1 && <span style={{color:C.muted,padding:"0 4px"}}>…</span>}
                <button onClick={()=>setPage(p)}
                  style={{ padding:"7px 13px", borderRadius:7,
                    border:`1px solid ${p===page?C.navy:C.border}`,
                    background:p===page?C.navy:"#fff",
                    color:p===page?"#fff":C.textSm,
                    cursor:"pointer", fontWeight:p===page?700:400, fontSize:13 }}>{p}</button>
              </span>
            ))}
            <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages}
              style={{ padding:"7px 16px", borderRadius:7, border:`1px solid ${C.border}`,
                background:"#fff", color:page===totalPages?C.border:C.navy,
                cursor:page===totalPages?"default":"pointer", fontWeight:600, fontSize:13 }}>Suivant →</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── AddTeacherModal ─────────────────────────────────────
function AddTeacherModal({ onClose, onSave }) {
  const grades = ["Maître Assistant B","Maître Assistant A","Maître de Conférences B","Maître de Conférences A","Professeur","Professeur Émérite"];
  const [form, setForm] = useState({ nom:"", departement:"", grade:"Maître Assistant A", email:"", bio:"", competences:"" });
  function handleSave() {
    if (!form.nom || !form.departement || !form.email) return;
    onSave({ ...form, id:Date.now(), projets:0, competences:form.competences.split(",").map(c=>c.trim()).filter(Boolean) });
  }
  const upd = (k) => (e) => setForm(f => ({...f, [k]:e.target.value}));
  return (
    <div style={{ position:"fixed",inset:0,background:"rgba(11,37,69,0.5)",zIndex:100,
      display:"flex",alignItems:"center",justifyContent:"center",padding:20,backdropFilter:"blur(4px)" }}>
      <div style={{ background:"#fff",borderRadius:14,padding:28,width:"100%",maxWidth:500,
        maxHeight:"90vh",overflowY:"auto",boxShadow:"0 20px 60px rgba(0,0,0,0.2)" }}>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,
          paddingBottom:16,borderBottom:`1px solid ${C.border}` }}>
          <div>
            <div style={{ fontSize:11,color:C.muted,letterSpacing:2,textTransform:"uppercase",marginBottom:3 }}>Formulaire</div>
            <h3 style={{ margin:0,fontSize:17,fontWeight:700,color:C.navy }}>Nouveau Profil Enseignant</h3>
          </div>
          <button onClick={onClose} style={{ background:"#F1F5F9",border:"none",color:C.slate,
            width:30,height:30,borderRadius:6,cursor:"pointer",fontSize:16 }}>✕</button>
        </div>
        <MField label="Nom complet *"><input style={INP} value={form.nom} onChange={upd("nom")} /></MField>
        <MField label="Département *"><input style={INP} value={form.departement} onChange={upd("departement")} /></MField>
        <MField label="Grade">
          <select style={INP} value={form.grade} onChange={upd("grade")}>
            {grades.map(o=><option key={o}>{o}</option>)}
          </select>
        </MField>
        <MField label="Email *"><input style={INP} type="email" value={form.email} onChange={upd("email")} /></MField>
        <MField label="Biographie"><textarea style={{...INP,resize:"vertical"}} rows={3} value={form.bio} onChange={upd("bio")} /></MField>
        <MField label="Compétences (virgules)"><textarea style={{...INP,resize:"vertical"}} rows={2} value={form.competences} onChange={upd("competences")} /></MField>
        <div style={{ display:"flex",gap:10,marginTop:6 }}>
          <button onClick={onClose} style={{ flex:1,padding:"10px",borderRadius:8,border:`1px solid ${C.border}`,
            background:"#F7F9FC",color:C.slate,cursor:"pointer",fontWeight:600,fontFamily:"inherit" }}>Annuler</button>
          <button onClick={handleSave} style={{ flex:2,padding:"10px",borderRadius:8,border:"none",
            background:C.navy,color:"#fff",cursor:"pointer",fontWeight:700,fontFamily:"inherit" }}>Enregistrer le profil</button>
        </div>
      </div>
    </div>
  );
}

// ─── EditTeacherModal ────────────────────────────────────
function EditTeacherModal({ teacher, onClose, onSave }) {
  const grades = ["Maître Assistant B","Maître Assistant A","Maître de Conférences B","Maître de Conférences A","Professeur","Professeur Émérite"];
  const [form, setForm] = useState({
    nom:teacher.nom, departement:teacher.departement, grade:teacher.grade,
    email:teacher.email, bio:teacher.bio||"",
    competences:Array.isArray(teacher.competences)?teacher.competences.join(", "):teacher.competences,
    projets:teacher.projets||0,
  });
  const [saved, setSaved] = useState(false);
  function handleSave() {
    if (!form.nom || !form.departement || !form.email) return;
    const updated = { ...teacher, ...form, projets:parseInt(form.projets)||0,
      competences:form.competences.split(",").map(c=>c.trim()).filter(Boolean) };
    onSave(updated); setSaved(true);
    setTimeout(()=>{ setSaved(false); onClose(); }, 900);
  }
  const upd = (k) => (e) => setForm(f => ({...f, [k]:e.target.value}));
  return (
    <div style={{ position:"fixed",inset:0,background:"rgba(11,37,69,0.5)",zIndex:200,
      display:"flex",alignItems:"center",justifyContent:"center",padding:20,backdropFilter:"blur(4px)" }}>
      <div style={{ background:"#fff",borderRadius:14,padding:28,width:"100%",maxWidth:520,
        maxHeight:"90vh",overflowY:"auto",boxShadow:"0 20px 60px rgba(0,0,0,0.2)" }}>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,
          paddingBottom:16,borderBottom:`1px solid ${C.border}` }}>
          <div>
            <div style={{ fontSize:11,color:C.green,letterSpacing:2,textTransform:"uppercase",fontWeight:600,marginBottom:3 }}>Modifier le profil</div>
            <h3 style={{ margin:0,fontSize:17,fontWeight:700,color:C.navy }}>{teacher.nom}</h3>
          </div>
          <button onClick={onClose} style={{ background:"#F1F5F9",border:"none",color:C.slate,
            width:30,height:30,borderRadius:6,cursor:"pointer",fontSize:16 }}>✕</button>
        </div>
        <MField label="Nom complet *"><input style={INP} value={form.nom} onChange={upd("nom")} /></MField>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:14 }}>
          <MField label="Département *"><input style={INP} value={form.departement} onChange={upd("departement")} /></MField>
          <MField label="Grade">
            <select style={INP} value={form.grade} onChange={upd("grade")}>
              {grades.map(o=><option key={o}>{o}</option>)}
            </select>
          </MField>
        </div>
        <MField label="Email *"><input style={INP} type="email" value={form.email} onChange={upd("email")} /></MField>
        <MField label="Biographie"><textarea style={{...INP,resize:"vertical"}} rows={3} value={form.bio} onChange={upd("bio")} /></MField>
        <MField label="Compétences (virgules)"><textarea style={{...INP,resize:"vertical"}} rows={2} value={form.competences} onChange={upd("competences")} /></MField>
        <MField label="Nombre de projets"><input style={INP} type="number" value={form.projets} onChange={upd("projets")} /></MField>
        <div style={{ display:"flex",gap:10,marginTop:6 }}>
          <button onClick={onClose} style={{ flex:1,padding:"10px",borderRadius:8,border:`1px solid ${C.border}`,
            background:"#F7F9FC",color:C.slate,cursor:"pointer",fontWeight:600,fontFamily:"inherit" }}>Annuler</button>
          <button onClick={handleSave} style={{ flex:2,padding:"10px",borderRadius:8,border:"none",
            background:saved?C.green:C.navy,color:"#fff",cursor:"pointer",fontWeight:700,fontFamily:"inherit",transition:"background 0.3s" }}>
            {saved ? "✓ Enregistré !" : "Enregistrer les modifications"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── TeacherProfile ───────────────────────────────────────
function TeacherProfile({ teacher, onBack, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [current, setCurrent] = useState(teacher);
  function handleSave(updated) { setCurrent(updated); if (onUpdate) onUpdate(updated); }
  return (
    <div style={{ background:C.bg, minHeight:"100vh" }}>
      {editing && <EditTeacherModal teacher={current} onClose={()=>setEditing(false)} onSave={handleSave} />}
      <div style={{ background:"#fff", borderBottom:`1px solid ${C.border}`, padding:"14px 32px",
        display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <button onClick={onBack} style={{ background:"none",border:"none",color:C.green,cursor:"pointer",
          fontSize:13,fontWeight:600,display:"flex",alignItems:"center",gap:6,fontFamily:"inherit" }}>
          ← Retour à l'annuaire
        </button>
        <button onClick={()=>setEditing(true)} style={{ padding:"8px 18px",borderRadius:8,
          border:`1px solid ${C.border}`,background:"#F7F9FC",color:C.navy,cursor:"pointer",
          fontWeight:600,fontSize:13,fontFamily:"inherit" }}>
          ✏️ Modifier le profil
        </button>
      </div>

      <div style={{ maxWidth:720, margin:"32px auto", padding:"0 24px" }}>
        <div style={{ background:"#fff", border:`1px solid ${C.border}`, borderRadius:14,
          overflow:"hidden", boxShadow:"0 2px 12px rgba(0,0,0,0.06)" }}>
          <div style={{ height:6, background:`linear-gradient(90deg,${C.navy},${C.green})` }} />
          <div style={{ padding:28 }}>
            <div style={{ display:"flex", gap:20, alignItems:"flex-start", marginBottom:24 }}>
              <Avatar name={current.nom} size={72} />
              <div style={{ flex:1 }}>
                <h2 style={{ margin:"0 0 4px", fontSize:22, color:C.navy }}>{current.nom}</h2>
                <p style={{ margin:"0 0 8px", color:C.muted, fontSize:13 }}>{current.departement} — USTHB</p>
                <span style={{ fontSize:11, fontWeight:700, color:getGradeColor(current.grade),
                  background:getGradeBg(current.grade), padding:"3px 11px", borderRadius:6 }}>{current.grade}</span>
              </div>
              <div style={{ textAlign:"center", background:C.greenBg, borderRadius:10, padding:"12px 18px" }}>
                <div style={{ fontSize:28, fontWeight:800, color:C.green }}>{current.projets}</div>
                <div style={{ fontSize:10, color:C.green, letterSpacing:1, textTransform:"uppercase" }}>Projets</div>
              </div>
            </div>

            <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:20, marginBottom:20 }}>
              <div style={{ fontSize:11,fontWeight:600,color:C.muted,letterSpacing:1.5,textTransform:"uppercase",marginBottom:8 }}>Biographie</div>
              <p style={{ color:C.textSm, lineHeight:1.75, margin:0, fontSize:14 }}>{current.bio}</p>
            </div>

            <div style={{ marginBottom:20 }}>
              <div style={{ fontSize:11,fontWeight:600,color:C.muted,letterSpacing:1.5,textTransform:"uppercase",marginBottom:10 }}>Domaines de compétences</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
                {current.competences.map(c=><Badge key={c} label={c} accent />)}
              </div>
            </div>

            <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:18, display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ width:8,height:8,borderRadius:"50%",background:C.green }} />
              <span style={{ fontSize:13, color:C.textSm }}>{current.email}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SPAPage ──────────────────────────────────────────────
function SPAPage({ teachers }) {
  const [projet, setProjet] = useState({ titre:"", description:"", domaine:"", competencesRequises:"" });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleMatch() {
    if (!projet.description || !projet.competencesRequises) {
      setError("Veuillez remplir la description et les compétences requises."); return;
    }
    setError(""); setLoading(true); setResults(null);
    const teacherList = teachers.map(t => ({ id:t.id,nom:t.nom,departement:t.departement,grade:t.grade,competences:t.competences,bio:t.bio,projets:t.projets }));
    const prompt = `Tu es un expert en matching académique pour la SPA partenaire de l'USTHB.

Projet soumis :
- Titre : ${projet.titre || "Non précisé"}
- Domaine : ${projet.domaine || "Non précisé"}
- Description : ${projet.description}
- Compétences requises : ${projet.competencesRequises}

Enseignants disponibles (JSON) :
${JSON.stringify(teacherList, null, 2)}

Sélectionne les 5 meilleurs profils. Réponds UNIQUEMENT en JSON sans balises markdown :
{
  "top5": [
    { "id": <number>, "score": <0-100>, "raisons": "<2-3 phrases>", "competencesMatchees": [<string>] }
  ],
  "synthese": "<2-3 phrases>"
}`;
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json","x-api-key":import.meta.env.VITE_ANTHROPIC_KEY||"",
          "anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true" },
        body:JSON.stringify({ model:"claude-sonnet-4-20250514",max_tokens:1000,messages:[{ role:"user",content:prompt }] }),
      });
      const data = await response.json();
      const text = data.content?.map(b=>b.text||"").join("") || "";
      const clean = text.replace(/```json|```/g,"").trim();
      const parsed = JSON.parse(clean);
      const enriched = parsed.top5.map(r=>({...r,teacher:teachers.find(t=>t.id===r.id)})).filter(r=>r.teacher);
      setResults({ top5:enriched, synthese:parsed.synthese });
    } catch(e) { setError("Erreur lors de l'analyse IA. Vérifiez votre clé API dans .env (VITE_ANTHROPIC_KEY)."); }
    setLoading(false);
  }

  const updP = (k) => (e) => setProjet(p => ({...p, [k]:e.target.value}));

  return (
    <div style={{ background:C.bg, minHeight:"100vh" }}>
      {/* Header */}
      <div style={{ background:"#fff", borderBottom:`1px solid ${C.border}`, padding:"22px 32px" }}>
        <div style={{ maxWidth:860, margin:"0 auto", display:"flex", alignItems:"center", gap:16 }}>
          <img src={LOGO_SPA} alt="SPA" style={{ height:44, objectFit:"contain" }} />
          <div>
            <div style={{ fontSize:11,color:C.muted,letterSpacing:2,textTransform:"uppercase",marginBottom:2 }}>Espace Entreprise</div>
            <SectionHeader label="Matching Intelligent de Projets" />
            <p style={{ margin:0, fontSize:13, color:C.muted }}>
              Décrivez votre projet et notre IA identifiera les 5 enseignants-chercheurs les plus qualifiés parmi {teachers.length} profils.
            </p>
          </div>
        </div>
      </div>

      <div style={{ maxWidth:860, margin:"0 auto", padding:"28px 24px" }}>
        {/* Form card */}
        <div style={{ background:"#fff", border:`1px solid ${C.border}`, borderRadius:14,
          overflow:"hidden", boxShadow:"0 2px 10px rgba(0,0,0,0.05)", marginBottom:24 }}>
          <div style={{ height:4, background:`linear-gradient(90deg,${C.navy},${C.green})` }} />
          <div style={{ padding:28 }}>
            <div style={{ fontSize:11,fontWeight:600,color:C.navy,letterSpacing:1.5,
              textTransform:"uppercase",marginBottom:18,display:"flex",alignItems:"center",gap:8 }}>
              <div style={{ width:3,height:14,background:C.green,borderRadius:2 }} />
              Description du Projet
            </div>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:4 }}>
              <MField label="Titre du projet">
                <input style={INP} value={projet.titre} onChange={updP("titre")}
                  placeholder="ex: Étude sismique de la région d'Alger" />
              </MField>
              <MField label="Domaine principal">
                <input style={INP} value={projet.domaine} onChange={updP("domaine")}
                  placeholder="ex: Géophysique, Géologie, SIG…" />
              </MField>
            </div>
            <MField label="Description détaillée *">
              <textarea style={{...INP,resize:"vertical"}} rows={4} value={projet.description}
                onChange={updP("description")}
                placeholder="Décrivez les objectifs, la problématique, le contexte et les livrables attendus…" />
            </MField>
            <MField label="Compétences requises * (séparées par virgules)">
              <input style={INP} value={projet.competencesRequises} onChange={updP("competencesRequises")}
                placeholder="ex: Sismologie, SIG, Géologie Structurale, Télédétection…" />
            </MField>
            {error && (
              <div style={{ padding:"10px 14px",borderRadius:8,background:C.redBg,
                border:"1px solid #FEB2B2",color:C.red,fontSize:13,marginBottom:14 }}>⚠ {error}</div>
            )}
            <button onClick={handleMatch} disabled={loading}
              style={{ padding:"12px 28px",borderRadius:8,border:"none",
                cursor:loading?"default":"pointer",background:loading?"#A0AEC0":C.navy,
                color:"#fff",fontWeight:700,fontSize:14,fontFamily:"inherit" }}>
              {loading ? "⏳ Analyse en cours…" : "🔍 Lancer l'analyse IA"}
            </button>
          </div>
        </div>

        {/* Results */}
        {results && (
          <div>
            {results.synthese && (
              <div style={{ background:C.greenBg, border:`1px solid ${C.greenPl}`, borderRadius:12,
                padding:18, marginBottom:22 }}>
                <div style={{ fontSize:11,fontWeight:700,color:C.green,letterSpacing:2,
                  textTransform:"uppercase",marginBottom:6 }}>🧠 Synthèse IA</div>
                <p style={{ margin:0, color:C.textSm, lineHeight:1.75, fontSize:14 }}>{results.synthese}</p>
              </div>
            )}
            <div style={{ fontSize:11,fontWeight:600,color:C.navy,letterSpacing:1.5,
              textTransform:"uppercase",marginBottom:14,display:"flex",alignItems:"center",gap:8 }}>
              <div style={{ width:3,height:14,background:C.gold,borderRadius:2 }} />
              Top 5 Profils Recommandés
            </div>
            <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
              {results.top5.map((r,i)=>(
                <div key={r.id} style={{ background:"#fff",
                  border:`1px solid ${i===0?C.greenPl:C.border}`,
                  borderLeft:`4px solid ${["#B7791F","#9CA3AF","#CD7F32","#D1D5DB","#D1D5DB"][i]}`,
                  borderRadius:12, padding:"18px 22px",
                  boxShadow:i===0?"0 4px 16px rgba(27,110,75,0.1)":"0 1px 4px rgba(0,0,0,0.04)" }}>
                  <div style={{ display:"flex",gap:14,alignItems:"center",marginBottom:10 }}>
                    <div style={{ fontSize:22,minWidth:30,textAlign:"center" }}>{["🥇","🥈","🥉","4️⃣","5️⃣"][i]}</div>
                    <Avatar name={r.teacher.nom} size={44} />
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:700,fontSize:15,color:C.text }}>{r.teacher.nom}</div>
                      <div style={{ fontSize:11,color:C.muted }}>{r.teacher.departement} — {r.teacher.grade}</div>
                    </div>
                    <div style={{ width:160 }}>
                      <div style={{ fontSize:10,color:C.muted,marginBottom:4,fontWeight:600,letterSpacing:0.5 }}>SCORE DE COMPATIBILITÉ</div>
                      <ScoreMeter score={r.score} />
                    </div>
                  </div>
                  <p style={{ margin:"0 0 10px",color:C.textSm,fontSize:13,lineHeight:1.65,paddingLeft:44 }}>{r.raisons}</p>
                  {r.competencesMatchees?.length > 0 && (
                    <div style={{ paddingLeft:44,display:"flex",flexWrap:"wrap",gap:5 }}>
                      {r.competencesMatchees.map(c=><Badge key={c} label={"✓ "+c} accent />)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── App root ─────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [teachers, setTeachers] = useState(() => mergeTeachers(allTeachers, loadOverrides()));
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  function addTeacher(t) {
    setTeachers(ts => {
      const next = [...ts, t];
      const overrides = loadOverrides();
      overrides.added = [...overrides.added.filter(a => a.id !== t.id), t];
      saveOverrides(overrides);
      return next;
    });
    setShowAddModal(false);
  }

  function updateTeacher(updated) {
    setTeachers(ts => {
      const next = ts.map(t => t.id === updated.id ? updated : t);
      const overrides = loadOverrides();
      overrides.updated[updated.id] = updated;
      overrides.added = overrides.added.map(a => a.id === updated.id ? updated : a);
      saveOverrides(overrides);
      return next;
    });
    setSelectedTeacher(updated);
  }

  function navTo(p) { setPage(p); setSelectedTeacher(null); }

  const modCount = (() => {
    const ov = loadOverrides();
    return Object.keys(ov.updated).length + ov.added.length;
  })();

  return (
    <div style={{ minHeight:"100vh", background:C.bg, color:C.text, fontFamily:"'DM Sans',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@400;600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing:border-box; }
        h1,h2,h3,h4 { font-family:'Source Serif 4',Georgia,serif; }
        ::-webkit-scrollbar{width:6px} ::-webkit-scrollbar-thumb{background:#CBD5E0;border-radius:3px}
        input,textarea,select { font-family:'DM Sans',sans-serif; }
        input::placeholder,textarea::placeholder{color:#A0AEC0}
        select option{background:#fff;color:#1A202C}
        button { font-family:'DM Sans',sans-serif; }
      `}</style>

      {/* Navbar */}
      <nav style={{ position:"sticky",top:0,zIndex:50,background:"#fff",
        borderBottom:`1px solid ${C.border}`,padding:"0 24px",
        display:"flex",alignItems:"center",height:60,
        boxShadow:"0 1px 8px rgba(0,0,0,0.07)" }}>
        <button onClick={()=>navTo("home")}
          style={{ background:"none",border:"none",cursor:"pointer",marginRight:24,
            display:"flex",alignItems:"center",gap:10,padding:"4px 0" }}>
          <img src={LOGO_USTHB} alt="USTHB"
            style={{ height:36,width:36,objectFit:"contain",borderRadius:6,padding:2 }} />
          <div style={{ textAlign:"left" }}>
            <div style={{ fontSize:15,fontWeight:800,color:C.navy,lineHeight:1.1,fontFamily:"Source Serif 4,Georgia,serif" }}>ExpertMatch</div>
            <div style={{ fontSize:9,color:C.muted,letterSpacing:1.5,textTransform:"uppercase" }}>USTHB · SPA</div>
          </div>
        </button>

        <div style={{ width:1,height:28,background:C.border,marginRight:8 }} />

        {[["enseignants","Enseignants"],["spa","Espace SPA"]].map(([id,label])=>(
          <button key={id} onClick={()=>navTo(id)}
            style={{ background:"none",border:"none",color:page===id?C.navy:C.muted,
              fontWeight:page===id?700:500,fontSize:13,padding:"0 14px",
              height:60,cursor:"pointer",
              borderBottom:page===id?`3px solid ${C.green}`:"3px solid transparent",
              transition:"all 0.15s",fontFamily:"DM Sans,sans-serif" }}>
            {label}
          </button>
        ))}

        <div style={{ marginLeft:"auto",display:"flex",alignItems:"center",gap:14 }}>
          {modCount > 0 && (
            <span style={{ fontSize:11,color:C.green,background:C.greenBg,
              padding:"3px 10px",borderRadius:10,border:`1px solid ${C.greenPl}`,fontWeight:600 }}>
              💾 {modCount} modif.
            </span>
          )}
          <img src={LOGO_SPA} alt="SPA USTHB" style={{ height:32,objectFit:"contain" }} />
        </div>
      </nav>

      {page==="home" && <HomePage onNav={navTo} />}
      {page==="enseignants" && !selectedTeacher && <TeachersPage teachers={teachers} onAdd={()=>setShowAddModal(true)} onSelect={t=>setSelectedTeacher(t)} />}
      {page==="enseignants" && selectedTeacher && <TeacherProfile teacher={selectedTeacher} onBack={()=>setSelectedTeacher(null)} onUpdate={updateTeacher} />}
      {page==="spa" && <SPAPage teachers={teachers} />}
      {showAddModal && <AddTeacherModal onClose={()=>setShowAddModal(false)} onSave={addTeacher} />}
    </div>
  );
}
