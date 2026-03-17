import { sins, loadSelections, saveSelections } from './sins.js';

const tabs = document.querySelectorAll('[data-page]');
const pages = {
  home: document.getElementById('homePage'),
  exam: document.getElementById('examPage'),
};

const questionEl = document.getElementById('question');
const askButton = document.getElementById('askButton');
const answerText = document.getElementById('answerText');
const examList = document.getElementById('examList');
const selectedCount = document.getElementById('selectedCount');
const clearSelectionButton = document.getElementById('clearSelection');

let selections = loadSelections();

function setPage(pageKey) {
  Object.keys(pages).forEach((key) => {
    pages[key].classList.toggle('hidden', key !== pageKey);
  });
  tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.page === pageKey));

  const headerText = pageKey === 'home'
    ? 'Faça uma pergunta sobre a vida e receba uma resposta inspirada na Bíblia e nos santos.'
    : 'Selecione os pecados que deseja refletir no seu exame de consciência.';

  document.querySelector('.app__header p').textContent = headerText;
}

function updateSelectedCount() {
  selectedCount.textContent = String(selections.size);
}

function buildExamList() {
  examList.innerHTML = '';

  sins.forEach((group) => {
    const groupEl = document.createElement('div');
    groupEl.className = 'sin-group';

    const title = document.createElement('h3');
    title.textContent = group.category;
    groupEl.appendChild(title);

    const list = document.createElement('ul');
    list.className = 'sin-list';

    group.items.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'sin-item';
      li.textContent = item;
      li.dataset.sin = item;

      if (selections.has(item)) {
        li.classList.add('selected');
      }

      li.addEventListener('click', () => {
        const isSelected = li.classList.toggle('selected');
        if (isSelected) {
          selections.add(item);
        } else {
          selections.delete(item);
        }
        updateSelectedCount();
        saveSelections(selections);
      });

      list.appendChild(li);
    });

    groupEl.appendChild(list);
    examList.appendChild(groupEl);
  });
}

function resetSelections() {
  selections = new Set();
  saveSelections(selections);
  buildExamList();
  updateSelectedCount();
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => setPage(tab.dataset.page));
});

askButton.addEventListener('click', async () => {
  const question = questionEl.value.trim();
  if (!question) {
    answerText.textContent = 'Por favor, digite uma pergunta antes de perguntar.';
    return;
  }

  askButton.disabled = true;
  answerText.textContent = 'Aguarde um momento enquanto reflito na Palavra...';

  try {
    const response = await fetch('/perguntar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    });

    const data = await response.json();

    if (!response.ok) {
      answerText.textContent = data?.error || 'Não foi possível obter resposta da IA.';
    } else {
      answerText.textContent = data.answer || 'Desculpe, não consegui gerar uma resposta.';
    }
  } catch (error) {
    answerText.textContent =
      'Erro ao conectar com o servidor. Verifique se o backend está rodando.';
  } finally {
    askButton.disabled = false;
  }
});

clearSelectionButton.addEventListener('click', resetSelections);

setPage('home');
buildExamList();
updateSelectedCount();
