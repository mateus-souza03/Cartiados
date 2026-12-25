/**
 * Registro dos jogos suportados pelo app. Cada tipo de jogo tem seu próprio
 * conjunto de regras de pontuação e encerramento.
 */
export const GAME_TYPES = [
  {
    id: 'fodinha',
    name: 'F#dinha',
    icon: '🃏',
    tagline: 'Declare quantos pontos vai fazer e acerte exatamente — nem mais, nem menos.',
  },
  {
    id: 'cacheta',
    name: 'Cacheta',
    icon: '🎴',
    tagline: 'Jogue ou passe a rodada. Quem não joga perde 1, quem joga e não bate perde 2.',
  },
  {
    id: 'pife',
    name: 'Pife',
    icon: '♣️',
    tagline: 'Marque quem bateu cada rodada. Valendo dinheiro, o app mostra quem deve pra quem.',
  },
  {
    id: 'truco',
    name: 'Truco',
    icon: '♠️',
    tagline: 'Marque os pontos de cada mão (1, 3, 6, 9 ou 12). Quem fizer 12 primeiro vence a partida.',
  },
];

export function getGameType(id) {
  return GAME_TYPES.find((g) => g.id === id) ?? GAME_TYPES[0];
}
