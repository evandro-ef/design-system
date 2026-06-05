"use client";

import { Box, Typography, useTheme } from "@mui/material";
import SectionTitle from "../SectionTitle";

function Swatch({ color, label, textColor = "#fff" }: { color: string; label: string; textColor?: string }) {
  return (
    <Box sx={{ bgcolor: color, borderRadius: 2, p: 2, minWidth: 100, flex: "1 1 100px" }}>
      <Typography variant="caption" sx={{ fontWeight: 500, color: textColor, display: "block" }}>
        {label}
      </Typography>
      <Typography variant="caption" sx={{ color: textColor, opacity: 0.8 }}>
        {color}
      </Typography>
    </Box>
  );
}

function ColorGroup({ title, swatches }: { title: string; swatches: { color: string; label: string; textColor?: string }[] }) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="subtitle2" sx={{ mb: 1.5 }} color="text.secondary">
        {title}
      </Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
        {swatches.map((s) => (
          <Swatch key={s.label} {...s} />
        ))}
      </Box>
    </Box>
  );
}

export default function ColorsSection() {
  const theme = useTheme();
  const p = theme.palette;

  const greySwatches = Object.entries(p.grey)
    .filter(([k]) => !k.startsWith("A"))
    .map(([k, v]) => ({
      color: v as string,
      label: `Grey ${k}`,
      textColor: Number(k) >= 500 ? "#fff" : "#111",
    }));

  return (
    <Box>
      <SectionTitle title="Colors & Palette" subtitle={`Modo atual: ${theme.palette.mode}`} />
      <ColorGroup
        title="Primary"
        swatches={[
          { color: p.primary.light, label: "Light", textColor: "#111" },
          { color: p.primary.main, label: "Main" },
          { color: p.primary.dark, label: "Dark" },
        ]}
      />
      <ColorGroup
        title="Secondary"
        swatches={[
          { color: p.secondary.light, label: "Light", textColor: "#111" },
          { color: p.secondary.main, label: "Main", textColor: p.secondary.contrastText },
          { color: p.secondary.dark, label: "Dark", textColor: p.secondary.contrastText },
        ]}
      />
      <ColorGroup
        title="Semantic"
        swatches={[
          { color: p.error.main, label: "Error" },
          { color: p.warning.main, label: "Warning" },
          { color: p.info.main, label: "Info" },
          { color: p.success.main, label: "Success" },
        ]}
      />
      <ColorGroup
        title="Background & Surface"
        swatches={[
          { color: p.background.default, label: "Default", textColor: p.text.primary },
          { color: p.background.paper, label: "Paper", textColor: p.text.primary },
          { color: p.divider, label: "Divider", textColor: "#fff" },
        ]}
      />
      <ColorGroup title="Grey Scale" swatches={greySwatches} />
    </Box>
  );
}
