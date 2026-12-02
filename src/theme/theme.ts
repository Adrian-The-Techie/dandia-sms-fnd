import { createTheme, alpha, type ThemeOptions } from '@mui/material/styles';

// Dandia brand colours. Shapes, type and surfaces follow the marketing site (see globals.css).
const BLUE = '#0A66C2';
const BLUE_700 = '#08549F';
const BLUE_50 = '#F3F7FC';
const RED = '#E12228';
const GREEN = '#2B9348';
const INK = '#0F172A';
const MUTED = '#556070';
const LINE = 'rgba(15,23,42,0.1)';
const LINE_STRONG = 'rgba(15,23,42,0.2)';
const FONT = 'var(--font-outfit), "Outfit", system-ui, sans-serif';

const theme = createTheme({
  palette: {
    primary: {
      main: BLUE,
      light: alpha(BLUE, 0.08),
      dark: BLUE_700,
      contrastText: '#ffffff',
    },
    secondary: {
      main: GREEN,
    },
    error: {
      main: RED,
    },
    background: {
      default: BLUE_50,
      paper: '#FFFFFF',
    },
    text: {
      primary: INK,
      secondary: MUTED,
    },
    divider: LINE,
  },
  typography: {
    fontFamily: FONT,
    h1: { fontWeight: 700, fontSize: '2.25rem', lineHeight: 1.15, letterSpacing: '-0.03em' },
    h2: { fontWeight: 700, fontSize: '1.5rem', lineHeight: 1.25, letterSpacing: '-0.025em' },
    h3: { fontWeight: 600, fontSize: '1.25rem', lineHeight: 1.35, letterSpacing: '-0.02em' },
    h4: { fontWeight: 600, fontSize: '1.125rem' },
    h5: { fontWeight: 600, fontSize: '1rem' },
    h6: { fontWeight: 600, fontSize: '0.875rem' },
    subtitle1: { fontWeight: 500, fontSize: '0.9375rem', color: MUTED },
    subtitle2: { fontWeight: 600, fontSize: '0.8125rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: BLUE },
    body1: { fontSize: '0.9375rem', lineHeight: 1.6 },
    body2: { fontSize: '0.875rem', lineHeight: 1.5 },
    caption: { fontSize: '0.75rem', letterSpacing: '0.03em' },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: '0.01em' },
  },
  shape: { borderRadius: 12 },
  shadows: [
    'none',
    '0 1px 2px 0 rgba(0,0,0,0.05)',
    '0 1px 3px 0 rgba(0,0,0,0.08), 0 1px 2px -1px rgba(0,0,0,0.05)',
    '0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.04)',
    '0 10px 15px -3px rgba(0,0,0,0.07), 0 4px 6px -4px rgba(0,0,0,0.04)',
    '0 20px 25px -5px rgba(0,0,0,0.07), 0 8px 10px -6px rgba(0,0,0,0.04)',
    ...Array<string>(19).fill('none'),
  ] as ThemeOptions['shadows'],
  components: {
    MuiButton: {
      variants: [
        {
          props: { variant: 'contained', color: 'primary' },
          style: {
            '&:hover': { backgroundColor: BLUE_700 },
          },
        },
      ],
      styleOverrides: {
        root: {
          borderRadius: 999,
          padding: '8px 18px',
          fontSize: '0.875rem',
          boxShadow: 'none',
          transition: 'transform .2s ease, background-color .2s ease, color .2s ease, border-color .2s ease',
          '&:hover': { boxShadow: 'none', transform: 'translateY(-1px)' },
          '&.Mui-disabled': { transform: 'none' },
        },
        outlined: {
          borderColor: LINE,
          borderWidth: 1.5,
          color: INK,
          '&:hover': { borderColor: BLUE, color: BLUE, backgroundColor: 'transparent' },
        },
        text: { '&:hover': { transform: 'none' } },
        sizeLarge: { padding: '12px 24px', fontSize: '0.9375rem' },
        sizeSmall: { padding: '5px 14px', fontSize: '0.8125rem' },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          border: `1px solid ${LINE}`,
          backgroundImage: 'none',
        },
        rounded: { borderRadius: 20 },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          border: `1px solid ${LINE}`,
          borderRadius: 20,
          '&:hover': { borderColor: LINE_STRONG },
          transition: 'border-color 150ms ease',
        },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined', size: 'small', fullWidth: true },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            fontSize: '0.9375rem',
            borderRadius: 14,
            backgroundColor: '#fff',
            '& fieldset': { borderColor: LINE },
            '&:hover fieldset': { borderColor: LINE_STRONG },
            '&.Mui-focused': { boxShadow: `0 0 0 4px ${alpha(BLUE, 0.12)}` },
            '&.Mui-focused fieldset': { borderColor: BLUE, borderWidth: 1.5 },
          },
          '& .MuiInputLabel-root': { fontSize: '0.875rem', color: MUTED },
          '& .MuiInputLabel-root.Mui-focused': { color: BLUE },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        outlined: { fontSize: '0.9375rem' },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-head': {
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: MUTED,
            backgroundColor: BLUE_50,
            borderBottom: `1px solid ${LINE}`,
            padding: '10px 16px',
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
          borderBottom: `1px solid ${alpha(INK, 0.06)}`,
          padding: '14px 16px',
          color: INK,
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': { backgroundColor: BLUE_50 },
          '&:last-child td': { border: 0 },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontSize: '0.75rem',
          fontWeight: 600,
          height: 24,
          borderRadius: 999,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
          borderRadius: 14,
          '& .MuiAlert-message': { padding: '2px 0' },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: LINE },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          margin: '1px 0',
          padding: '7px 12px',
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontSize: '0.75rem',
          backgroundColor: INK,
          borderRadius: 8,
          padding: '5px 10px',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          border: `1px solid ${LINE}`,
          borderRadius: 24,
          boxShadow: '0 30px 70px -25px rgba(15,23,42,0.35)',
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          border: `1px solid ${LINE}`,
          borderRadius: 14,
          boxShadow: '0 10px 30px -14px rgba(15,23,42,0.25)',
          marginTop: 4,
          minWidth: 180,
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
          borderRadius: 8,
          margin: '2px 6px',
          padding: '6px 10px',
        },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(12px)',
          borderBottom: `1px solid ${LINE}`,
          color: INK,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          border: 'none',
          borderRight: `1px solid ${LINE}`,
          boxShadow: 'none',
        },
      },
    },
    MuiBadge: {
      styleOverrides: {
        badge: {
          fontSize: '0.65rem',
          fontWeight: 700,
          minWidth: 16,
          height: 16,
        },
      },
    },
  },
});

export default theme;
