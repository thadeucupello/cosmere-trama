import { Link } from 'react-router-dom';

/** Convite para o teste, ao lado do título das rotas. */
export default function QuizInvite() {
  return (
    <p className="quiz-invite">
      <span>Na dúvida? Responda a três perguntas.</span>
      <Link className="btn btn--line" to="/proximo-livro">Qual é o seu próximo livro?</Link>
    </p>
  );
}
