import { createTheme } from "@mui/material/styles";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    divider: "#212121",
    common: { black: "#000", white: "#fff" },
    primary: { light: "#99EBCD", main: "#00CC83", dark: "#00B876", contrastText: "#FFF" },
    secondary: { light: "#FFFFFF", main: "#F3F3F3", dark: "#E9E9E9", contrastText: "#111111" },
    error: { light: "#EF5350", main: "#e74343", dark: "#C62828", contrastText: "#FFF" },
    warning: { light: "#FF9800", main: "#ED6C02", dark: "#E65100", contrastText: "#FFF" },
    info: { light: "#03A9F4", main: "#0075FF", dark: "#01579B", contrastText: "#FFF" },
    success: { light: "#4CAF50", main: "#26A82D", dark: "#1B5E20", contrastText: "#FFF" },
    text: { primary: "#F3F3F3", secondary: "#FAFAFA", disabled: "#bdbdbd" },
    background: { paper: "#111111", default: "#191919" },
  },
  typography: {
    htmlFontSize: 16,
    fontFamily: "var(--poppins)",
    fontSize: 14,
    fontWeightLight: 300,
    fontWeightRegular: 300,
    fontWeightMedium: 400,
    fontWeightBold: 500,
    h1: { fontWeight: 400, fontSize: "96px", lineHeight: "112.03px", letterSpacing: "-1.5px" },
    h2: { fontWeight: 400, fontSize: "60px", lineHeight: "72px", letterSpacing: "-0.5px" },
    h3: { fontWeight: 400, fontSize: "48px", lineHeight: "56.02px", letterSpacing: "0" },
    h4: { fontWeight: 500, fontSize: "34px", lineHeight: "42px", letterSpacing: "0.25px" },
    h5: { fontWeight: 500, fontSize: "24px", lineHeight: "32.02px", letterSpacing: "0" },
    h6: { fontWeight: 500, fontSize: "20px", lineHeight: "32px", letterSpacing: "0.15px" },
    subtitle1: { fontWeight: 500, fontSize: "16px", lineHeight: "28px", letterSpacing: "0.15px" },
    subtitle2: { fontWeight: 500, fontSize: "14px", lineHeight: "21.98px", letterSpacing: "0.1px" },
    body1: { fontWeight: 300, fontSize: "16px", lineHeight: "24px", letterSpacing: "0.15px" },
    body2: { fontWeight: 300, fontSize: "14px", lineHeight: "20.02px", letterSpacing: "0.17px" },
    button: { fontWeight: 500, fontSize: "15px", lineHeight: "26px", letterSpacing: "0.46px", textTransform: "none" },
    caption: { fontWeight: 300, fontSize: "12px", lineHeight: "19.92px", letterSpacing: "0.4px" },
    overline: { fontWeight: 300, fontSize: "12px", lineHeight: "31.92px", letterSpacing: "1px", textTransform: "uppercase" },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiCheckbox: { defaultProps: { color: "primary" } },
    MuiRadio: { defaultProps: { color: "primary" } },
    MuiTooltip: { styleOverrides: { tooltip: { backgroundColor: "#323232" } } },
  },
});

export default darkTheme;
