"use client";

import {
  Box,
  Card,
  CardContent,
  CardActions,
  CardHeader,
  Paper,
  Typography,
  Button,
  Divider,
  Avatar,
  Badge,
  Tooltip,
  Alert,
  AlertTitle,
  LinearProgress,
  CircularProgress,
  Skeleton,
} from "@mui/material";
import PaymentsIcon from "@mui/icons-material/Payments";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SectionTitle from "../SectionTitle";

const shadows = [0, 1, 2, 4, 8, 12, 16, 24] as const;

export default function CardsSection() {
  return (
    <Box>
      <SectionTitle title="Cards & Surfaces" subtitle="Cards, Paper, shadows, alerts, progress, skeleton" />

      <Typography variant="subtitle2" sx={{ mb: 2 }} color="text.secondary">Cards</Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mb: 4 }}>
        <Card sx={{ minWidth: 240, flex: "1 1 240px" }}>
          <CardHeader
            avatar={<Avatar sx={{ bgcolor: "primary.main" }}><PaymentsIcon /></Avatar>}
            title="Transações"
            subheader="Junho 2025"
          />
          <CardContent>
            <Typography variant="h5" color="primary.main">R$ 48.290,00</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              +12,4% em relação ao mês anterior
            </Typography>
          </CardContent>
          <CardActions>
            <Button size="small">Ver detalhes</Button>
          </CardActions>
        </Card>

        <Card sx={{ minWidth: 240, flex: "1 1 240px" }}>
          <CardHeader
            avatar={<Avatar sx={{ bgcolor: "success.main" }}><TrendingUpIcon /></Avatar>}
            title="Crescimento"
            subheader="Último trimestre"
          />
          <CardContent>
            <Typography variant="h5" color="success.main">+34,7%</Typography>
            <LinearProgress variant="determinate" value={68} color="success" sx={{ mt: 1.5, borderRadius: 1 }} />
          </CardContent>
          <CardActions>
            <Button size="small">Relatório</Button>
          </CardActions>
        </Card>

        <Card sx={{ minWidth: 240, flex: "1 1 240px" }} variant="outlined">
          <CardHeader
            avatar={<Avatar sx={{ bgcolor: "secondary.main", color: "secondary.contrastText" }}><AccountCircleIcon /></Avatar>}
            title="Usuário Outlined"
            subheader="Card sem elevação"
          />
          <CardContent>
            <Typography variant="body2">
              Este card usa <code>variant=&quot;outlined&quot;</code> e borda definida pelo divider.
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Typography variant="subtitle2" sx={{ mb: 2 }} color="text.secondary">Paper — elevações</Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mb: 4 }}>
        {shadows.map((e) => (
          <Paper key={e} elevation={e} sx={{ p: 2, minWidth: 80, textAlign: "center" }}>
            <Typography variant="caption">elev {e}</Typography>
          </Paper>
        ))}
      </Box>

      <Divider sx={{ my: 3 }} />

      <Typography variant="subtitle2" sx={{ mb: 2 }} color="text.secondary">Alerts</Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mb: 4 }}>
        <Alert severity="success"><AlertTitle>Sucesso</AlertTitle>Pagamento confirmado com sucesso.</Alert>
        <Alert severity="info"><AlertTitle>Info</AlertTitle>Sua conta está em análise.</Alert>
        <Alert severity="warning"><AlertTitle>Atenção</AlertTitle>Limite de transações próximo.</Alert>
        <Alert severity="error"><AlertTitle>Erro</AlertTitle>Transação recusada pela operadora.</Alert>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Typography variant="subtitle2" sx={{ mb: 2 }} color="text.secondary">Progress & Skeleton</Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 4 }}>
        <LinearProgress color="primary" />
        <LinearProgress color="secondary" />
        <LinearProgress variant="determinate" value={72} color="primary" sx={{ borderRadius: 1 }} />
      </Box>
      <Box sx={{ display: "flex", gap: 3, mb: 4, alignItems: "center" }}>
        <CircularProgress color="primary" />
        <CircularProgress color="secondary" />
        <CircularProgress variant="determinate" value={65} color="success" />
      </Box>
      <Box sx={{ maxWidth: 360 }}>
        <Skeleton variant="rectangular" height={120} sx={{ borderRadius: 2, mb: 1 }} />
        <Skeleton variant="text" width="80%" />
        <Skeleton variant="text" width="60%" />
      </Box>

      <Divider sx={{ my: 3 }} />

      <Typography variant="subtitle2" sx={{ mb: 2 }} color="text.secondary">Badges & Tooltips</Typography>
      <Box sx={{ display: "flex", gap: 4, alignItems: "center" }}>
        <Badge badgeContent={4} color="primary">
          <Avatar><PaymentsIcon /></Avatar>
        </Badge>
        <Badge badgeContent={99} color="error">
          <Avatar><AccountCircleIcon /></Avatar>
        </Badge>
        <Badge color="success" variant="dot">
          <Avatar><TrendingUpIcon /></Avatar>
        </Badge>
        <Tooltip title="Este é um tooltip Easyflow" placement="top">
          <Button variant="outlined">Hover me</Button>
        </Tooltip>
      </Box>
    </Box>
  );
}
