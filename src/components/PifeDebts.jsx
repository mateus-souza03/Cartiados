import { getPifeDebts } from '../utils/pifeScoring';
import { formatMoney } from '../utils/money';

export default function PifeDebts({ game }) {
  const debts = getPifeDebts(game.players, game.history);

  return (
    <section className="pife-debts">
      <h2 className="section-title">Quem deve pra quem</h2>
      {debts.length === 0 ? (
        <p className="section-hint">🤝 Ninguém deve nada.</p>
      ) : (
        <>
          <p className="section-subtitle">As dívidas entre cada dupla já estão abatidas.</p>
          <ul className="pife-debt-list">
            {debts.map(({ debtor, payments, totalCents }) => (
              <li key={debtor.id} className="pife-debt-card">
                <div className="pife-debt-line pife-debt-head">
                  <strong>{debtor.name} paga</strong>
                  {payments.length > 1 && <span>Total {formatMoney(totalCents)}</span>}
                </div>
                {payments.map(({ creditor, cents }) => (
                  <div key={creditor.id} className="pife-debt-line">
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
