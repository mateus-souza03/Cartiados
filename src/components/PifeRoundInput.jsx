import { useState } from 'react';
import { useDragReorder } from '../hooks/useDragReorder';
import DragHandle from './DragHandle';

export default function PifeRoundInput({ players, winnerId, onSelectWinner, onFinalize, onReorder }) {
  const [error, setError] = useState('');
  // A lista já vem na ordem de jogo: o primeiro começa e o último é o pé.
  const { items: seatList, positionOf, draggingId, handleProps, itemRef } = useDragReorder(players, onReorder);
  const winner = players.find((p) => p.id === winnerId);

  const handleFinalize = () => {
    if (!winner) {
      setError('Toque em quem bateu a rodada.');
      return;
    }
    onFinalize();
  };

  return (
    <section className="round-step">
      <h2 className="section-title">Quem bateu?</h2>
      <p className="section-subtitle">Toque no jogador que bateu a rodada.</p>

      <div className="choice-list" role="radiogroup" aria-label="Quem bateu">
        {seatList.map((p, i) => {
          const selected = p.id === winnerId;
          return (
            <div
              key={p.id}
              ref={itemRef(p.id)}
              className={`choice-row-wrap ${draggingId === p.id ? 'card-dragging' : ''}`}
            >
              <button
                type="button"
                role="radio"
                aria-checked={selected}
                className={`choice-row ${selected ? 'choice-row-winner' : ''}`}
                onClick={() => {
                  if (!selected) onSelectWinner(p.id);
                  setError('');
                }}
              >
                <span className="declaration-order">{positionOf(p.id) + 1}º</span>
                <span className="choice-main">
                  <span className="choice-name">{p.name}</span>
                  <span className="choice-badges">
                    {i === 0 && <span className="badge starter-badge">🎯 Começa</span>}
                    {i === seatList.length - 1 && <span className="badge badge-muted badge-small">🃏 Pé</span>}
                  </span>
                </span>
                <span className="choice-icon">{selected ? '🏆' : '○'}</span>
              </button>
              <DragHandle name={p.name} position={i + 1} total={seatList.length} {...handleProps(p.id)} />
            </div>
          );
        })}
      </div>

      {error && <p className="form-error">{error}</p>}

      <button type="button" className="btn btn-primary btn-block" onClick={handleFinalize}>
        {winner ? `Confirmar: ${winner.name} bateu` : 'Finalizar rodada'}
      </button>
    </section>
  );
}
