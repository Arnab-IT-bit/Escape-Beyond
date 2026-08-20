import {
  Box,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useContact } from "../../hooks/homePageHooks";
import { updateContact } from "../../apis/homeApis";

export default function ContactEditor({fetchContact, onClose}) {
  const [formData, setFormData] = useState({
    address: "",
    email: "",
    phone: ""
  })

  const {loadContact, contactData} = useContact()
  useEffect(() => {
    setFormData(contactData)
  },[contactData])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = async() => {
    try {
      const data = {
        address: formData.address,
        email: formData.email,
        phone: formData.phone
      }
      await updateContact(formData._id, data)
      await fetchContact()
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
        Contact
      </Typography>

      <TextField
        fullWidth
        multiline
        rows={4}
        label="Address"
        margin="normal"
        name="address"
        value={formData?.address || ""}
        onChange={handleChange}
      />

      <TextField
        fullWidth
        label="Email"
        margin="normal"
        name="email"
        value={formData?.email || ""}
        onChange={handleChange}
      />

      <TextField
        fullWidth
        label="Phone"
        margin="normal"
        name="phone"
        value={formData?.phone || ""}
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