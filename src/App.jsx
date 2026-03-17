import { useState } from 'react';
import QuestionForm from './components/QuestionForm';
import AnswerDisplay from './components/AnswerDisplay';
import { getBiblicalAnswer } from './services/answerService';

export default function App() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAsk = async () => {
    const trimmed = question.trim();
    if (!trimmed) {
      setAnswer('Por favor, digite uma pergunta antes de perguntar.');
      return;
    }

    setIsLoading(true);
    const response = await getBiblicalAnswer(trimmed);
    setAnswer(response);
    setIsLoading(false);
  };

  return (
    <div className="app">
      <header className="app__header">
        <h1>Catholic</h1>
        <p>Faça uma pergunta sobre a vida e receba uma resposta inspirada na Bíblia e nos santos.</p>
      </header>

      <main className="app__main">
        <QuestionForm
          question={question}
          onChange={setQuestion}
          onAsk={handleAsk}
          isLoading={isLoading}
        />

        <AnswerDisplay answer={answer} isLoading={isLoading} />
      </main>

      <footer className="app__footer">
        <small>Respostas geradas localmente com base em ensinamentos católicos.</small>
      </footer>
    </div>
  );
}
