"use client";

import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Tabs,
  Tab,
  useTheme,
} from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { useColorMode } from "@/theme/ThemeRegistry";

interface HeaderProps {
  activeTab: number;
  onTabChange: (v: number) => void;
}

const tabs = ["Typography", "Colors", "Buttons & Forms", "Cards & Surfaces"];

export default function Header({ activeTab, onTabChange }: HeaderProps) {
  const { mode, toggle } = useColorMode();
  const theme = useTheme();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: theme.palette.background.paper,
        borderBottom: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Toolbar sx={{ gap: 2 }}>
        <Box
          sx={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            bgcolor: "primary.main",
            flexShrink: 0,
          }}
        />
        <Typography variant="subtitle1" color="text.primary" sx={{ flexShrink: 0 }}>
          Easyflow DS
        </Typography>
        <Box sx={{ flex: 1 }} />
        <Tabs
          value={activeTab}
          onChange={(_, v) => onTabChange(v)}
          textColor="primary"
          indicatorColor="primary"
          variant="scrollable"
          scrollButtons="auto"
          sx={{ "& .MuiTab-root": { color: "text.secondary", minHeight: 64 } }}
        >
          {tabs.map((t) => (
            <Tab key={t} label={t} />
          ))}
        </Tabs>
        <IconButton onClick={toggle} color="inherit" sx={{ color: "text.primary" }}>
          {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
