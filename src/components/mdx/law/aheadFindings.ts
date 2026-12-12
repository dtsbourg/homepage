// Findings in French law that is written but not yet in force, or that a
// scheduled rewrite repeats, or that lost its statute in 2026.
// Wording from the LEGI archive of 8 November 2026, checked article by article.

export type Kind = 'ahead' | 'kept' | 'orphan'

// In text, [-words-] are missing from the text they point to and {+words+}
// are what that text says instead.
export type Quote = { label: string; text: string; fr?: boolean }

export type Finding = {
  key: string
  kind: Kind
  rule: string
  where: string
  year: string
  quotes: Quote[]
  note?: string
  links: { label: string; id: string }[]
}

const law2026 = 'Repealed on 28 May 2026 by law n° 2026-403 of 26 May 2026.'
const fsv =
  'Repealed on 1 January 2026 by law n° 2025-199 of 28 February 2025, art. 24, which wound up the Fonds de solidarité vieillesse.'
const accounts2026 =
  'Repealed on 1 January 2026 by ordinance n° 2025-526 of 12 June 2025.'

export const aheadFindings: Finding[] = [
  // Not yet in force
  {
    key: 'D373-7',
    kind: 'ahead',
    rule: 'Help for farmers setting up in Saint-Martin',
    where: 'Rural code, D. 373-7 adapting D. 343-20',
    year: '2027',
    quotes: [
      {
        label: 'D. 373-7 from 1 January 2027',
        text: 'Pour l’application à Saint-Martin de l’article [-D. 343-20-], les missions confiées au comité départemental à l’installation sont exercées par le comité mentionné à l’article L. 183-5…',
        fr: true,
      },
      {
        label: 'D. 373-7 until then',
        text: 'Pour l’application à Saint-Martin des articles D. 343-20 et D. 343-21, les missions confiées au comité départemental à l’installation…',
        fr: true,
      },
      { label: 'D. 343-20', text: 'Repealed on 9 September 2026.' },
    ],
    note: 'The rewrite drops D. 343-21, which goes on 1 January 2027, and keeps D. 343-20, which had already gone.',
    links: [
      { label: 'D. 373-7, 2027', id: 'LEGIARTI000053629034' },
      { label: 'D. 343-20', id: 'LEGIARTI000036502169' },
    ],
  },
  {
    key: 'R824-13',
    kind: 'ahead',
    rule: 'Housing aid debts in Saint-Barthélemy and Saint-Martin',
    where: 'Housing code, R. 862-3 and R. 863-9 editing R. 824-13',
    year: '2027',
    quotes: [
      {
        label: 'Find, in R. 862-3 and R. 863-9 from 1 January 2027',
        text: 'le fonds départemental de solidarité pour le logement mentionné à l’article 6 de [-la-] loi n° 90-449 du 31 mai 1990',
        fr: true,
      },
      {
        label: 'Replace',
        text: 'un fonds de solidarité pour le logement applicable localement',
        fr: true,
      },
      {
        label: 'R. 824-13 from 1 January 2027',
        text: '… vers le fonds départemental de solidarité pour le logement mentionné à l’article 6 {+de loi+} n° 90-449 du 31 mai 1990…',
        fr: true,
      },
    ],
    note: 'One word, « la », is missing from the national text, so the words to find are not there. It may be a slip in the consolidated text rather than in the decree.',
    links: [
      { label: 'R. 862-3', id: 'LEGIARTI000054394516' },
      { label: 'R. 863-9', id: 'LEGIARTI000054394576' },
      { label: 'R. 824-13, 2027', id: 'LEGIARTI000053470503' },
    ],
  },
  {
    key: 'L5524-6',
    kind: 'ahead',
    rule: 'Unemployment benefits and social contributions in Mayotte',
    where: 'Labour code, L. 5524-6 editing L. 5428-1',
    year: '2028',
    quotes: [
      {
        label: 'L. 5524-6 from 1 January 2028',
        text: 'Pour l’application à Mayotte de l’article L. 5428-1, les mots : « sous réserve de l’application des dispositions des articles [-L. 131-1-], L. 241-2, L. 242-13 et L. 711-2 du code de la sécurité sociale » sont remplacés par les articles L. 131-1, L. 241-2, L. 242-13 et L. 711-2 du code de la sécurité sociale s’entendent dans leurs versions applicables à Mayotte.',
        fr: true,
      },
      {
        label: 'L. 5428-1 today',
        text: '… sous réserve de l’application des dispositions des articles {+L. 131-2+}, L. 241-2, L. 242-13 et L. 711-2 du code de la sécurité sociale…',
        fr: true,
      },
    ],
    note: 'Two drafting formulas run into each other, so the sentence has no replacement. It also quotes L. 131-1 where the national text says L. 131-2.',
    links: [
      { label: 'L. 5524-6, 2028', id: 'LEGIARTI000054468644' },
      { label: 'L. 5428-1', id: 'LEGIARTI000054334605' },
    ],
  },

  {
    key: 'R373-3',
    kind: 'ahead',
    rule: 'Rent arrears in social residences overseas',
    where:
      'Housing code, model agreement annexed to R. 373-3, citing R. 824-31',
    year: '2027',
    quotes: [
      {
        label: 'Model agreement from 1 January 2027',
        text: 'Conformément aux articles L. 824-1, R. 824-4 et [-R. 824-31-] du code de la construction et de l’habitation, lorsque le locataire est débiteur à l’égard du bailleur…',
        fr: true,
      },
      { label: 'R. 824-31', text: 'Repealed on 1 January 2027.' },
    ],
    note: 'The model agreement for Guadeloupe, Guyane, Martinique, La Réunion and Mayotte is rewritten for the same day as the housing aid reform, and still cites an article that reform repeals.',
    links: [
      { label: 'Agreement, 2027', id: 'LEGIARTI000053470634' },
      { label: 'R. 824-31', id: 'LEGIARTI000038878800' },
    ],
  },
  {
    key: 'L773-3',
    kind: 'ahead',
    rule: 'Customs debts in New Caledonia',
    where: 'Customs code, L. 773-3 editing L. 323-6',
    year: '2029',
    quotes: [
      {
        label: 'Delete, in L. 773-3 from 1 January 2029',
        text: 'Sous réserve des dispositions de l’article L. 256 du livre des procédures fiscales en matière de contributions [-indirectes-],',
        fr: true,
      },
      {
        label: 'L. 323-6 from 1 January 2029',
        text: 'Sous réserve des dispositions de l’article L. 256 du livre des procédures fiscales en matière de contributions {+douanières+}, lorsque le paiement des créances…',
        fr: true,
      },
    ],
    note: 'Both articles are rewritten for the same day. The national one says « douanières », and the New Caledonia one still deletes the words with « indirectes ».',
    links: [
      { label: 'L. 773-3, 2029', id: 'LEGIARTI000054590717' },
      { label: 'L. 323-6, 2029', id: 'LEGIARTI000054590934' },
    ],
  },
  {
    key: 'L511-1',
    kind: 'ahead',
    rule: 'Municipal police and traffic offences in New Caledonia and French Polynesia',
    where: 'Internal security code, L. 545-1 and L. 546-1 editing L. 511-1',
    year: '2029',
    quotes: [
      {
        label: 'Find, in L. 545-1 and L. 546-1 from 1 January 2029',
        text: '[-contraventions aux dispositions du code de la route-]',
        fr: true,
      },
      {
        label: 'Replace',
        text: 'contraventions aux dispositions applicables localement en matière de circulation et de sécurité routières',
        fr: true,
      },
      {
        label: 'L. 511-1 from 1 January 2029',
        text: '… les contraventions aux arrêtés de police du maire, {+certaines contraventions prévues par le code de la route+}…',
        fr: true,
      },
    ],
    note: 'Both territories’ articles are updated to apply L. 511-1 as rewritten with the code of criminal procedure. That version no longer has the words.',
    links: [
      { label: 'L. 545-1, 2029', id: 'LEGIARTI000052851661' },
      { label: 'L. 546-1, 2029', id: 'LEGIARTI000052851658' },
      { label: 'L. 511-1, 2029', id: 'LEGIARTI000052851626' },
    ],
  },

  // Repeated in a rewrite
  {
    key: 'L861-5',
    kind: 'kept',
    rule: 'Housing aid for foreign nationals in Mayotte',
    where: 'Housing code, L. 861-5 editing L. 822-2',
    year: '2026',
    quotes: [
      {
        label:
          'Find, in force since December 2021 and again from 1 January 2028',
        text: '[-les deux premiers alinéas-] de l’article L. 512-2 du code de la sécurité sociale',
        fr: true,
      },
      {
        label: 'L. 822-2 since 1 July 2026',
        text: '2° … {+au premier alinéa+} de l’article L. 512-2 du code de la sécurité sociale. 3° … {+au deuxième alinéa+} du même article L. 512-2…',
        fr: true,
      },
    ],
    note: 'The national article was split in two on 1 July 2026. The 2028 version of L. 861-5 changes the replacement and keeps the old words to find.',
    links: [
      { label: 'L. 861-5', id: 'LEGIARTI000044405110' },
      { label: 'L. 861-5, 2028', id: 'LEGIARTI000054475019' },
      { label: 'L. 822-2', id: 'LEGIARTI000053548530' },
    ],
  },
  {
    key: 'L775-5',
    kind: 'kept',
    rule: 'Tax havens in the banking rules for Wallis-et-Futuna',
    where: 'Monetary and financial code, L. 775-5 editing L. 511-45',
    year: '2026',
    quotes: [
      {
        label:
          'Find, in force since 10 April 2026 and again from 11 January 2027',
        text: 'au sens de l’article 238-0 du code général des impôts',
        fr: true,
      },
      {
        label: 'Replace',
        text: 'définis par arrêté du ministre chargé des finances',
        fr: true,
      },
      {
        label: 'L. 511-45',
        text: '… Etats ou territoires non coopératifs au sens de l’article 238-0{+ A+} du code général des impôts.',
        fr: true,
      },
    ],
    note: 'The edit leaves out the « A » of 238-0 A. Wallis-et-Futuna applies L. 511-45 in a version fixed by a table, and the words are not in that version either.',
    links: [
      { label: 'L. 775-5', id: 'LEGIARTI000053785069' },
      { label: 'L. 775-5, 2027', id: 'LEGIARTI000053786867' },
      { label: 'L. 511-45', id: 'LEGIARTI000043706679' },
    ],
  },
  {
    key: 'L761-8',
    kind: 'kept',
    rule: 'House arrest of foreign nationals in Mayotte',
    where: 'CESEDA, L. 761-8 editing L. 743-16',
    year: '2025',
    quotes: [
      {
        label:
          'Delete, in force since 11 November 2025 and again from 1 July 2028',
        text: '[-et, le cas échéant, sur la possibilité de bénéficier d’une aide au retour-]',
        fr: true,
      },
      {
        label: 'L. 743-16, unchanged since 2021',
        text: 'En cas d’assignation à résidence en application de l’article L. 743-13, les dispositions des articles L. 732-7 et L. 733-6 à L. 733-12 sont applicables.',
        fr: true,
      },
    ],
    note: 'The words to delete are not in any version of L. 743-16 since the code was renumbered in 2021.',
    links: [
      { label: 'L. 761-8', id: 'LEGIARTI000052086790' },
      { label: 'L. 761-8, 2028', id: 'LEGIARTI000052086959' },
      { label: 'L. 743-16', id: 'LEGIARTI000042774973' },
    ],
  },
  {
    key: 'R6152-419',
    kind: 'kept',
    rule: 'Leave for part-time contract doctors in public hospitals',
    where: 'Public health code, R. 6152-419 citing R. 6152-46',
    year: '2022',
    quotes: [
      {
        label: 'R. 6152-419, today and from 1 January 2027',
        text: '… les praticiens contractuels bénéficient des congés prévus par les 2° et 3° de l’article R. 6152-35, lorsqu’ils exercent leurs fonctions à temps plein, ou des congés définis à l’article [-R. 6152-46-], lorsqu’ils exercent leurs fonctions à temps partiel.',
        fr: true,
      },
      { label: 'R. 6152-46', text: 'Repealed on 7 February 2022.' },
    ],
    note: 'The article is rewritten for 1 January 2027 and still sends part-time doctors to an article that has not existed since 2022.',
    links: [
      { label: 'R. 6152-419', id: 'LEGIARTI000026875818' },
      { label: 'R. 6152-419, 2027', id: 'LEGIARTI000054402741' },
      { label: 'R. 6152-46', id: 'LEGIARTI000034033834' },
    ],
  },
  {
    key: 'L351-6',
    kind: 'kept',
    rule: 'Training of consumer-credit staff in New Caledonia and French Polynesia',
    where: 'Consumer code, L. 351-6 editing L. 314-24',
    year: '2026',
    quotes: [
      {
        label: 'Delete, in force since 20 November 2026',
        text: ', la fourniture de service de conseil [-mentionné aux articles L. 313-13 et L. 313-14-]',
        fr: true,
      },
      {
        label: 'L. 314-24 since 20 November 2026',
        text: '… l’octroi des contrats de crédit relevant des chapitres II et III du présent titre, la fourniture de {+services+} de conseil, les droits des consommateurs…',
        fr: true,
      },
    ],
    note: 'The rewrite of L. 351-6 that took effect the same day updated its 2° for the new rules, and left this 3° as it was. Both territories apply the new L. 314-24.',
    links: [
      { label: 'L. 351-6', id: 'LEGIARTI000052190876' },
      { label: 'L. 314-24', id: 'LEGIARTI000052191755' },
    ],
  },

  {
    key: 'R519-8',
    kind: 'kept',
    rule: 'Qualifications of banking intermediaries in the Pacific territories',
    where:
      'Monetary and financial code, R. 773-10, R. 774-10 and R. 775-9 editing R. 519-8',
    year: '2025',
    quotes: [
      {
        label:
          'Find, in force since 1 May 2025 and again since 20 November 2026',
        text: 'd’un diplôme sanctionnant des études supérieures [-d’un niveau de formation II-]',
        fr: true,
      },
      {
        label: 'R. 519-8, the version the three territories apply',
        text: '1° Soit d’un diplôme sanctionnant des études supérieures {+correspondant au niveau 6 du cadre national des certifications professionnelles+}…',
        fr: true,
      },
    ],
    note: 'New Caledonia, French Polynesia and Wallis-et-Futuna apply the 2022 version of R. 519-8, which counts qualifications in the new levels. Their articles were rewritten in November 2026 and still look for the old level.',
    links: [
      { label: 'R. 773-10', id: 'LEGIARTI000053516750' },
      { label: 'R. 774-10', id: 'LEGIARTI000053516747' },
      { label: 'R. 775-9', id: 'LEGIARTI000053516744' },
      { label: 'R. 519-8', id: 'LEGIARTI000046645628' },
    ],
  },
  {
    key: 'L542-6',
    kind: 'kept',
    rule: 'Residence permits and social aid in Mayotte',
    where: 'Social action code, L. 542-6 editing L. 264-2',
    year: '2026',
    quotes: [
      {
        label:
          'Find, in force since 23 July 2026 and in five versions due up to 2035',
        text: 'prévus au [-titre Ier du livre III-] du code de l’entrée et du séjour des étrangers et du droit d’asile.',
        fr: true,
      },
      {
        label: 'L. 264-2 since 1 May 2021',
        text: '… qui n’est pas en possession d’un des titres de séjour prévus au {+titre II du livre IV+} du code de l’entrée et du séjour des étrangers et du droit d’asile…',
        fr: true,
      },
    ],
    note: 'The immigration code was renumbered in 2021. The same article also edits L. 264-1 for words that are not in it.',
    links: [
      { label: 'L. 542-6', id: 'LEGIARTI000054474984' },
      { label: 'L. 542-6, 2035', id: 'LEGIARTI000054494839' },
      { label: 'L. 264-2', id: 'LEGIARTI000042919660' },
    ],
  },
  {
    key: 'L745-1',
    kind: 'kept',
    rule: 'Obstructing customs searches in Saint-Pierre-et-Miquelon',
    where: 'Customs code, L. 745-1 editing L. 513-18',
    year: '2026',
    quotes: [
      {
        label: 'Find, in force since 1 May 2026 and again from 1 January 2027',
        text: '[-L. 513-12-] à L. 513-21',
        fr: true,
      },
      {
        label: 'Replace',
        text: 'L. 513-1 à L. 513-9 et L. 513-12 à L. 513-21',
        fr: true,
      },
      {
        label: 'L. 513-18 since 1 May 2026',
        text: '… une infraction mentionnée aux articles {+L. 513-1+} à L. 513-21, L. 542-1, L. 542-2 et L. 542-5…',
        fr: true,
      },
    ],
    note: 'Saint-Pierre-et-Miquelon applies this part of the code except L. 513-10 and L. 513-11, and the edit is meant to leave them out. The national range already starts at L. 513-1, so the edit finds nothing.',
    links: [
      { label: 'L. 745-1', id: 'LEGIARTI000053807800' },
      { label: 'L. 745-1, 2027', id: 'LEGIARTI000053861624' },
      { label: 'L. 513-18', id: 'LEGIARTI000053806901' },
    ],
  },
  {
    key: 'L513-1',
    kind: 'kept',
    rule: 'Inspections of municipal police in New Caledonia',
    where: 'Internal security code, L. 546-1 editing L. 513-1',
    year: '2021',
    quotes: [
      {
        label:
          'Delete, in force since 27 May 2021 and again from 1 January 2029',
        text: '[-et après avis de la commission consultative des polices municipales,-]',
        fr: true,
      },
      {
        label: 'L. 513-1 since 27 May 2021',
        text: '… Il en fixe les modalités {+après consultation du maire+} ou, le cas échéant, après consultation du président de l’établissement public de coopération intercommunale et de chacun des maires concernés…',
        fr: true,
      },
    ],
    note: 'The same 2021 law changed both articles. The national one lost the words that New Caledonia’s still deletes.',
    links: [
      { label: 'L. 546-1', id: 'LEGIARTI000043541254' },
      { label: 'L. 546-1, 2029', id: 'LEGIARTI000052851658' },
      { label: 'L. 513-1', id: 'LEGIARTI000043534540' },
    ],
  },
  {
    key: 'L7232-1-1',
    kind: 'kept',
    rule: 'Declaring a home-services business',
    where: 'Labour code, L. 7232-1-1 citing L. 7233-3',
    year: '2025',
    quotes: [
      {
        label: 'L. 7232-1-1 from 1 January 2027',
        text: '… toute personne morale ou entreprise individuelle qui souhaite bénéficier du 2° de l’article L. 7233-2 et de l’article [-L. 7233-3-] déclare son activité…',
        fr: true,
      },
      { label: 'L. 7233-3', text: 'Repealed on 1 January 2011.' },
    ],
    note: 'The version in force since 2025 cites it too. The 2027 rewrite narrows the first reference and keeps the second.',
    links: [
      { label: 'L. 7232-1-1', id: 'LEGIARTI000048844005' },
      { label: 'L. 7232-1-1, 2027', id: 'LEGIARTI000053151864' },
      { label: 'L. 7233-3', id: 'LEGIARTI000022517765' },
    ],
  },
  {
    key: '1649-quater-0-B-bis',
    kind: 'kept',
    rule: 'Taxing goods linked to trafficking offences',
    where: 'General tax code, 1649 quater-0 B bis citing article 1810',
    year: '2026',
    quotes: [
      {
        label: '1649 quater-0 B bis, today and from 1 January 2029',
        text: 'd) Délits prévus, en matière de tabacs, à l’article L. 3515-6-12 du code de la santé publique et, en matière d’alcools, aux articles L. 3351-12 et L. 3351-13 du même code, à l’article [-1810-] du code général des impôts…',
        fr: true,
      },
      { label: 'Article 1810', text: 'Repealed on 1 May 2026.' },
    ],
    note: 'The 2029 version updates every reference to the code of criminal procedure and keeps article 1810.',
    links: [
      { label: '1649 quater-0 B bis', id: 'LEGIARTI000048638140' },
      { label: '2029', id: 'LEGIARTI000053903698' },
      { label: 'Article 1810', id: 'LEGIARTI000048639264' },
    ],
  },
  {
    key: 'L671-17',
    kind: 'kept',
    rule: 'Planting vines without rights',
    where: 'Rural code, L. 671-17 citing L. 665-4',
    year: '2026',
    quotes: [
      {
        label: 'L. 671-17 from 1 January 2029',
        text: '… selon les procédures prévues par le code des douanes pour les contributions douanières sans préjudice de la mise en œuvre des dispositions de l’article [-L. 665-4-].',
        fr: true,
      },
      { label: 'L. 665-4', text: 'Repealed on 1 May 2026.' },
    ],
    note: 'The versions due in 2027 and 2029 both keep the reference. The 2029 one updates « contributions indirectes » to « contributions douanières » in the same sentence.',
    links: [
      { label: 'L. 671-17', id: 'LEGIARTI000031283586' },
      { label: 'L. 671-17, 2029', id: 'LEGIARTI000054606270' },
      { label: 'L. 665-4', id: 'LEGIARTI000048654744' },
    ],
  },
  {
    key: 'L112-22-7',
    kind: 'kept',
    rule: 'Judges standing down in military courts',
    where: 'Code of military justice, L. 112-22-7 citing L. 111-15',
    year: '2012',
    quotes: [
      {
        label: 'L. 112-22-7, since 2012 and from 1 January 2029',
        text: 'Tout président ou juge qui estime se trouver dans l’un des cas prévus à l’article [-L. 111-15-] est tenu de le déclarer à la juridiction dans laquelle il est appelé à siéger…',
        fr: true,
      },
      { label: 'L. 111-15', text: 'Moved on 1 January 2012.' },
    ],
    note: 'The article took effect the day L. 111-15 moved, and its rewrite for 2029 keeps the old number.',
    links: [
      { label: 'L. 112-22-7', id: 'LEGIARTI000024969771' },
      { label: 'L. 112-22-7, 2029', id: 'LEGIARTI000052846708' },
      { label: 'L. 111-15', id: 'LEGIARTI000006573300' },
    ],
  },

  // Statute repealed in 2026
  {
    key: 'R6227-8',
    kind: 'orphan',
    rule: 'A fine for employers of apprentices',
    where: 'Labour code, R. 6227-8 citing L. 6223-1',
    year: '2026',
    quotes: [
      {
        label: 'R. 6227-8',
        text: 'Le fait, pour l’employeur, de méconnaître les dispositions de l’article [-L. 6223-1-], est puni de l’amende prévue pour les contraventions de la cinquième classe.',
        fr: true,
      },
      { label: 'L. 6223-1', text: law2026 },
    ],
    note: 'The fine punishes a breach of an article that no longer exists, so it can no longer be applied.',
    links: [{ label: 'R. 6227-8', id: 'LEGIARTI000025684856' }],
  },
  {
    key: 'R6226-5',
    kind: 'orphan',
    rule: 'Apprentice supervisors in temporary-work agencies',
    where: 'Labour code, R. 6226-5 citing L. 6223-1',
    year: '2026',
    quotes: [
      {
        label: 'R. 6226-5',
        text: 'Est réputée remplir la condition de compétence professionnelle exigée, en application de l’article [-L. 6223-1-], d’un maître d’apprentissage nommé dans une entreprise de travail temporaire une personne justifiant d’une expérience professionnelle minimale de deux années…',
        fr: true,
      },
      { label: 'L. 6223-1', text: law2026 },
    ],
    links: [{ label: 'R. 6226-5', id: 'LEGIARTI000025686739' }],
  },
  {
    key: 'R310-5',
    kind: 'orphan',
    rule: 'Length of a closing-down sale',
    where: 'Commercial code, R. 310-5 citing L. 310-1',
    year: '2026',
    quotes: [
      {
        label: 'R. 310-5',
        text: 'La durée maximale de la vente en liquidation fixée à deux mois par l’article [-L. 310-1-] est réduite à quinze jours en cas de suspension saisonnière de l’activité du déclarant.',
        fr: true,
      },
      { label: 'L. 310-1', text: law2026 },
    ],
    note: 'The decree shortens a two-month limit that the law no longer sets.',
    links: [{ label: 'R. 310-5', id: 'LEGIARTI000006265698' }],
  },
  {
    key: 'R310-6',
    kind: 'orphan',
    rule: 'Postponing a closing-down sale',
    where: 'Commercial code, R. 310-6, under L. 310-1',
    year: '2026',
    quotes: [
      {
        label: 'R. 310-6',
        text: 'Le report de la date de la vente en liquidation indiquée dans la déclaration mentionnée à l’article R. 310-2 fait l’objet d’une information préalable du maire…',
        fr: true,
      },
      { label: 'L. 310-1', text: law2026 },
    ],
    links: [{ label: 'R. 310-6', id: 'LEGIARTI000029044025' }],
  },
  {
    key: 'R212-1',
    kind: 'orphan',
    rule: 'A joint commission on performers’ rights',
    where: 'Intellectual property code, R. 212-1 citing L. 212-9',
    year: '2026',
    quotes: [
      {
        label: 'R. 212-1',
        text: 'La commission prévue à l’article [-L. 212-9-] siège soit en formation plénière, soit en formations spécialisées dans un ou plusieurs secteurs d’activité…',
        fr: true,
      },
      { label: 'L. 212-9', text: law2026 },
    ],
    links: [{ label: 'R. 212-1', id: 'LEGIARTI000006279915' }],
  },
  {
    key: 'D120-2',
    kind: 'orphan',
    rule: 'Who sits on the Conseil stratégique de la recherche',
    where: 'Research code, D. 120-2 citing L. 120-1',
    year: '2026',
    quotes: [
      {
        label: 'D. 120-2',
        text: 'Le Conseil stratégique de la recherche comprend de seize à vingt-six membres qui, outre un député et un sénateur désignés dans les conditions prévues par l’article [-L. 120-1-]…',
        fr: true,
      },
      { label: 'L. 120-1', text: law2026 },
    ],
    links: [{ label: 'D. 120-2', id: 'LEGIARTI000048769906' }],
  },
  {
    key: 'R329-2',
    kind: 'orphan',
    rule: 'The research agency’s yearly report',
    where: 'Research code, R. 329-2 citing L. 120-1',
    year: '2026',
    quotes: [
      {
        label: 'R. 329-2',
        text: '… un rapport annuel d’exécution de son plan d’action qui est présenté au Conseil stratégique de la recherche mentionné à l’article [-L. 120-1-].',
        fr: true,
      },
      { label: 'L. 120-1', text: law2026 },
    ],
    note: 'The Agence nationale de la recherche still presents its report to a council the law has abolished.',
    links: [{ label: 'R. 329-2', id: 'LEGIARTI000048770690' }],
  },
  {
    key: 'D6441-5',
    kind: 'orphan',
    rule: 'Who sits on the Conseil supérieur de l’aviation civile',
    where: 'Transport code, D. 6441-5 citing L. 6441-1',
    year: '2026',
    quotes: [
      {
        label: 'D. 6441-5',
        text: 'Le Conseil supérieur de l’aviation civile comprend, outre son président, les parlementaires prévus par l’article [-L. 6441-1-]…',
        fr: true,
      },
      { label: 'L. 6441-1', text: law2026 },
    ],
    links: [{ label: 'D. 6441-5', id: 'LEGIARTI000048324698' }],
  },
  {
    key: 'D6441-6',
    kind: 'orphan',
    rule: 'Terms of office on the same council',
    where: 'Transport code, D. 6441-6 citing L. 6441-1',
    year: '2026',
    quotes: [
      {
        label: 'D. 6441-6',
        text: 'Les parlementaires et les élus mentionnés respectivement à l’article [-L. 6441-1-] et aux 1° et 2° de l’article D. 6441-5 sont désignés membres du Conseil supérieur de l’aviation civile…',
        fr: true,
      },
      { label: 'L. 6441-1', text: law2026 },
    ],
    links: [{ label: 'D. 6441-6', id: 'LEGIARTI000048324700' }],
  },
  {
    key: 'D4261-2',
    kind: 'orphan',
    rule: 'Who sits on the Conseil supérieur de la réserve militaire',
    where: 'Defence code, D. 4261-2 citing L. 4261-1',
    year: '2026',
    quotes: [
      {
        label: 'D. 4261-2',
        text: 'Le Conseil supérieur de la réserve militaire est présidé par le ministre de la défense ou son représentant. Il comprend, outre le député et le sénateur prévus à l’article [-L. 4261-1-]…',
        fr: true,
      },
      { label: 'L. 4261-1', text: law2026 },
    ],
    links: [{ label: 'D. 4261-2', id: 'LEGIARTI000043824306' }],
  },
  {
    key: 'D112-1-12',
    kind: 'orphan',
    rule: 'The observatory of farmland and natural areas',
    where: 'Rural code, D. 112-1-12 citing L. 112-1',
    year: '2026',
    quotes: [
      {
        label: 'D. 112-1-12',
        text: 'L’observatoire des espaces naturels, agricoles et forestiers, placé auprès du ministre chargé de l’agriculture, exerce les missions énumérées à l’article [-L. 112-1-]…',
        fr: true,
      },
      { label: 'L. 112-1', text: law2026 },
    ],
    links: [{ label: 'D. 112-1-12', id: 'LEGIARTI000030817272' }],
  },
  {
    key: 'D312-7',
    kind: 'orphan',
    rule: 'The council for arts education',
    where: 'Education code, D. 312-7 citing L. 312-8',
    year: '2026',
    quotes: [
      {
        label: 'D. 312-7',
        text: 'Dans le cadre du rapport annuel mentionné à l’article [-L. 312-8-], il rend un avis chaque année sur le bilan des politiques d’éducation artistique et culturelle…',
        fr: true,
      },
      { label: 'L. 312-8', text: law2026 },
    ],
    links: [{ label: 'D. 312-7', id: 'LEGIARTI000027911624' }],
  },
  {
    key: 'R135-6',
    kind: 'orphan',
    rule: 'The supervisory committee of the old-age solidarity fund',
    where: 'Social security code, R. 135-6, under L. 135-1',
    year: '2026',
    quotes: [
      {
        label: 'R. 135-6',
        text: 'Le conseil d’administration est assisté par un comité de surveillance dont les membres sont désignés pour une durée de trois ans renouvelable…',
        fr: true,
      },
      { label: 'L. 135-1', text: fsv },
    ],
    note: 'The fund’s rights and duties passed to the national old-age insurance fund on 1 January 2026. Its chapter of decrees is still in force.',
    links: [{ label: 'R. 135-6', id: 'LEGIARTI000038789272' }],
  },
  {
    key: 'D135-3',
    kind: 'orphan',
    rule: 'Splitting the same fund’s running costs',
    where: 'Social security code, D. 135-3 citing L. 135-2',
    year: '2026',
    quotes: [
      {
        label: 'D. 135-3',
        text: 'Le montant des frais de gestion mentionné au IV de l’article [-L. 135-2-] est réparti entre les trois sections mentionnées au même article…',
        fr: true,
      },
      { label: 'L. 135-2', text: fsv },
    ],
    links: [{ label: 'D. 135-3', id: 'LEGIARTI000033107932' }],
  },
  {
    key: 'R135-15-1',
    kind: 'orphan',
    rule: 'Pension contributions for civilian volunteers',
    where: 'Social security code, R. 135-15-1 citing L. 135-2',
    year: '2026',
    quotes: [
      {
        label: 'R. 135-15-1',
        text: 'Le versement forfaitaire résultant de l’application du 5° de l’article [-L. 135-2-] est égal au produit…',
        fr: true,
      },
      { label: 'L. 135-2', text: fsv },
    ],
    links: [{ label: 'R. 135-15-1', id: 'LEGIARTI000043495346' }],
  },
  {
    key: 'D815-14',
    kind: 'orphan',
    rule: 'Funding of the minimum old-age allowance',
    where: 'Social security code, D. 815-14 citing L. 135-1',
    year: '2026',
    quotes: [
      {
        label: 'D. 815-14',
        text: 'Les recettes du service de l’allocation de solidarité aux personnes âgées sont les suivantes : 1° Les remboursements et subventions du fonds institué par l’article [-L. 135-1-]…',
        fr: true,
      },
      { label: 'L. 135-1', text: fsv },
    ],
    note: 'The allowance is now funded by the old-age branch, under L. 222-2-1.',
    links: [{ label: 'D. 815-14', id: 'LEGIARTI000040340086' }],
  },
  {
    key: 'R*112-2',
    kind: 'orphan',
    rule: 'Defence and citizenship day for young people who can renounce French nationality',
    where: 'National service code, R*112-2 citing L. 114-4',
    year: '2026',
    quotes: [
      {
        label: 'R*112-2',
        text: 'Les personnes qui, en vertu des lois sur la nationalité, n’ont pas exercé leur droit de décliner ou de répudier la nationalité française reçoivent leur convocation dans les conditions fixées par l’article [-L. 114-4-]…',
        fr: true,
      },
      {
        label: 'L. 114-4',
        text: 'Repealed on 19 August 2026 by law n° 2026-791 of 16 August 2026, art. 38.',
      },
    ],
    links: [{ label: 'R*112-2', id: 'LEGIARTI000024438988' }],
  },
  {
    key: 'D126-1',
    kind: 'orphan',
    rule: 'Insurance for mayors’ legal protection in New Caledonia',
    where: 'Code of the communes of New Caledonia, D. 126-1 citing L. 127-4',
    year: '2026',
    quotes: [
      {
        label: 'D. 126-1',
        text: 'Pour l’application du deuxième alinéa de l’article [-L. 127-4-] du présent code, le barème déterminant le montant de la compensation par l’Etat du coût pour la commune de la souscription des contrats mentionnés au même article…',
        fr: true,
      },
      {
        label: 'L. 127-4',
        text: 'Repealed on 21 June 2026 by ordinance n° 2026-468 of 10 June 2026, art. 27.',
      },
    ],
    note: 'The insurance duty now sits in L. 127-1 and L. 127-2, with the compensation under L. 235-4.',
    links: [{ label: 'D. 126-1', id: 'LEGIARTI000047535151' }],
  },
  {
    key: 'D6261-17',
    kind: 'orphan',
    rule: 'Certified accounts of bodies funded by Saint-Barthélemy',
    where: 'Local authorities code, D. 6261-17 citing L. 2313-1-1',
    year: '2026',
    quotes: [
      {
        label: 'D. 6261-17',
        text: 'Les comptes certifiés mentionnés à l’article [-L. 2313-1-1-] le sont par un commissaire aux comptes pour les organismes soumis à l’obligation de certification des comptes…',
        fr: true,
      },
      { label: 'L. 2313-1-1', text: accounts2026 },
    ],
    note: 'The national rule moved to L. 1612-36 and R. 1612-60.',
    links: [{ label: 'D. 6261-17', id: 'LEGIARTI000017887775' }],
  },
  {
    key: 'D6361-17',
    kind: 'orphan',
    rule: 'Certified accounts of bodies funded by Saint-Martin',
    where: 'Local authorities code, D. 6361-17 citing L. 2313-1-1',
    year: '2026',
    quotes: [
      {
        label: 'D. 6361-17',
        text: 'Les comptes certifiés mentionnés à l’article [-L. 2313-1-1-] le sont par un commissaire aux comptes pour les organismes soumis à l’obligation de certification des comptes…',
        fr: true,
      },
      { label: 'L. 2313-1-1', text: accounts2026 },
    ],
    links: [{ label: 'D. 6361-17', id: 'LEGIARTI000017887350' }],
  },
]
