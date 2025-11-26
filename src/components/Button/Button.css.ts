// button.css.ts
import { vars } from "@/ds/themes/contract.css";
import { style } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";

export const baseButton = style({
  fontWeight: 500,
  border: `1px solid ${vars.colors.border}`,
  borderRadius: vars.radii.md,
  padding: `${vars.space.xs} ${vars.space.md}`,
  fontSize: vars.fontSizes.md,
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: vars.space.xs,
  textTransform: "uppercase",
  transition:
    "background-color .2s ease, border-color .2s ease, color .2s ease",
});

export const button = recipe({
  base: baseButton,
  variants: {
    variant: {
      contained: {
        backgroundColor: vars.colors.primary,
        color: vars.colors.text,
        ":hover": {
          backgroundColor: vars.colors.primaryHover,
        },
      },
      outline: {
        backgroundColor: "transparent",
        border: `1px solid ${vars.colors.primary}`,
        color: vars.colors.primary,
        ":hover": {
          backgroundColor: vars.colors.primaryHover,
          color: vars.colors.text,
        },
      },
      ghost: {
        backgroundColor: "transparent",
        color: vars.colors.text,
        ":hover": {
          backgroundColor: vars.colors.border,
        },
      },
    },
    size: {
      sm: {
        padding: `${vars.space.xs} ${vars.space.sm}`,
        fontSize: vars.fontSizes.sm,
      },
      md: {
        padding: `${vars.space.xs} ${vars.space.md}`,
        fontSize: vars.fontSizes.md,
      },
      lg: {
        padding: `${vars.space.sm} ${vars.space.lg}`,
        fontSize: vars.fontSizes.lg,
      },
      xl: {
        padding: `${vars.space.lg} ${vars.space.lg}`,
        fontSize: vars.fontSizes.lg,
      },
    },
  },
  defaultVariants: {
    variant: "contained",
    size: "md",
  },
});

export type ButtonVariants = RecipeVariants<typeof button>;
