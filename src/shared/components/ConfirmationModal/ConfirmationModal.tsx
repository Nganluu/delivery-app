import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  Typography,
  Box,
} from "@mui/material";
import { Close } from "@mui/icons-material";
import "./ConfirmationModal.scss";

export interface ConfirmationModalProps {
  open: boolean;
  title: string;
  content: string | React.ReactNode;
  cancelText?: string;
  confirmText?: string;
  confirmColor?: "primary" | "error" | "warning" | "info" | "success";
  onClose: () => void;
  onCancel: () => void;
  onConfirm: () => void;
  loading?: boolean;
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl";
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  open,
  title,
  content,
  cancelText = "Cancel",
  confirmText = "Confirm",
  confirmColor = "primary",
  onClose,
  onCancel,
  onConfirm,
  loading = false,
  maxWidth = "sm",
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth
      className="confirmation-modal"
    >
      <DialogTitle className="confirmation-modal__title">
        <Box className="confirmation-modal__title-container">
          <Typography variant="h6" component="span">
            {title}
          </Typography>
          <IconButton
            onClick={onClose}
            className="confirmation-modal__close-button"
            aria-label="Close"
            size="small"
          >
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>
      
      <DialogContent className="confirmation-modal__content">
        {typeof content === "string" ? (
          <Typography variant="body1">{content}</Typography>
        ) : (
          content
        )}
      </DialogContent>
      
      <DialogActions className="confirmation-modal__actions">
        <Button
          onClick={onCancel}
          variant="outlined"
          disabled={loading}
          className="confirmation-modal__cancel-button"
        >
          {cancelText}
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color={confirmColor}
          disabled={loading}
          className="confirmation-modal__confirm-button"
        >
          {loading ? "Loading..." : confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmationModal;
