import { createThemeContract } from "@vanilla-extract/css";

export const vars = createThemeContract({
  colors: {
    bg: "cor de plano de fundo",
    text: null,
    primary: null,
    secondary: null,
    primaryHover: null,
    border: null,
  },
  radii: {
    sm: null,
    md: null,
    lg: null,
    full: null,
  },
  space: {
    xs: null,
    sm: null,
    md: null,
    lg: null,
  },
  fontSizes: {
    sm: null,
    md: null,
    lg: null,
  },
  shadows: {
    sm: null,
    md: null,
    lg: null,
  },
});
