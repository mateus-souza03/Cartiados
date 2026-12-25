import { getPifeRanking } from '../utils/pifeScoring';
import { formatSignedMoney } from '../utils/money';

const MEDALS = { 1: '🥇', 2: '🥈', 3: '🥉' };

function balanceClass(cents) {
  if (cents === 0) return '';
  return cents > 0 ? 'row-success' : 'row-fail';
}

export default function PifeScoreBoard({ game }) {
  const ranking = getPifeRanking(game.players, game.history);
  const started = game.history.length > 0;

  return (
    <section className="scoreboard">
      <h2 className="section-title">Placar</h2>
      <ol className="scoreboard-list">
        {ranking.map((p) => (
          <li key={p.id} className={`scoreboard-item ${started && p.position === 1 ? 'scoreboard-leader' : ''}`}>
            <span className="scoreboard-rank">{started ? (MEDALS[p.position] ?? `${p.position}º`) : '–'}</span>
            <span className="scoreboard-name">{p.name}</span>
            <span className="pife-score">
              <span className="scoreboard-score">
                {p.wins} {p.wins === 1 ? 'vitória' : 'vitórias'}
              </span>
              {game.betting && (
                <span className={`pife-balance ${balanceClass(p.balanceCents)}`}>
                  {formatSignedMoney(p.balanceCents)}
                </span>
              )}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
