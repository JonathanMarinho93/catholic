export default function QuestionForm({ question, onChange, onAsk, isLoading }) {
  return (
    <section className="card">
      <label className="label" htmlFor="question">
        Pergunta
      </label>
      <textarea
        id="question"
        value={question}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Digite aqui sua pergunta..."
        rows={3}
        disabled={isLoading}
      />

      <button type="button" onClick={onAsk} disabled={isLoading}>
        {isLoading ? 'Pensando...' : 'Perguntar'}
      </button>
    </section>
  );
}
