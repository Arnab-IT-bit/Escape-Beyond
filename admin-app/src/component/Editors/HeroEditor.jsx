import {
  Box,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { getHero, updateHero } from "../../apis/homeApis";
import { useEffect, useState } from "react";
import { useHero } from "../../hooks/homePageHooks";

export default function HeroEditor({fetchHero, onClose}) {

  // get the hero data from the data Base
  const [formData, setFormData] = useState({
    smallHeading: "",
    mainHeading: "",
    subHeading: "",
    bannerImage: null
  })
  
  const {heroData, loadHero} = useHero()
  console.log("printing hero data",heroData)
  useEffect(() => {
    if (heroData) {
      setFormData(heroData);
    } 
  }, [heroData])
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name] : e.target.value,
    })
  }
  const handleImageChange = (e) => {
    setFormData({
      ...formData,
      bannerImage : e.target.files[0]
    })
  }

  const handleSave = async () => {
    const data = new FormData()
    data.append("smallHeading", formData.smallHeading);
    data.append("mainHeading", formData.mainHeading);
    data.append("subHeading", formData.subHeading);

    if (formData.bannerImage instanceof File) {
      data.append("bannerImage", formData.bannerImage);
    }

    await updateHero(formData._id, data);
    await loadHero();
    await fetchHero();
    onClose()
    }

  return (
    <Box>
      <Typography
        variant="h6"
        mb={2}
      >
        Hero Section
      </Typography>

      <TextField
        fullWidth
        label="Small Heading"
        margin="normal"
        name="smallHeading"
        value={formData.smallHeading || ""}
        onChange={handleChange}
      />

      <TextField
        fullWidth
        label="Main Heading"
        margin="normal"
        name="mainHeading"
        value={formData.mainHeading || ""}
        onChange={handleChange}
      />

      <TextField
        fullWidth
        multiline
        rows={4}
        label="Sub Heading"
        margin="normal"
        name="subHeading"
        value={formData.subHeading || ""}
        onChange={handleChange}
      />

      <Button
        variant="outlined"
        component="label"
        sx={{ mt: 2 }}
      >
        Upload Hero Image
        <input hidden type="file" onChange={handleImageChange} />
      </Button>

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