import { getCachetaBets } from '../utils/betting';
import BetDebts from './BetDebts';

/** Dívidas acumuladas das partidas já decididas; não aparece antes da primeira. */
export default function CachetaDebts({ game }) {
  const bets = getCachetaBets(game);

  if (!bets.length) return null;

  return (
    <BetDebts
      players={game.players}
      bets={bets}
      note={bets.length > 1 ? `Soma de ${bets.length} partidas, já abatida entre cada dupla.` : 'Soma de 1 partida.'}
    />
  );
}
