const examples = [
  {
    matcher: /amor|amar|amor de deus|deus me ama/i,
    answer:
      'Deus nos ama profundamente. "Deus é amor" (1 João 4:8). Confie que Ele caminha com você e cuida de cada passo da sua jornada.',
  },
  {
    matcher: /força|fortaleza|coragem/i,
    answer:
      'Quando nos sentimos fracos, podemos nos apoiar em Deus. "Tudo posso naquele que me fortalece" (Filipenses 4:13). Peça luz e forças ao Senhor em oração.',
  },
  {
    matcher: /perdão|errar|pecado/i,
    answer:
      'O perdão é uma fonte de liberdade. Jesus nos convida: "Perdoa‑nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido" (Mateus 6:12). Abra o coração e deixe a misericórdia agir.',
  },
  {
    matcher: /alegria|felicidade/i,
    answer:
      'A alegria verdadeira vem de viver o Evangelho. São Francisco de Assis dizia que a verdadeira paz nasce no coração que ama e serve com simplicidade.',
  },
];

function getLocalAnswer(question) {
  const found = examples.find((item) => item.matcher.test(question));
  if (found) {
    return found.answer;
  }

  return (
    'Obrigado por sua pergunta. Às vezes é difícil encontrar palavras, ' +
    'mas lembre-se de que Deus está sempre ao seu lado. ' +
    'Reze com simplicidade, leia as Escrituras e busque a orientação de um sacerdote ou de um acompanhante espiritual.'
  );
}

export async function getBiblicalAnswer(question) {
  try {
    const response = await fetch('/perguntar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    });

    const data = await response.json();

    if (response.ok && typeof data?.answer === 'string' && data.answer.trim()) {
      return data.answer.trim();
    }
  } catch {
    // Ignorar e usar resposta local como fallback
  }

  const fallback = getLocalAnswer(question);
  return `${fallback}\n\n(Respostas locais usadas — configure OPENAI_API_KEY para obter respostas geradas por IA.)`;
}
