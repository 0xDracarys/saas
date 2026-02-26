import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#6200EE', // M3 Purple
    },
    background: {
      default: '#f8fdff', // Surface Container High
      paper: '#ffffff',
    },
    text: {
      primary: '#1c1b1f',
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 500,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 20, // Stadium shape
          textTransform: 'none',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16, // 12dp rounded corners
          boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)', // Elevation 2
        },
      },
    },
  },
});

export default theme;
