import { globalStyle } from "@vanilla-extract/css";
import { vars } from "../themes/contract.css";

globalStyle("*", {
  margin: 0,
  padding: 0,
  boxSizing: "border-box",
});

globalStyle("html", {
  backgroundColor: vars.colors.bg,
  color: vars.colors.text,
  transition: "background-color .25s ease, color .25s ease",
});

globalStyle("button", {
  cursor: "pointer",
  border: "none",
  outline: "none",
  background: "none",
});
