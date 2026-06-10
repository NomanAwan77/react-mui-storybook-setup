const MuiButton = () => ({
  defaultProps: {
    variant: "contained",
  },
  styleOverrides: {
    root: {
      borderRadius: "20px",
      fontSize: "1rem",
      fontWeight: "800",
      textTransform: "capitalize",
      "&.MuiButton-sizeLarge": {
        fontSize: "1.25rem",
        padding: "10px 20px",
      },
      "&.MuiButton-sizeMedium": {
        padding: "14px 22px",
        fontSize: "16px",
        fontWeight: 700,
        lineHeight: "85%",
      },
    },
  },
});

export default MuiButton;
