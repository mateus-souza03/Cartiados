import GameSummary from '../components/GameSummary';
import BetDebts from '../components/BetDebts';
import RoundHistory from '../components/RoundHistory';
import { getWinner } from '../utils/gameRules';

export default function GameOver({ game, onPlayAgain, onNewGame }) {
  return (
    <div className="game-over-page">
      <GameSummary game={game} onPlayAgain={onPlayAgain} onNewGame={onNewGame} />
      {game.betting && (
        <BetDebts
          players={game.players}
          bets={[{ winnerId: getWinner(game).id, stakeCents: game.stakeCents }]}
        />
      )}
      <RoundHistory history={game.history} />
    </div>
  );
}
