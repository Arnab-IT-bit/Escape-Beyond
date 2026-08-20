import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Typography,
    styled,
    Box,
} from "@mui/material";

import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";

const StyledDialog = styled(Dialog)({
    "& .MuiPaper-root": {
        width: 420,
        borderRadius: 24,
        overflow: "hidden",
        boxShadow: "0 20px 50px rgba(0,0,0,.15)",
    },
});

const StyledTitle = styled(DialogTitle)({
    display: "flex",
    alignItems: "center",
    gap: 12,
    fontSize: 28,
    fontWeight: 700,
    color: "#1E293B",
    fontFamily: '"Cormorant Garamond", serif',
    padding: "24px 30px 12px",
});

const CancelButton = styled(Button)({
    textTransform: "none",
    borderRadius: 12,
    padding: "10px 26px",
    fontWeight: 600,
    fontSize: 16,
});

const DeleteButton = styled(Button)({
    textTransform: "none",
    borderRadius: 12,
    padding: "10px 26px",
    fontWeight: 600,
    fontSize: 16,
    background: "#DC2626",

    "&:hover": {
        background: "#B91C1C",
    },
});

export default function DeleteUserDialog({
    open,
    onClose,
    onDelete,
}) {

    return (
        <StyledDialog
            open={open}
            onClose={onClose}
        >

            <StyledTitle>

                <WarningAmberRoundedIcon
                    sx={{
                        color: "#DC2626",
                        fontSize: 34,
                    }}
                />

                Delete User

            </StyledTitle>

            <DialogContent sx={{ px: 4, pb: 1 }}>

                <Box
                    sx={{
                        bgcolor: "#FEF2F2",
                        border: "1px solid #FECACA",
                        borderRadius: 3,
                        p: 2.5,
                    }}
                >

                    <Typography
                        sx={{
                            fontWeight: 600,
                            fontSize: 18,
                            color: "#1E293B",
                            mb: 1,
                        }}
                    >
                        Are you sure?
                    </Typography>

                    <Typography
                        sx={{
                            color: "#64748B",
                            lineHeight: 1.8,
                        }}
                    >
                        You are about to permanently delete this user.
                        This action cannot be undone.
                    </Typography>

                </Box>

            </DialogContent>

            <DialogActions
                sx={{
                    px: 4,
                    pb: 3,
                    pt: 2,
                }}
            >

                <CancelButton
                    variant="outlined"
                    onClick={onClose}
                >
                    Cancel
                </CancelButton>

                <DeleteButton
                    variant="contained"
                    onClick={onDelete}
                >
                    Delete User
                </DeleteButton>

            </DialogActions>

        </StyledDialog>
    );
}