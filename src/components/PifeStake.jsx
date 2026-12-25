import { useState } from 'react';
import { formatMoney, parseMoney, toMoneyInput } from '../utils/money';

export default function PifeStake({ stakeCents, onChange }) {
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState('');

  const close = () => {
    setDraft(null);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cents = parseMoney(draft);
    if (cents === null) {
      setError('Informe um valor maior que zero, como 2 ou 2,50.');
      return;
    }
    onChange(cents);
    close();
  };

  if (draft === null) {
    return (
      <div className="round-cards-row">
        <span className="round-cards-label">💰 Valendo {formatMoney(stakeCents)} por jogador</span>
        <button type="button" className="link-button" onClick={() => setDraft(toMoneyInput(stakeCents))}>
          Mudar valor
        </button>
      </div>
    );
  }

  return (
    <form className="confirm-banner" onSubmit={handleSubmit}>
      <label className="field">
        <span>Novo valor por rodada (R$)</span>
        <input
          type="text"
          inputMode="decimal"
          autoFocus
          value={draft}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            setDraft(e.target.value);
            setError('');
          }}
        />
      </label>
      <p className="section-hint">Vale desta rodada em diante. As anteriores não mudam.</p>
      {error && <p className="form-error">{error}</p>}
      <div className="confirm-actions">
        <button type="submit" className="btn btn-primary">
          Salvar
        </button>
        <button type="button" className="btn btn-ghost" onClick={close}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
