import { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function DestinationEditor() {
  const navigate = useNavigate();

  const [heading, setHeading] = useState(
    "Featured Destinations"
  );

  const [description, setDescription] = useState(
    "Discover amazing destinations around the world."
  );

  const handleSave = () => {
    const data = {
      heading,
      description,
    };

    console.log(data);

    // Later:
    // API Call
  };

  const handleManageCards = () => {
    navigate("/admin/destination-cards");
  };

  return (
    <Box>
      <Typography
        variant="h5"
        fontWeight={600}
        mb={3}
      >
        Destination Section
      </Typography>

      <TextField
        fullWidth
        label="Section Heading"
        value={heading}
        onChange={(e) =>
          setHeading(e.target.value)
        }
        margin="normal"
      />

      <TextField
        fullWidth
        multiline
        rows={5}
        label="Section Description"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
        margin="normal"
      />

      <Box
        sx={{
          display: "flex",
          gap: 2,
          mt: 4,
        }}
      >
        <Button
          variant="outlined"
          onClick={handleManageCards}
        >
          Change Cards
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
        >
          Save Changes
        </Button>
      </Box>
    </Box>
  );
}