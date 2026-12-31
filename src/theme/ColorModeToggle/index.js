import React from 'react';
import { useColorMode } from '@docusaurus/theme-common';

export default function ColorModeToggle() {
  const { colorMode, setColorMode } = useColorMode();

  const isDark = colorMode === 'dark';

  return (
    <button
      type="button"
      className="customThemeToggle"
      onClick={() => setColorMode(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to day mode' : 'Switch to night mode'}
      title={isDark ? 'Day mode' : 'Night mode'}
    >
      <span className={!isDark ? 'themeActive' : ''}>
        ☀
      </span>

      <span className={isDark ? 'themeActive' : ''}>
        ☾
      </span>
    </button>
  );
}
