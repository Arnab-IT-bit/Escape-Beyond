import {
  Box,
  Typography,
  Button,
  Chip,
} from "@mui/material";

export default function SectionCard({
  section,
  onEdit,
  image,
}) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        alignItems: "center",
        p: 2,
        border: "1px solid #e0e0e0",
        borderRadius: "12px",
        mb: 2,
        background: "#fff",
      }}
    >
      <img
        src={section.image}
        alt=""
        style={{
          width: 160,
          height: 90,
          objectFit: "cover",
          borderRadius: 8,
        }}
      />

      <Box flex={1}>
        <Typography fontWeight={600}>
          {section.title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
        >
          {section.description}
        </Typography>
      </Box>

      <Chip
        label="Published"
        color="success"
      />

      <Button
        variant="outlined"
        onClick={() => onEdit(section)}
      >
        Edit
      </Button>
    </Box>
  );
}