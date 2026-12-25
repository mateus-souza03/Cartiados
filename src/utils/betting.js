import { getWinner } from './gameRules';

/**
 * Apostas decididas na Cacheta: as partidas anteriores com os mesmos jogadores
 * (`pastBets`, somadas a cada "Jogar novamente") mais a atual, se já terminou.
 */
export function getCachetaBets(game) {
  if (!game.betting) return [];
  const pastBets = game.pastBets ?? [];
  if (!game.finished) return pastBets;
  return [...pastBets, { winnerId: getWinner(game).id, stakeCents: game.stakeCents }];
}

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
