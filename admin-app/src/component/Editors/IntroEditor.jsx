import {
  Box,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useIntro } from "../../hooks/homePageHooks";
import { updateIntro } from "../../apis/homeApis";

export default function IntroEditor({fetchIntro, onClose}) {
  const [formData, setFormData] = useState({
    heading: "",
    description: ""
  })
  const {loadIntro, introData} = useIntro();
  useEffect(()=> {
    if(introData) {
      setFormData(introData)
    }
  },[introData])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name] : e.target.value
    })
  }

  const handleSave = async() => {
    try {
      
      const data = {
      heading: formData.heading,
      description: formData.description,
    };
      
      await updateIntro(formData._id, data);

      await fetchIntro();

      onClose()

      
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <Box>
      <Typography
        variant="h6"
        mb={2}
      >
        Intro Section
      </Typography>

      <TextField
        fullWidth
        label="Heading"
        margin="normal"
        name="heading"
        value={formData?.heading || ""}
        onChange={handleChange}
      />

      <TextField
        fullWidth
        multiline
        rows={6}
        label="Description"
        margin="normal"
        name="description"
        value={formData?.description || ""}
        onChange={handleChange}
      />

      <Button
        fullWidth
        variant="contained"
        sx={{ mt: 3 }}
        onClick={handleSave}
      >
        Save Changes
      </Button>
    </Box>
  );
}