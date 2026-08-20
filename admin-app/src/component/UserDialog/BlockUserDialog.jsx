import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Avatar,
    Box
} from "@mui/material";

import BlockIcon from "@mui/icons-material/Block";
import LockOpenIcon from "@mui/icons-material/LockOpen";

export default function BlockUserDialog({
    open,
    onClose,
    user,
    handleBlock
}) {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="xs"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    p: 1
                }
            }}
        >

            <DialogTitle
                sx={{
                    textAlign: "center",
                    pb: 1
                }}
            >
                <Avatar
                    sx={{
                        width: 65,
                        height: 65,
                        margin: "0 auto",
                        bgcolor: user?.isBlocked ? "#2e7d32" : "#d32f2f"
                    }}
                >
                    {user?.isBlocked ? (
                        <LockOpenIcon fontSize="large" />
                    ) : (
                        <BlockIcon fontSize="large" />
                    )}
                </Avatar>

                <Typography
                    variant="h6"
                    fontWeight={700}
                    mt={2}
                >
                    {user?.isBlocked
                        ? "Unblock User"
                        : "Block User"}
                </Typography>
            </DialogTitle>

            <DialogContent>

                <Typography
                    align="center"
                    color="text.secondary"
                >
                    {user?.isBlocked
                        ? `Are you sure you want to unblock ${user?.userName}?`
                        : `Are you sure you want to block ${user?.userName}?`}
                </Typography>

                <Box
                    sx={{
                        mt: 3,
                        p: 2,
                        bgcolor: "#f8f9fa",
                        borderRadius: 2,
                        border: "1px solid #e0e0e0"
                    }}
                >
                    <Typography variant="body2">
                        <strong style={{fontSize:"16px"}}>Email:</strong>{" "} {user?.email}
                    </Typography>

                    <Typography
                        variant="body2"
                        mt={1}
                    >
                        <strong style={{fontSize:"16px"}}>Role:</strong>{" "} {user?.role}
                    </Typography>
                </Box>

            </DialogContent>

            <DialogActions
                sx={{
                    justifyContent: "center",
                    pb: 3,
                    gap: 2
                }}
            >
                <Button
                    variant="outlined"
                    onClick={onClose}
                    sx={{
                        borderRadius: 2,
                        px: 4
                    }}
                >
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    color={user?.isBlocked ? "success" : "error"}
                    onClick={handleBlock}
                    sx={{
                        borderRadius: 2,
                        px: 4
                    }}
                >
                    {user?.isBlocked
                        ? "Unblock"
                        : "Block"}
                </Button>
            </DialogActions>

        </Dialog>
    );
}