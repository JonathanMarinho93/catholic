export const STORAGE_KEY = 'catholic_exam_selections';

export const sins = [
  {
    category: 'Pensamentos',
    items: ['Inveja', 'Orgulho', 'Murmuração', 'Desejo de vingança'],
  },
  {
    category: 'Palavras',
    items: ['Mentira', 'Fofoca', 'Maledicência', 'Palavras duras'],
  },
  {
    category: 'Ações',
    items: ['Desobediência', 'Falta de caridade', 'Negligência com o próximo', 'Indiferença'],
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
