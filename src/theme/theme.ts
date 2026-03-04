import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2d5a4e',
      light: '#4a8074',
      dark: '#1a3a34',
    },
    secondary: {
      main: '#d4af37',
    },
    background: {
      default: '#f8f7f5',
      paper: '#ffffff',
    },
    text: {
      primary: '#2d2d2d',
      secondary: '#666666',
    },
  },
  typography: {
    fontFamily: "'Jost', sans-serif",
    h1: {
      fontFamily: "'Cormorant Garamond', serif",
      fontWeight: 300,
      letterSpacing: '0.05em',
      fontSize: '4.5rem',
    },
    h2: {
      fontFamily: "'Cormorant Garamond', serif",
      fontWeight: 300,
      letterSpacing: '0.04em',
      fontSize: '3.8rem',
    },
    h3: {
      fontFamily: "'Cormorant Garamond', serif",
      fontWeight: 400,
      letterSpacing: '0.03em',
      fontSize: '2.2rem',
    },
    h4: {
      fontFamily: "'Cormorant Garamond', serif",
      fontWeight: 300,
      fontSize: '1.8rem',
    },
    h5: {
      fontFamily: "'Cormorant Garamond', serif",
      fontWeight: 400,
      fontSize: '1.5rem',
    },
    h6: {
      fontFamily: "'Cormorant Garamond', serif",
      fontWeight: 400,
      fontSize: '1.3rem',
    },
    body1: {
      fontFamily: "'Jost', sans-serif",
      fontWeight: 300,
      lineHeight: 1.8,
      letterSpacing: '0.03em',
      fontSize: '1.1rem',
    },
    body2: {
      fontFamily: "'Jost', sans-serif",
      fontWeight: 300,
      letterSpacing: '0.05em',
      fontSize: '1.05rem',
    },
    button: {
      fontFamily: "'Jost', sans-serif",
      fontWeight: 400,
      letterSpacing: '0.15em',
      textTransform: 'uppercase' as const,
      fontSize: '0.85rem',
    },
    overline: {
      fontFamily: "'Jost', sans-serif",
      fontWeight: 400,
      letterSpacing: '0.3em',
      fontSize: '0.8rem',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          padding: '14px 42px',
          transition: 'all 0.3s ease',
        },
        outlined: {
          borderColor: '#2d5a4e',
          color: '#2d5a4e',
          '&:hover': {
            backgroundColor: '#2d5a4e',
            color: '#ffffff',
            borderColor: '#2d5a4e',
          },
        },
        contained: {
          backgroundColor: '#2d5a4e',
          color: '#ffffff',
          '&:hover': {
            backgroundColor: '#1a3a34',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 0,
            '& fieldset': {
              borderColor: 'rgba(45, 90, 78, 0.3)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(45, 90, 78, 0.6)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#2d5a4e',
            },
          },
          '& .MuiInputLabel-root': {
            letterSpacing: '0.1em',
            fontSize: '0.9rem',
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: '#2d5a4e',
          },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: 'rgba(45, 90, 78, 0.2)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'transparent',
          boxShadow: 'none',
        },
      },
    },
  },
})
