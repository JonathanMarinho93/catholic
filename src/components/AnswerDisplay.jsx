export default function AnswerDisplay({ answer, isLoading }) {
  return (
    <section className="card card--answer">
      <h2>Resposta</h2>
      {isLoading ? (
        <p className="answer__text">Aguarde um momento enquanto reflito na Palavra...</p>
      ) : (
        <p className="answer__text">{answer || 'Faça uma pergunta para receber uma resposta acolhedora e inspiradora.'}</p>
      )}
    </section>
  );
}
