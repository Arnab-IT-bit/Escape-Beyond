import { useState } from "react";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Box,
} from "@mui/material";



export default function Dropdown({options = [], placeholder}) {
  const [value, setValue] = useState("");

  const handleChange = (event) => {
    setValue(event.target.value);
  };

  return (
    <Box
      sx={{
        
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        bgcolor: "#f9fafb",
        
      }}
    >
      <FormControl sx={{ minWidth: 200 }}>
        <Select
    value={value}
    onChange={handleChange}
    displayEmpty
    renderValue={(selected) => {
      if (!selected) {
        return <span style={{ color: "#666" }}>{placeholder}</span>;
      }

      return options.find((o) => o.value === selected)?.label;
    }}
    sx={{
      "& .MuiSelect-select": {
        py: 1,     // reduce vertical padding
        px: 1.5,   // reduce horizontal padding
      },
    }}
  >
    {options.map((opt) => (
      <MenuItem key={opt.value} value={opt.value}>
        {opt.label}
      </MenuItem>
    ))}
  </Select>
      </FormControl>

      {value && (
        <Typography variant="body2" color="text.secondary">
          Selected:{" "}
          <strong style={{ color: "#111827" }}>
            {options.find((o) => o.value === value)?.label}
          </strong>
        </Typography>
      )}
    </Box>
  );
}