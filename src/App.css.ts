import { style } from "@vanilla-extract/css";
import { vars } from "./ds/themes/contract.css";

export const container = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "100vh",
  backgroundColor: vars.colors.bg,
  gap: vars.space.lg,
});
