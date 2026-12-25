import GameSummary from '../components/GameSummary';
import CachetaDebts from '../components/CachetaDebts';
import RoundHistory from '../components/RoundHistory';

export default function GameOver({ game, onPlayAgain, onNewGame }) {
  return (
    <div className="game-over-page">
      <GameSummary game={game} onPlayAgain={onPlayAgain} onNewGame={onNewGame} />
      <CachetaDebts game={game} />
      <RoundHistory history={game.history} />
    </div>
  );
}
