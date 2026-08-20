import { createContext, useContext, useState } from "react";
import CustomSnackbar from "./CustomSnackbar";

const SnackbarContext = createContext();

export const SnackbarProvider = ({ children }) => {
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const showSnackbar = (
        message,
        severity = "success"
    ) => {
        setSnackbar({
            open: true,
            message,
            severity,
        });
    };

    const handleClose = () => {
        setSnackbar((prev) => ({
            ...prev,
            open: false,
        }));
    };

    return (
        <SnackbarContext.Provider
            value={{ showSnackbar }}
        >
            {children}

            <CustomSnackbar
                open={snackbar.open}
                message={snackbar.message}
                severity={snackbar.severity}
                onClose={handleClose}
            />
        </SnackbarContext.Provider>
    );
};

export const useSnackbar = () =>
    useContext(SnackbarContext);