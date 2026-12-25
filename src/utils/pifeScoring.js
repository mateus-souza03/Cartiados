import { rotateToStart } from './gameRules';

/**
 * Regras do Pife:
 * - Todos jogam todas as rodadas e sempre alguém bate.
 * - Na rodada apostada, cada um dos outros paga o valor da rodada a quem bateu.
 *
 * O histórico guarda só quem bateu e quanto valia cada rodada
 * (`{ round, winnerId, stakeCents }`); vitórias, saldos e dívidas saem dele.
 */

/** Ordem de jogo da rodada: o primeiro começa e o último é o pé. */
export function getPifePlayOrder(players, round) {
  return rotateToStart(players, players[round % players.length].id);
}

/** Jogadores com vitórias, saldo e posição (empatados dividem a mesma). */
export function getPifeRanking(players, history) {
  const stats = players.map((p) => {
    let wins = 0;
    let balanceCents = 0;
    history.forEach(({ winnerId, stakeCents }) => {
      if (winnerId === p.id) {
        wins += 1;
        balanceCents += stakeCents * (players.length - 1);
      } else {
        balanceCents -= stakeCents;
      }
    });
    return { id: p.id, name: p.name, wins, balanceCents };
  });

  return stats
    .map((p) => ({ ...p, position: 1 + stats.filter((other) => other.wins > p.wins).length }))
    .sort((a, b) => a.position - b.position);
}

/** Quem mais bateu; mais de um em caso de empate. */
export function getPifeLeaders(players, history) {
  return getPifeRanking(players, history).filter((p) => p.position === 1);
}

/**
 * Dívidas já abatidas por dupla: se um deve ao outro, sobra só a diferença.
 * Agrupadas por devedor: `{ debtor, totalCents, payments: [{ creditor, cents }] }`.
 */
export function getPifeDebts(players, history) {
  const wonCents = {};
  history.forEach(({ winnerId, stakeCents }) => {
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
