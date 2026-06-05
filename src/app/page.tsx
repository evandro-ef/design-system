"use client";

import { useState } from "react";
import { Box, useTheme } from "@mui/material";
import Header from "@/components/Header";
import TypographySection from "@/components/sections/TypographySection";
import ColorsSection from "@/components/sections/ColorsSection";
import ButtonsFormsSection from "@/components/sections/ButtonsFormsSection";
import CardsSection from "@/components/sections/CardsSection";

const sections = [TypographySection, ColorsSection, ButtonsFormsSection, CardsSection];

export default function Home() {
  const [tab, setTab] = useState(0);
  const theme = useTheme();
  const Section = sections[tab];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header activeTab={tab} onTabChange={setTab} />
      <Box
        component="main"
        sx={{
          flex: 1,
          maxWidth: 1100,
          width: "100%",
          mx: "auto",
          px: { xs: 2, sm: 4, md: 6 },
          py: 6,
        }}
      >
        <Section />
      </Box>
    </Box>
  );
}
