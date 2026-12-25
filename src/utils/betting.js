/**
 * Quem deve pra quem, dado o que já foi apostado (`bets`: `{ winnerId, stakeCents }`),
 * em que cada um dos outros paga `stakeCents` ao vencedor.
 * Dívidas já abatidas por dupla: se um deve ao outro, sobra só a diferença.
 * Agrupadas por devedor: `{ debtor, totalCents, payments: [{ creditor, cents }] }`.
 */
export function getDebts(players, bets) {
  const wonCents = {};
  bets.forEach(({ winnerId, stakeCents }) => {
    wonCents[winnerId] = (wonCents[winnerId] ?? 0) + stakeCents;
  });

  return players
    .map((debtor) => {
      const payments = players
        .map((creditor) => ({ creditor, cents: (wonCents[creditor.id] ?? 0) - (wonCents[debtor.id] ?? 0) }))
        .filter(({ cents }) => cents > 0);
      return { debtor, payments, totalCents: payments.reduce((sum, { cents }) => sum + cents, 0) };
    })
    .filter(({ payments }) => payments.length > 0);
}
