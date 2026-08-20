

import { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Avatar,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Chip,
  Grid,
  Paper,
  Tooltip,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import YouTubeIcon from "@mui/icons-material/YouTube";
import FacebookIcon from "@mui/icons-material/Facebook";
import GitHubIcon from "@mui/icons-material/GitHub";
import PinterestIcon from "@mui/icons-material/Pinterest";
import MusicNoteIcon from "@mui/icons-material/MusicNote";

export default function AboutEditor() {
    const PLATFORMS = [
  { id: "instagram", name: "Instagram", icon: <InstagramIcon />, color: "#E1306C", bg: "#fce4ec" },
  { id: "twitter",   name: "X / Twitter", icon: <TwitterIcon />,   color: "#000000", bg: "#f5f5f5" },
  { id: "linkedin",  name: "LinkedIn",    icon: <LinkedInIcon />,  color: "#0077B5", bg: "#e3f2fd" },
  { id: "youtube",   name: "YouTube",     icon: <YouTubeIcon />,   color: "#FF0000", bg: "#ffebee" },
  { id: "facebook",  name: "Facebook",    icon: <FacebookIcon />,  color: "#1877F2", bg: "#e8f4fd" },
  { id: "tiktok",    name: "TikTok",      icon: <MusicNoteIcon />, color: "#010101", bg: "#f3e5f5" },
  { id: "pinterest", name: "Pinterest",   icon: <PinterestIcon />, color: "#E60023", bg: "#fce4ec" },
  { id: "github",    name: "GitHub",      icon: <GitHubIcon />,    color: "#333333", bg: "#f5f5f5" },
];
 const [accounts, setAccounts] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [handle, setHandle] = useState("");
 
  const handleOpen = () => {
    setSelectedPlatform(null);
    setHandle("");
    setOpen(true);
  };
 
  const handleClose = () => setOpen(false);
 
  const handleAdd = () => {
    if (!selectedPlatform || !handle.trim()) return;
    setAccounts((prev) => [
      ...prev,
      { id: Date.now(), platform: selectedPlatform, handle: handle.trim() },
    ]);
    handleClose();
  };
 
  const handleRemove = (id) => {
    setAccounts((prev) => prev.filter((a) => a.id !== id));
  };
  return (
    
    <Box>
      <Typography
        variant="h6"
        mb={2}
      >
        About Section
      </Typography>

      <TextField
        fullWidth
        label="Name"
        margin="normal"
      />

     

      <TextField
        fullWidth
        multiline
        rows={3}
        label="Description"
        margin="normal"
      />
     

      <Button
        variant="outlined"
        component="label"
        sx={{ mt: 2 }}
      >
        Upload CEO Image
        <input hidden type="file" />
      </Button>
        <Box sx={{ maxWidth: 520, mx: "auto", py: 4, px: 2 }}>
      <Typography
        variant="overline"
        sx={{ color: "text.secondary", letterSpacing: "0.08em", display: "block", mb: 1.5 }}
      >
        Connected accounts
      </Typography>
 
      {accounts.length === 0 ? (
        <Typography
          variant="body2"
          sx={{ color: "text.disabled", textAlign: "center", py: 3 }}
        >
          No accounts added yet
        </Typography>
      ) : (
        <List disablePadding sx={{ mb: 2 }}>
          {accounts.map((acc) => (
            <ListItem
              key={acc.id}
              disablePadding
              sx={{
                mb: 1,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                px: 1.5,
                py: 0.75,
                bgcolor: "background.paper",
              }}
              secondaryAction={
                <Tooltip title="Remove">
                  <IconButton
                    edge="end"
                    size="small"
                    onClick={() => handleRemove(acc.id)}
                    aria-label={`Remove ${acc.platform.name} account`}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              }
            >
              <ListItemAvatar sx={{ minWidth: 44 }}>
                <Avatar
                  sx={{
                    width: 34,
                    height: 34,
                    bgcolor: acc.platform.bg,
                    color: acc.platform.color,
                    borderRadius: 1.5,
                  }}
                >
                  {acc.platform.icon}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Typography variant="body2" fontWeight={500}>
                    {acc.platform.name}
                  </Typography>
                }
                secondary={
                  <Typography variant="caption" color="text.secondary">
                    {acc.handle}
                  </Typography>
                }
              />
            </ListItem>
          ))}
        </List>
      )}
 
      <Button
        fullWidth
        variant="outlined"
        startIcon={
          <Box
            sx={{
              width: 22,
              height: 22,
              borderRadius: "50%",
              bgcolor: "primary.50",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <AddIcon fontSize="small" color="primary" />
          </Box>
        }
        onClick={handleOpen}
        sx={{
          borderStyle: "dashed",
          borderRadius: 2,
          py: 1.25,
          color: "text.secondary",
          borderColor: "divider",
          fontWeight: 500,
          "&:hover": {
            borderStyle: "dashed",
            borderColor: "text.primary",
            color: "text.primary",
            bgcolor: "action.hover",
          },
        }}
      >
        Add social account
      </Button>
 
      <Dialog
        open={open}
        onClose={handleClose}
        PaperProps={{ sx: { borderRadius: 3, width: 360, maxWidth: "95vw" } }}
      >
        <DialogTitle sx={{ pb: 1, fontWeight: 500, fontSize: "1rem" }}>
          Add social account
          <IconButton
            aria-label="close"
            onClick={handleClose}
            size="small"
            sx={{ position: "absolute", right: 12, top: 12, color: "text.secondary" }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
 
        <DialogContent sx={{ pt: 1 }}>
          <Grid container spacing={1} sx={{ mb: 2 }}>
            {PLATFORMS.map((p) => {
              const isSelected = selectedPlatform?.id === p.id;
              return (
                <Grid item xs={6} key={p.id}>
                  <Paper
                    variant="outlined"
                    onClick={() => setSelectedPlatform(p)}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      px: 1.5,
                      py: 1,
                      cursor: "pointer",
                      borderRadius: 2,
                      borderColor: isSelected ? "primary.main" : "divider",
                      borderWidth: isSelected ? 2 : 1,
                      bgcolor: isSelected ? "primary.50" : "background.paper",
                      transition: "all 0.15s",
                      "&:hover": {
                        borderColor: "text.primary",
                        bgcolor: "action.hover",
                      },
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 28,
                        height: 28,
                        bgcolor: p.bg,
                        color: p.color,
                        borderRadius: 1,
                        "& .MuiSvgIcon-root": { fontSize: 16 },
                      }}
                    >
                      {p.icon}
                    </Avatar>
                    <Typography
                      variant="body2"
                      fontWeight={500}
                      noWrap
                      sx={{ color: isSelected ? "primary.main" : "text.primary" }}
                    >
                      {p.name}
                    </Typography>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
 
          <TextField
            fullWidth
            size="small"
            label="@username or profile URL"
            value={handle}
            onChange={(e) => setHandle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
          />
        </DialogContent>
 
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button onClick={handleClose} color="inherit" size="small" sx={{ borderRadius: 2 }}>
            Cancel
          </Button>
          <Button
            onClick={handleAdd}
            variant="contained"
            size="small"
            disabled={!selectedPlatform || !handle.trim()}
            startIcon={<AddIcon />}
            sx={{ borderRadius: 2 }}
          >
            Add account
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
      <Button
        fullWidth
        variant="contained"
        sx={{ mt: 3 }}
      >
        Save Changes
      </Button>
    </Box>
  );
}