// French wording for aheadFindings, by key: what surrounds the quotes. The
// quotes themselves are the law's own words and stay in aheadFindings.

type French = {
  rule: string
  where: string
  /** One per quote, in order; null keeps the article number as it is. */
  labels: (string | null)[]
  /** Stands in for the quotes that only say when an article was repealed. */
  repealed?: string
  note?: string
}

const law2026 = 'Abrogé le 28 mai 2026 par la loi n° 2026-403 du 26 mai 2026.'
const fsv =
  'Abrogé le 1er janvier 2026 par la loi n° 2025-199 du 28 février 2025, art. 24, qui a dissous le Fonds de solidarité vieillesse.'
const accounts2026 =
  'Abrogé le 1er janvier 2026 par l’ordonnance n° 2025-526 du 12 juin 2025.'

export const aheadFindingsFr: Record<string, French> = {
  'D373-7': {
    rule: 'Aide à l’installation des agriculteurs à Saint-Martin',
    where: 'Code rural, D. 373-7 adaptant D. 343-20',
    labels: [
      'D. 373-7 à partir du 1er janvier 2027',
      'D. 373-7 jusque-là',
      null,
    ],
    repealed: 'Abrogé le 9 septembre 2026.',
    note: 'La réécriture retire D. 343-21, qui disparaît le 1er janvier 2027, et conserve D. 343-20, qui avait déjà disparu.',
  },
  'R824-13': {
    rule: 'Impayés de loyer à Saint-Barthélemy et à Saint-Martin',
    where:
      'Code de la construction et de l’habitation, R. 862-3 et R. 863-9 modifiant R. 824-13',
    labels: [
      'Chercher, dans R. 862-3 et R. 863-9 à partir du 1er janvier 2027',
      'Remplacer',
      'R. 824-13 à partir du 1er janvier 2027',
    ],
    note: 'Un mot, « la », manque dans le texte national : les mots à chercher n’y sont donc pas. C’est peut-être un oubli du texte consolidé et non du décret.',
  },
  'L5524-6': {
    rule: 'Allocations chômage et cotisations sociales à Mayotte',
    where: 'Code du travail, L. 5524-6 modifiant L. 5428-1',
    labels: ['L. 5524-6 à partir du 1er janvier 2028', 'L. 5428-1 aujourd’hui'],
    note: 'Deux formules de rédaction se télescopent, et la phrase n’a pas de remplacement. Elle cite en outre L. 131-1 là où le texte national dit L. 131-2.',
  },
  'R373-3': {
    rule: 'Impayés de loyer dans les résidences sociales d’outre-mer',
    where:
      'Code de la construction et de l’habitation, convention type annexée à R. 373-3, citant R. 824-31',
    labels: ['Convention type à partir du 1er janvier 2027', null],
    repealed: 'Abrogé le 1er janvier 2027.',
    note: 'La convention type pour la Guadeloupe, la Guyane, la Martinique, La Réunion et Mayotte est réécrite pour le jour même de la réforme des aides au logement, et cite toujours un article que cette réforme abroge.',
  },
  'L773-3': {
    rule: 'Créances douanières en Nouvelle-Calédonie',
    where: 'Code des douanes, L. 773-3 modifiant L. 323-6',
    labels: [
      'Supprimer, dans L. 773-3 à partir du 1er janvier 2029',
      'L. 323-6 à partir du 1er janvier 2029',
    ],
    note: 'Les deux articles sont réécrits pour le même jour. Le national dit « douanières », et celui de la Nouvelle-Calédonie supprime toujours les mots avec « indirectes ».',
  },
  'L511-1': {
    rule: 'Police municipale et infractions routières en Nouvelle-Calédonie et en Polynésie française',
    where:
      'Code de la sécurité intérieure, L. 545-1 et L. 546-1 modifiant L. 511-1',
    labels: [
      'Chercher, dans L. 545-1 et L. 546-1 à partir du 1er janvier 2029',
      'Remplacer',
      'L. 511-1 à partir du 1er janvier 2029',
    ],
    note: 'Les articles des deux territoires sont mis à jour pour appliquer L. 511-1 tel que réécrit avec le Code de procédure pénale. Cette version ne contient plus les mots.',
  },
  'L861-5': {
    rule: 'Aide au logement des étrangers à Mayotte',
    where:
      'Code de la construction et de l’habitation, L. 861-5 modifiant L. 822-2',
    labels: [
      'Chercher, en vigueur depuis décembre 2021 et de nouveau à partir du 1er janvier 2028',
      'L. 822-2 depuis le 1er juillet 2026',
    ],
    note: 'L’article national a été scindé en deux le 1er juillet 2026. La version 2028 de L. 861-5 change le remplacement et conserve les anciens mots à chercher.',
  },
  'L775-5': {
    rule: 'Paradis fiscaux dans les règles bancaires de Wallis-et-Futuna',
    where: 'Code monétaire et financier, L. 775-5 modifiant L. 511-45',
    labels: [
      'Chercher, en vigueur depuis le 10 avril 2026 et de nouveau à partir du 11 janvier 2027',
      'Remplacer',
      null,
    ],
    note: 'La modification oublie le « A » de 238-0 A. Wallis-et-Futuna applique L. 511-45 dans une version fixée par un tableau, et les mots n’y sont pas non plus.',
  },
  'L761-8': {
    rule: 'Assignation à résidence des étrangers à Mayotte',
    where: 'CESEDA, L. 761-8 modifiant L. 743-16',
    labels: [
      'Supprimer, en vigueur depuis le 11 novembre 2025 et de nouveau à partir du 1er juillet 2028',
      'L. 743-16, inchangé depuis 2021',
    ],
    note: 'Les mots à supprimer ne figurent dans aucune version de L. 743-16 depuis la renumérotation du code en 2021.',
  },
  'R6152-419': {
    rule: 'Congés des praticiens contractuels à temps partiel des hôpitaux publics',
    where: 'Code de la santé publique, R. 6152-419 citant R. 6152-46',
    labels: ['R. 6152-419, aujourd’hui et à partir du 1er janvier 2027', null],
    repealed: 'Abrogé le 7 février 2022.',
    note: 'L’article est réécrit pour le 1er janvier 2027 et renvoie toujours les praticiens à temps partiel à un article qui n’existe plus depuis 2022.',
  },
  'L351-6': {
    rule: 'Formation des personnels du crédit à la consommation en Nouvelle-Calédonie et en Polynésie française',
    where: 'Code de la consommation, L. 351-6 modifiant L. 314-24',
    labels: [
      'Supprimer, en vigueur depuis le 20 novembre 2026',
      'L. 314-24 depuis le 20 novembre 2026',
    ],
    note: 'La réécriture de L. 351-6 entrée en vigueur le même jour a mis à jour son 2° pour les nouvelles règles, et laissé ce 3° tel quel. Les deux territoires appliquent le nouveau L. 314-24.',
  },
  'R519-8': {
    rule: 'Qualifications des intermédiaires bancaires dans les territoires du Pacifique',
    where:
      'Code monétaire et financier, R. 773-10, R. 774-10 et R. 775-9 modifiant R. 519-8',
    labels: [
      'Chercher, en vigueur depuis le 1er mai 2025 et de nouveau depuis le 20 novembre 2026',
      'R. 519-8, dans la version qu’appliquent les trois territoires',
    ],
    note: 'La Nouvelle-Calédonie, la Polynésie française et Wallis-et-Futuna appliquent la version 2022 de R. 519-8, qui exprime les qualifications dans les nouveaux niveaux. Leurs articles ont été réécrits en novembre 2026 et cherchent toujours l’ancien niveau.',
  },
  'L542-6': {
    rule: 'Titres de séjour et aide sociale à Mayotte',
    where:
      'Code de l’action sociale et des familles, L. 542-6 modifiant L. 264-2',
    labels: [
      'Chercher, en vigueur depuis le 23 juillet 2026 et dans cinq versions à venir jusqu’en 2035',
      'L. 264-2 depuis le 1er mai 2021',
    ],
    note: 'Le CESEDA a été renuméroté en 2021. Le même article modifie aussi L. 264-1 pour des mots qui n’y figurent pas.',
  },
  'L745-1': {
    rule: 'Entrave aux contrôles douaniers à Saint-Pierre-et-Miquelon',
    where: 'Code des douanes, L. 745-1 modifiant L. 513-18',
    labels: [
      'Chercher, en vigueur depuis le 1er mai 2026 et de nouveau à partir du 1er janvier 2027',
      'Remplacer',
      'L. 513-18 depuis le 1er mai 2026',
    ],
    note: 'Saint-Pierre-et-Miquelon applique cette partie du code sauf L. 513-10 et L. 513-11, que la modification est censée exclure. La plage nationale commence déjà à L. 513-1 : la modification ne trouve donc rien.',
  },
  'L513-1': {
    rule: 'Contrôle des polices municipales en Nouvelle-Calédonie',
    where: 'Code de la sécurité intérieure, L. 546-1 modifiant L. 513-1',
    labels: [
      'Supprimer, en vigueur depuis le 27 mai 2021 et de nouveau à partir du 1er janvier 2029',
      'L. 513-1 depuis le 27 mai 2021',
    ],
    note: 'La même loi de 2021 a changé les deux articles. Le national a perdu les mots que celui de la Nouvelle-Calédonie supprime toujours.',
  },
  'L7232-1-1': {
    rule: 'Déclaration d’une activité de services à la personne',
    where: 'Code du travail, L. 7232-1-1 citant L. 7233-3',
    labels: ['L. 7232-1-1 à partir du 1er janvier 2027', null],
    repealed: 'Abrogé le 1er janvier 2011.',
    note: 'La version en vigueur depuis 2025 le cite aussi. La réécriture de 2027 précise le premier renvoi et conserve le second.',
  },
  '1649-quater-0-B-bis': {
    rule: 'Imposition des biens liés à des trafics',
    where: 'Code général des impôts, 1649 quater-0 B bis citant l’article 1810',
    labels: [
      '1649 quater-0 B bis, aujourd’hui et à partir du 1er janvier 2029',
      null,
    ],
    repealed: 'Abrogé le 1er mai 2026.',
    note: 'La version de 2029 met à jour tous les renvois au Code de procédure pénale et conserve l’article 1810.',
  },
  'L671-17': {
    rule: 'Plantation de vignes sans droits',
    where: 'Code rural, L. 671-17 citant L. 665-4',
    labels: ['L. 671-17 à partir du 1er janvier 2029', null],
    repealed: 'Abrogé le 1er mai 2026.',
    note: 'Les versions prévues pour 2027 et 2029 conservent toutes deux le renvoi. Celle de 2029 remplace « contributions indirectes » par « contributions douanières » dans la même phrase.',
  },
  'L112-22-7': {
    rule: 'Déport des juges dans les juridictions militaires',
    where: 'Code de justice militaire, L. 112-22-7 citant L. 111-15',
    labels: ['L. 112-22-7, depuis 2012 et à partir du 1er janvier 2029', null],
    repealed: 'Transféré le 1er janvier 2012.',
    note: 'L’article est entré en vigueur le jour où L. 111-15 a été transféré, et sa réécriture pour 2029 garde l’ancien numéro.',
  },
  'R6227-8': {
    rule: 'Une amende pour les employeurs d’apprentis',
    where: 'Code du travail, R. 6227-8 citant L. 6223-1',
    labels: [null, null],
    repealed: law2026,
    note: 'L’amende punit la méconnaissance d’un article qui n’existe plus : elle ne peut donc plus être appliquée.',
  },
  'R6226-5': {
    rule: 'Maîtres d’apprentissage en entreprise de travail temporaire',
    where: 'Code du travail, R. 6226-5 citant L. 6223-1',
    labels: [null, null],
    repealed: law2026,
  },
  'R310-5': {
    rule: 'Durée d’une vente en liquidation',
    where: 'Code de commerce, R. 310-5 citant L. 310-1',
    labels: [null, null],
    repealed: law2026,
    note: 'Le décret réduit une durée de deux mois que la loi ne fixe plus.',
  },
  'R310-6': {
    rule: 'Report d’une vente en liquidation',
    where: 'Code de commerce, R. 310-6, pris pour l’application de L. 310-1',
    labels: [null, null],
    repealed: law2026,
  },
  'R212-1': {
    rule: 'Une commission paritaire sur les droits des artistes-interprètes',
    where: 'Code de la propriété intellectuelle, R. 212-1 citant L. 212-9',
    labels: [null, null],
    repealed: law2026,
  },
  'D120-2': {
    rule: 'Composition du Conseil stratégique de la recherche',
    where: 'Code de la recherche, D. 120-2 citant L. 120-1',
    labels: [null, null],
    repealed: law2026,
  },
  'R329-2': {
    rule: 'Rapport annuel de l’Agence nationale de la recherche',
    where: 'Code de la recherche, R. 329-2 citant L. 120-1',
    labels: [null, null],
    repealed: law2026,
    note: 'L’Agence nationale de la recherche présente toujours son rapport à un conseil que la loi a supprimé.',
  },
  'D6441-5': {
    rule: 'Composition du Conseil supérieur de l’aviation civile',
    where: 'Code des transports, D. 6441-5 citant L. 6441-1',
    labels: [null, null],
    repealed: law2026,
  },
  'D6441-6': {
    rule: 'Durée des mandats dans ce même conseil',
    where: 'Code des transports, D. 6441-6 citant L. 6441-1',
    labels: [null, null],
    repealed: law2026,
  },
  'D4261-2': {
    rule: 'Composition du Conseil supérieur de la réserve militaire',
    where: 'Code de la défense, D. 4261-2 citant L. 4261-1',
    labels: [null, null],
    repealed: law2026,
  },
  'D112-1-12': {
    rule: 'L’observatoire des espaces naturels, agricoles et forestiers',
    where: 'Code rural, D. 112-1-12 citant L. 112-1',
    labels: [null, null],
    repealed: law2026,
  },
  'D312-7': {
    rule: 'Le conseil de l’éducation artistique et culturelle',
    where: 'Code de l’éducation, D. 312-7 citant L. 312-8',
    labels: [null, null],
    repealed: law2026,
  },
  'R135-6': {
    rule: 'Le comité de surveillance du Fonds de solidarité vieillesse',
    where:
      'Code de la sécurité sociale, R. 135-6, pris pour l’application de L. 135-1',
    labels: [null, null],
    repealed: fsv,
    note: 'Les droits et obligations du fonds ont été transférés à la Caisse nationale d’assurance vieillesse le 1er janvier 2026. Son chapitre réglementaire est toujours en vigueur.',
  },
  'D135-3': {
    rule: 'Répartition des frais de gestion du même fonds',
    where: 'Code de la sécurité sociale, D. 135-3 citant L. 135-2',
    labels: [null, null],
    repealed: fsv,
  },
  'R135-15-1': {
    rule: 'Cotisations de retraite des volontaires civils',
    where: 'Code de la sécurité sociale, R. 135-15-1 citant L. 135-2',
    labels: [null, null],
    repealed: fsv,
  },
  'D815-14': {
    rule: 'Financement du minimum vieillesse',
    where: 'Code de la sécurité sociale, D. 815-14 citant L. 135-1',
    labels: [null, null],
    repealed: fsv,
    note: 'L’allocation est désormais financée par la branche vieillesse, selon L. 222-2-1.',
  },
  'R*112-2': {
    rule: 'Journée défense et citoyenneté des jeunes qui n’ont pas décliné ni répudié la nationalité française',
    where: 'Code du service national, R*112-2 citant L. 114-4',
    labels: [null, null],
    repealed:
      'Abrogé le 19 août 2026 par la loi n° 2026-791 du 16 août 2026, art. 38.',
  },
  'D126-1': {
    rule: 'Assurance de la protection juridique des maires en Nouvelle-Calédonie',
    where:
      'Code des communes de la Nouvelle-Calédonie, D. 126-1 citant L. 127-4',
    labels: [null, null],
    repealed:
      'Abrogé le 21 juin 2026 par l’ordonnance n° 2026-468 du 10 juin 2026, art. 27.',
    note: 'L’obligation d’assurance figure désormais aux articles L. 127-1 et L. 127-2, et la compensation à l’article L. 235-4.',
  },
  'D6261-17': {
    rule: 'Comptes certifiés des organismes financés par Saint-Barthélemy',
    where:
      'Code général des collectivités territoriales, D. 6261-17 citant L. 2313-1-1',
    labels: [null, null],
    repealed: accounts2026,
    note: 'La règle nationale figure désormais aux articles L. 1612-36 et R. 1612-60.',
  },
  'D6361-17': {
    rule: 'Comptes certifiés des organismes financés par Saint-Martin',
    where:
      'Code général des collectivités territoriales, D. 6361-17 citant L. 2313-1-1',
    labels: [null, null],
    repealed: accounts2026,
  },
}
