import {
    Avatar,
    Box,
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Grid,
    IconButton,
    Typography,
    styled,
} from "@mui/material";
import {
    PersonOutline,
    EmailOutlined,
    BadgeOutlined,
    CalendarTodayOutlined,
    CheckCircleOutline,
    
} from "@mui/icons-material";
import CloseIcon from "@mui/icons-material/Close";
const StyledDialog = styled(Dialog)({
    "& .MuiPaper-root": {
        borderRadius: 24,
        width: "800px",
        maxWidth: "95vw",
        overflow: "hidden",
        padding:"10px"
    },
});

const AvatarWrapper = styled(Box)({
    display: "flex",
    justifyContent: "center",
    marginBottom: 20,
});



export default function UserDetailsDialog({
    open,
    onClose,
    user,
}) {
    if (!user) return null;

    return (
        <StyledDialog
            open={open}
            onClose={onClose}
            sx={{padding:"10px"}}
            fullWidth
        >
            <DialogTitle
    sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        
    }}
>
    <Box>
        <Typography variant="h5" sx={{
    fontFamily: '"Cormorant Garamond", serif',
    fontSize: "40px",
    fontWeight: 700,
    color: "#1F2A44",
  }}
>
            User Details
        </Typography>

        <Typography color="text.secondary"  sx={{fontFamily: '"Kumbh Sans", sans-serif;',fontSize:"14px"}}>
            View complete information about this user
        </Typography>
    </Box>

    <IconButton onClick={onClose}>
        <CloseIcon />
    </IconButton>
</DialogTitle>

            

            <DialogContent sx={{  p: 0,
        overflow: "hidden", }}>

    <Box
        sx={{
            display: "flex",
            gap: 3,
            flexWrap: "wrap",
        }}
    >

        {/* LEFT PANEL */}

        <Box
            sx={{
                flex: 1,
                minWidth: 230,
                bgcolor: "#f7faff",
                borderRadius: 4,
                p: 3,
                textAlign: "center",
                border: "1px solid #edf2f7",
            }}
        >

            <Avatar
                sx={{
                    width: 120,
                    height: 120,
                    mx: "auto",
                    mb: 2,
                    fontSize: 50,
                    fontWeight: 700,
                    background:
                        "linear-gradient(135deg,#2563eb,#4f46e5)",
                    boxShadow:
                        "0 10px 25px rgba(37,99,235,.35)",
                }}
            >
                {user.userName?.charAt(0).toUpperCase()}
            </Avatar>

            <Typography
                variant="h5"
                fontWeight={700}
                sx={{fontFamily: '"Cormorant Garamond", serif',fontSize:"30px"}}
            >
                {user.userName}
            </Typography>

            <Chip
                label={user.role}
                color="primary"
                sx={{
                    mt: 2,
                    borderRadius: 2,
                    px: 1,
                }}
            />

            <Box
                sx={{
                    mt: 4,
                    p: 2,
                    borderRadius: 3,
                    bgcolor: "#ecfdf5",
                    border:
                        "1px solid #bbf7d0",
                }}
            >

                <Typography
                    variant="caption"
                    color="text.secondary"
                >
                    ACCOUNT STATUS
                </Typography>

                <Typography
                    variant="h6"
                    color={
                        user.isBlocked
                            ? "error.main"
                            : "success.main"
                    }
                    sx={{fontFamily: '"Cormorant Garamond", serif',fontSize:"30px"}}
                    fontWeight={700}
                >
                    {user.isBlocked
                        ? "Blocked"
                        : "Active"}
                </Typography>

            </Box>

        </Box>

        {/* RIGHT PANEL */}

        <Box
            sx={{
                flex: 2,
                minWidth: 320,
            }}
        >

            {[
                {
                    icon: <PersonOutline color="primary" />,
                    title: "Username",
                    value: user.userName,
                },
                {
                    icon: <EmailOutlined color="secondary" />,
                    title: "Email",
                    value: user.email,
                },
                {
                    icon: <BadgeOutlined color="warning" />,
                    title: "User ID",
                    value: user.id,
                },
                {
                    icon: (
                        <CalendarTodayOutlined color="success" />
                    ),
                    title: "Joined",
                    value: new Date(
                        user.dateJoined
                    ).toLocaleDateString(),
                },
                {
                    icon: (
                        <CheckCircleOutline
                            color={
                                user.isBlocked
                                    ? "error"
                                    : "success"
                            }
                        />
                    ),
                    title: "Status",
                    value: (
                        <Chip
                            label={
                                user.isBlocked
                                    ? "Blocked"
                                    : "Active"
                            }
                            color={
                                user.isBlocked
                                    ? "error"
                                    : "success"
                            }
                            sx={{
                                borderRadius: 5,
                            }}
                        />
                    ),
                },
            ].map((item, index) => (
                <Box
                    key={index}
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        p: 2.5,
                        mb: 2,
                        border: "1px solid #edf2f7",
                        borderRadius: 3,
                        bgcolor: "#fff",
                    }}
                >

                    <Box>{item.icon}</Box>

                    <Box sx={{ flex: 1 }}>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{fontFamily: '"Cormorant Garamond", serif',fontSize:"20px"}}
                        >
                            {item.title}
                        </Typography>

                        {typeof item.value === "string" ? (
                            <Typography
                                fontWeight={600}
                                sx={{fontFamily: '"Kumbh Sans", sans-serif;',fontSize:"14px"}}
                            >
                                {item.value}
                            </Typography>
                        ) : (
                            item.value
                        )}
                    </Box>

                </Box>
            ))}

        </Box>

    </Box>

</DialogContent>
           
        </StyledDialog>
    );
}