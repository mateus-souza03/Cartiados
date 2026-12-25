/** Valores em dinheiro são sempre guardados em centavos inteiros. */
const formatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function formatMoney(cents) {
  return formatter.format(cents / 100);
}

export function formatSignedMoney(cents) {
  if (cents === 0) return formatMoney(0);
  return `${cents > 0 ? '+' : '−'}${formatMoney(Math.abs(cents))}`;
}

/** Aceita "2", "2,5" e "2.50". Retorna os centavos, ou null se não for um valor maior que zero. */
export function parseMoney(text) {
  const match = /^(\d{1,6})(?:[.,](\d{1,2}))?$/.exec(String(text).trim());
  if (!match) return null;
  const cents = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
  return cents > 0 ? cents : null;
}

/** Centavos no formato digitado no campo: 250 → "2,50". */
export function toMoneyInput(cents) {
  return (cents / 100).toFixed(2).replace('.', ',');
}
