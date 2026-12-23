"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ThemeProviderProps } from "./types";

// TH-01: light | dark | system via next-themes, toggling the `dark` class
// that the `.dark` block in globals.css keys off. Defaults to light: the
// yellow page is the brand's main look; dark ("plum night") is opt-in.
function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      disableTransitionOnChange
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}

export default ThemeProvider;
