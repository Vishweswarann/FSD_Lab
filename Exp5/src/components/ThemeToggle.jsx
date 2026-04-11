import { useTheme } from '../contexts/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme} className="theme-toggle">
      {theme === 'light' ? (
        <>
          <span>🌙</span>
          <span>Dark</span>
        </>
      ) : (
        <>
          <span>☀️</span>
          <span>Light</span>
        </>
      )}
    </button>
  );
}
