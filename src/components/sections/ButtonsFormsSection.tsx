"use client";

import {
  Box,
  Button,
  TextField,
  Checkbox,
  FormControlLabel,
  Radio,
  RadioGroup,
  Switch,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  IconButton,
  Typography,
  Divider,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import FavoriteIcon from "@mui/icons-material/Favorite";
import SectionTitle from "../SectionTitle";

const colors = ["primary", "secondary", "error", "warning", "info", "success"] as const;

function Row({ children, wrap = true }: { children: React.ReactNode; wrap?: boolean }) {
  return (
    <Box sx={{ display: "flex", flexWrap: wrap ? "wrap" : "nowrap", gap: 1.5, mb: 3, alignItems: "center" }}>
      {children}
    </Box>
  );
}

function Label({ children }: { children: string }) {
  return (
    <Typography variant="subtitle2" sx={{ mb: 2 }} color="text.secondary">
      {children}
    </Typography>
  );
}

export default function ButtonsFormsSection() {
  return (
    <Box>
      <SectionTitle title="Buttons & Forms" subtitle="Variantes, cores e estados" />

      <Label>Buttons — contained</Label>
      <Row>
        {colors.map((c) => <Button key={c} variant="contained" color={c}>{c}</Button>)}
      </Row>

      <Label>Buttons — outlined</Label>
      <Row>
        {colors.map((c) => <Button key={c} variant="outlined" color={c}>{c}</Button>)}
      </Row>

      <Label>Buttons — text</Label>
      <Row>
        {colors.map((c) => <Button key={c} variant="text" color={c}>{c}</Button>)}
      </Row>

      <Label>Buttons — sizes & disabled</Label>
      <Row>
        <Button variant="contained" size="small">Small</Button>
        <Button variant="contained" size="medium">Medium</Button>
        <Button variant="contained" size="large">Large</Button>
        <Button variant="contained" disabled>Disabled</Button>
        <Button variant="contained" startIcon={<AddIcon />}>Com ícone</Button>
      </Row>

      <Label>Icon Buttons</Label>
      <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
        <IconButton color="primary"><AddIcon /></IconButton>
        <IconButton color="error"><DeleteIcon /></IconButton>
        <IconButton color="secondary"><FavoriteIcon /></IconButton>
        <IconButton disabled><FavoriteIcon /></IconButton>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Label>Text Fields</Label>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mb: 3 }}>
        <TextField label="Outlined (default)" variant="outlined" size="small" />
        <TextField label="Filled" variant="filled" size="small" />
        <TextField label="Standard" variant="standard" size="small" />
        <TextField label="Com erro" error helperText="Campo obrigatório" size="small" />
        <TextField label="Desabilitado" disabled size="small" />
        <TextField label="Multiline" multiline rows={2} size="small" sx={{ minWidth: 200 }} />
      </Box>

      <Divider sx={{ my: 3 }} />

      <Label>Select</Label>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mb: 3 }}>
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Método</InputLabel>
          <Select defaultValue="pix" label="Método">
            <MenuItem value="pix">PIX</MenuItem>
            <MenuItem value="boleto">Boleto</MenuItem>
            <MenuItem value="cartao">Cartão</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Label>Checkbox, Radio & Switch</Label>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 4, mb: 3 }}>
        <Box>
          <FormControlLabel control={<Checkbox defaultChecked />} label="Ativo" />
          <FormControlLabel control={<Checkbox />} label="Inativo" />
          <FormControlLabel control={<Checkbox disabled />} label="Desabilitado" />
        </Box>
        <RadioGroup defaultValue="a">
          <FormControlLabel value="a" control={<Radio />} label="Opção A" />
          <FormControlLabel value="b" control={<Radio />} label="Opção B" />
          <FormControlLabel value="c" control={<Radio disabled />} label="Desabilitado" />
        </RadioGroup>
        <Box>
          <FormControlLabel control={<Switch defaultChecked />} label="Ativo" />
          <FormControlLabel control={<Switch />} label="Inativo" />
          <FormControlLabel control={<Switch disabled />} label="Desabilitado" />
        </Box>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Label>Chips</Label>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
        {colors.map((c) => <Chip key={`filled-${c}`} label={c} color={c} />)}
        {colors.map((c) => <Chip key={`outlined-${c}`} label={c} color={c} variant="outlined" />)}
        <Chip label="Deletável" onDelete={() => {}} />
        <Chip label="Disabled" disabled />
      </Box>
    </Box>
  );
}
