import { useState } from 'react';
import GameHeader from '../components/GameHeader';
import BetStake from '../components/BetStake';
import PifeRoundInput from '../components/PifeRoundInput';
import PifeScoreBoard from '../components/PifeScoreBoard';
import BetDebts from '../components/BetDebts';
import PifeHistory from '../components/PifeHistory';
import { formatMoney } from '../utils/money';
import { getPifePlayOrder } from '../utils/pifeScoring';

export default function PifeGame({ game, actions, theme, onToggleTheme, onViewFinalResult, onNewGame }) {
  const [confirmUndo, setConfirmUndo] = useState(false);
  const hasRounds = game.history.length > 0;
  const playOrder = getPifePlayOrder(game.players, game.round);

  const handleUndoConfirm = () => {
    actions.undoLastRound();
    setConfirmUndo(false);
  };

  const handleFinish = () => {
    actions.finishPife();
    onViewFinalResult();
  };

  return (
    <div className="game-page">
      <GameHeader
        round={game.round}
        gameType={game.gameType}
        dealerName={playOrder[playOrder.length - 1].name}
        starterName={playOrder[0].name}
        theme={theme}
        onToggleTheme={onToggleTheme}
        onUndo={() => setConfirmUndo(true)}
        canUndo={hasRounds}
        onNewGame={onNewGame}
        title="Cartiado"
      />

      {confirmUndo && (
        <div className="confirm-banner">
          <p>Tem certeza que deseja desfazer a última rodada?</p>
          <div className="confirm-actions">
            <button type="button" className="btn btn-danger" onClick={handleUndoConfirm}>
              Sim, desfazer
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmUndo(false)}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      {game.betting && (
        <BetStake
          stakeCents={game.stakeCents}
          label={`Valendo ${formatMoney(game.stakeCents)} por jogador`}
          editLabel="Novo valor por rodada (R$)"
          editHint="Vale desta rodada em diante. As anteriores não mudam."
          onChange={actions.updateStake}
        />
      )}

      <PifeRoundInput
        key={game.round}
        players={playOrder}
        winnerId={game.winnerId}
        onSelectWinner={actions.setWinner}
        onFinalize={actions.finalizePifeRound}
        onReorder={actions.reorderPlayers}
      />

      <PifeScoreBoard game={game} />
      {game.betting && <BetDebts players={game.players} bets={game.history} />}
      <PifeHistory game={game} />

      {hasRounds && (
        <button type="button" className="btn btn-secondary btn-block" onClick={handleFinish}>
          🏁 Encerrar partida
        </button>
      )}
    </div>
  );
}
