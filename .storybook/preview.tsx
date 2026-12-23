import type { Preview } from "@storybook/nextjs-vite";
import "../app/globals.css";

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    // Fail `pnpm test:storybook` on axe violations instead of only warning in the panel.
    a11y: { test: "error" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: ["Foundations", "UI"],
      },
    },
  },
};

export default preview;
