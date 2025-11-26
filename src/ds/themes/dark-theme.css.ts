import { createTheme } from "@vanilla-extract/css";
import { vars } from "./contract.css";

export const darkTheme = createTheme(vars, {
  colors: {
    bg: "#111111",
    text: "#ffffff",
    primary: "#007AFF",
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
