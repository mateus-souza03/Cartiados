import { getWinner } from '../utils/gameRules';
import Fireworks from './Fireworks';

export default function GameSummary({ game, onPlayAgain, onNewGame }) {
  const winner = getWinner(game);

  return (
    <div className="game-over">
      <Fireworks />
      <h1>Fim de jogo</h1>
      <div className="winner-spotlight">
        <div className="trophy">🏆</div>
        <p className="winner-label">Vencedor</p>
        <p className="winner-name">{winner?.name}</p>
      </div>

      <div className="game-over-actions">
        <button type="button" className="btn btn-primary btn-block" onClick={onPlayAgain}>
          Jogar novamente com os mesmos jogadores
        </button>
        <p className="section-hint">🃏 {winner?.name} começa como pé e dá as cartas.</p>
        <button type="button" className="btn btn-secondary btn-block" onClick={onNewGame}>
          Nova partida
        </button>
      </div>
    </div>
  );
}
