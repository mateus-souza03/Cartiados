import Fireworks from '../components/Fireworks';
import PifeScoreBoard from '../components/PifeScoreBoard';
import BetDebts from '../components/BetDebts';
import PifeHistory from '../components/PifeHistory';
import { getPifeLeaders } from '../utils/pifeScoring';

export default function PifeGameOver({ game, onPlayAgain, onNewGame, onResume }) {
  const leaders = getPifeLeaders(game.players, game.history);

  return (
    <div className="game-over-page">
      <div className="game-over">
        <Fireworks />
        <h1>Fim de jogo</h1>
        <div className="winner-spotlight">
          <div className="trophy">🏆</div>
          <p className="winner-label">{leaders.length > 1 ? 'Empate' : 'Vencedor'}</p>
          <p className="winner-name">{leaders.map((p) => p.name).join(' e ')}</p>
        </div>
      </div>

      {game.betting && <BetDebts players={game.players} bets={game.history} />}
      <PifeScoreBoard game={game} />
      <PifeHistory game={game} />

      <div className="game-over-actions">
        <button type="button" className="btn btn-primary btn-block" onClick={onPlayAgain}>
          Jogar novamente
        </button>
        <p className="section-hint">
          🃏 Mesmos jogadores, {leaders[0].name} começa como pé.
          {game.betting && ' As contas são zeradas: acertem antes.'}
        </p>
        <button type="button" className="btn btn-secondary btn-block" onClick={onResume}>
          Voltar para a partida
        </button>
        <button type="button" className="btn btn-ghost btn-block" onClick={onNewGame}>
          Nova partida
        </button>
      </div>
    </div>
  );
}
