import { useState } from 'react';
import { formatMoney } from '../utils/money';

export default function PifeHistory({ game }) {
  const [open, setOpen] = useState(false);

  if (!game.history.length) return null;

  const names = Object.fromEntries(game.players.map((p) => [p.id, p.name]));

  return (
    <section className="history">
      <button type="button" className="history-toggle" onClick={() => setOpen((o) => !o)}>
        Histórico da partida {open ? '▲' : '▼'}
      </button>

      {open && (
        <div className="history-round">
          {[...game.history].reverse().map((entry) => (
            <div key={entry.round} className="history-entry pife-history-entry">
              <span>Rodada {entry.round}</span>
              <strong>🏆 {names[entry.winnerId]}</strong>
              {game.betting && <span className="history-entry-result">valia {formatMoney(entry.stakeCents)}</span>}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
