export const STORAGE_KEY = 'catholic_exam_selections';

export const sins = [
  {
    category: 'Pensamentos',
    items: [
      'Inveja',
      'Orgulho',
      'Murmuração',
      'Desejo de vingança',
      'Vaidade',
      'Desespero',
      'Planejar o mal para outro',
      'Resistir à graça',
    ],
  },
  {
    category: 'Palavras',
    items: [
      'Mentira',
      'Fofoca',
      'Maledicência',
      'Palavras duras',
      'Jurar em falso',
      'Calúnia',
      'Conversas obscenas',
      'Proferir maldições',
    ],
  },
  {
    category: 'Ações',
    items: [
      'Desobediência',
      'Falta de caridade',
      'Negligência com o próximo',
      'Indiferença',
      'Roubo',
      'Adultério',
      'Imoralidade',
      'Omissão do bem',
    ],
  },
];

export function loadSelections() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed);
  } catch {
    return new Set();
  }
}

export function saveSelections(selectedSet) {
  const arr = Array.from(selectedSet);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}
