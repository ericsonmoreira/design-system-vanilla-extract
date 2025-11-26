import { createTheme } from "@vanilla-extract/css";
import { vars } from "./contract.css";

export const ligthTheme = createTheme(vars, {
  colors: {
    bg: "#ffffff",
    text: "#111111",
    primary: "#ed3e0eff",
    secondary: "#5856D6",
    primaryHover: "#005FCC",
    border: "#E5E7EB",
  },
  radii: {
    sm: "4px",
    md: "8px",
    lg: "12px",
    full: "50%",
  },
  space: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
  },
  fontSizes: {
    sm: "12px",
    md: "14px",
    lg: "18px",
  },
  shadows: {
    sm: "0px 1px 2px rgba(0,0,0,.05)",
    md: "0px 2px 4px rgba(0,0,0,.1)",
    lg: "0px 4px 12px rgba(0,0,0,.15)",
  },
});
