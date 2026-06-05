"use client";

import { Box, Divider, Typography } from "@mui/material";
import SectionTitle from "../SectionTitle";

const variants = [
  { variant: "h1", label: "H1 — 96px / 400" },
  { variant: "h2", label: "H2 — 60px / 400" },
  { variant: "h3", label: "H3 — 48px / 400" },
  { variant: "h4", label: "H4 — 34px / 500" },
  { variant: "h5", label: "H5 — 24px / 500" },
  { variant: "h6", label: "H6 — 20px / 500" },
  { variant: "subtitle1", label: "Subtitle 1 — 16px / 500" },
  { variant: "subtitle2", label: "Subtitle 2 — 14px / 500" },
  { variant: "body1", label: "Body 1 — 16px / 300" },
  { variant: "body2", label: "Body 2 — 14px / 300" },
  { variant: "button", label: "Button — 15px / 500" },
  { variant: "caption", label: "Caption — 12px / 300" },
  { variant: "overline", label: "Overline — 12px / 300 uppercase" },
] as const;

export default function TypographySection() {
  return (
    <Box>
      <SectionTitle title="Typography" subtitle="Todos os variants do sistema — Poppins" />
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {variants.map(({ variant, label }) => (
          <Box key={variant}>
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.5 }}>
              {label}
            </Typography>
            <Typography variant={variant}>Easyflow Payments</Typography>
            <Divider sx={{ mt: 2 }} />
          </Box>
        ))}
      </Box>
    </Box>
  );
}
