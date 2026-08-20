import {
    Alert,
    Slide,
    Snackbar,
} from "@mui/material";

function SlideTransition(props) {
    return <Slide {...props} direction="left" />;
}

export default function CustomSnackbar({
    open,
    message,
    severity,
    onClose,
}) {
    return (
        <Snackbar
            open={open}
            autoHideDuration={3000}
            onClose={onClose}
            anchorOrigin={{
                vertical: "top",
                horizontal: "right",
            }}
            TransitionComponent={SlideTransition}
        >
            <Alert
                onClose={onClose}
                severity={severity}
                variant="filled"
                sx={{
                    width: "100%",
                    fontSize: "15px",
                    fontWeight: 500,
                    borderRadius: "12px",
                    boxShadow:
                        "0px 8px 20px rgba(0,0,0,.18)",
                }}
            >
                {message}
            </Alert>
        </Snackbar>
    );
}