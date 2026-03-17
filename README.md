# Catholic (Web)

Aplicação web simples feita em **React** para responder perguntas com base em ensinamentos católicos e na Bíblia. O projeto é local e simula respostas com tom acolhedor e inspirador.

## Executando localmente

1. Abra um terminal e vá para a pasta do projeto:

```bash
cd c:\Users\jonat\OneDrive\catholic
```

2. Instale as dependências:

```bash
npm install
```

3. Configure sua chave de API do OpenAI (no mesmo diretório do projeto):

```bash
echo OPENAI_API_KEY="sua_chave_aqui" > .env
```

4. Inicie o servidor (backend + frontend juntos):

```bash
npm start
```

5. Abra no navegador:

```
http://localhost:3000
```

> ⚠️ Se não quiser usar a API de IA (por exemplo, sem chave), o servidor ainda vai iniciar, mas a versão local fornecerá respostas mais simples através da mesma rota `/perguntar`.

## Estrutura inicial

- `src/App.jsx` – Tela principal.
- `src/components/QuestionForm.jsx` – Formulário de pergunta.
- `src/components/AnswerDisplay.jsx` – Exibe a resposta.
- `src/services/answerService.js` – Lógica de geração de respostas (simulada).
- `src/styles.css` – Estilos básicos com cores branco/bege/dourado.

## Próximos passos possíveis

- Adicionar histórico de perguntas e respostas.
- Melhorar o design e acessibilidade.
- Refinar os prompts usados para gerar respostas mais profundas e personalizadas.
