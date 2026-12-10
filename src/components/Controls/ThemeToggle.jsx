export default function ThemeToggle({ theme, onChange, disabled, className = '' }) {
  return (
    <div className={`theme-toggle ${className}`.trim()} role="group" aria-label="Color theme">
      <button
        type="button"
        className={`theme-toggle-btn${theme === 'light' ? ' active' : ''}`}
        disabled={disabled}
        onClick={() => onChange('light')}
      >
        Light
      </button>
      <button
        type="button"
        className={`theme-toggle-btn${theme === 'dark' ? ' active' : ''}`}
        disabled={disabled}
        onClick={() => onChange('dark')}
      >
        Dark
      </button>
    </div>
  );
}