import { getDebts } from '../utils/betting';
import { formatMoney } from '../utils/money';

export default function BetDebts({ players, bets, note }) {
  const debts = getDebts(players, bets);

  return (
    <section className="bet-debts">
      <h2 className="section-title">Quem deve pra quem</h2>
      {note && <p className="section-subtitle">{note}</p>}
      {debts.length === 0 ? (
        <p className="section-hint">🤝 Ninguém deve nada.</p>
      ) : (
        <>
          {!note && bets.length > 1 && (
            <p className="section-subtitle">As dívidas entre cada dupla já estão abatidas.</p>
          )}
          <ul className="bet-debt-list">
            {debts.map(({ debtor, payments, totalCents }) => (
              <li key={debtor.id} className="bet-debt-card">
                <div className="bet-debt-line bet-debt-head">
                  <strong>{debtor.name} paga</strong>
                  {payments.length > 1 && <span>Total {formatMoney(totalCents)}</span>}
                </div>
                {payments.map(({ creditor, cents }) => (
                  <div key={creditor.id} className="bet-debt-line">
                    <span>pra {creditor.name}</span>
                    <strong className="row-fail">{formatMoney(cents)}</strong>
                  </div>
                ))}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
