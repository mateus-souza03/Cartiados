export default function BetFields({ label, stakeLabel, betting, stake, onBettingChange, onStakeChange }) {
  return (
    <>
      <label className="checkbox-field">
        <input type="checkbox" checked={betting} onChange={(e) => onBettingChange(e.target.checked)} />
        <span>{label}</span>
      </label>
      {betting && (
        <label className="field">
          <span>{stakeLabel}</span>
          <input
            type="text"
            inputMode="decimal"
            placeholder="Ex.: 2,00"
            value={stake}
            onChange={(e) => onStakeChange(e.target.value)}
          />
        </label>
      )}
    </>
  );
}
