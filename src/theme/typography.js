// Professional Typography Configuration
export const typography = {
  fontFamily: [
    'Inter',
    'Roboto',
    '-apple-system',
    'BlinkMacSystemFont',
    '"Segoe UI"',
    '"Helvetica Neue"',
    'Arial',
    'sans-serif',
    '"Apple Color Emoji"',
    '"Segoe UI Emoji"',
    '"Segoe UI Symbol"',
  ].join(','),
  
  fontWeightLight: 300,
  fontWeightRegular: 400,
  fontWeightMedium: 500,
  fontWeightBold: 700,
  
  // Heading Styles
  h1: {
    fontSize: '3.5rem',
    fontWeight: 700,
    lineHeight: 1.2,
    letterSpacing: '-0.01562em',
    color: 'rgba(0, 0, 0, 0.87)',
    '@media (max-width:600px)': {
      fontSize: '2.5rem',
    },
  },
  
  h2: {
    fontSize: '2.75rem',
    fontWeight: 700,
    lineHeight: 1.2,
    letterSpacing: '-0.00833em',
    color: 'rgba(0, 0, 0, 0.87)',
    '@media (max-width:600px)': {
      fontSize: '2rem',
    },
  },
  
  h3: {
    fontSize: '2.25rem',
    fontWeight: 600,
    lineHeight: 1.3,
    letterSpacing: '0em',
    color: 'rgba(0, 0, 0, 0.87)',
    '@media (max-width:600px)': {
      fontSize: '1.75rem',
    },
  },
  
  h4: {
    fontSize: '1.75rem',
    fontWeight: 600,
    lineHeight: 1.3,
    letterSpacing: '0.00735em',
    color: 'rgba(0, 0, 0, 0.87)',
    '@media (max-width:600px)': {
      fontSize: '1.5rem',
    },
  },
  
  h5: {
    fontSize: '1.5rem',
    fontWeight: 600,
    lineHeight: 1.4,
    letterSpacing: '0em',
    color: 'rgba(0, 0, 0, 0.87)',
    '@media (max-width:600px)': {
      fontSize: '1.25rem',
    },
  },
  
  h6: {
    fontSize: '1.25rem',
    fontWeight: 600,
    lineHeight: 1.4,
    letterSpacing: '0.0075em',
    color: 'rgba(0, 0, 0, 0.87)',
    '@media (max-width:600px)': {
      fontSize: '1.125rem',
    },
  },
  
  // Subtitle Styles
  subtitle1: {
    fontSize: '1.125rem',
    fontWeight: 500,
    lineHeight: 1.6,
    letterSpacing: '0.00938em',
    color: 'rgba(0, 0, 0, 0.87)',
  },
  
  subtitle2: {
    fontSize: '1rem',
    fontWeight: 500,
    lineHeight: 1.6,
    letterSpacing: '0.00714em',
    color: 'rgba(0, 0, 0, 0.6)',
  },
  
  // Body Text Styles
  body1: {
    fontSize: '1rem',
    fontWeight: 400,
    lineHeight: 1.6,
    letterSpacing: '0.00938em',
    color: 'rgba(0, 0, 0, 0.87)',
  },
  
  body2: {
    fontSize: '0.875rem',
    fontWeight: 400,
    lineHeight: 1.6,
    letterSpacing: '0.01071em',
    color: 'rgba(0, 0, 0, 0.6)',
  },
  
  // Button Text
  button: {
    fontSize: '0.875rem',
    fontWeight: 600,
    lineHeight: 1.6,
    letterSpacing: '0.02857em',
    textTransform: 'none',
    color: 'rgba(0, 0, 0, 0.87)',
  },
  
  // Caption Text
  caption: {
    fontSize: '0.75rem',
    fontWeight: 400,
    lineHeight: 1.6,
    letterSpacing: '0.03333em',
    color: 'rgba(0, 0, 0, 0.6)',
  },
  
  // Overline Text
  overline: {
    fontSize: '0.75rem',
    fontWeight: 500,
    lineHeight: 2.66,
    letterSpacing: '0.08333em',
    textTransform: 'uppercase',
    color: 'rgba(0, 0, 0, 0.6)',
  },
  
  // Custom Typography Variants
  display1: {
    fontSize: '4rem',
    fontWeight: 700,
    lineHeight: 1.2,
    letterSpacing: '-0.02em',
    color: 'rgba(0, 0, 0, 0.87)',
    '@media (max-width:600px)': {
      fontSize: '3rem',
    },
  },
  
  display2: {
    fontSize: '3rem',
    fontWeight: 600,
    lineHeight: 1.2,
    letterSpacing: '-0.01em',
    color: 'rgba(0, 0, 0, 0.87)',
    '@media (max-width:600px)': {
      fontSize: '2.25rem',
    },
  },
  
  // Dashboard specific typography
  dashboardTitle: {
    fontSize: '2rem',
    fontWeight: 700,
    lineHeight: 1.3,
    color: 'rgba(0, 0, 0, 0.87)',
    marginBottom: '1rem',
  },
  
  cardTitle: {
    fontSize: '1.125rem',
    fontWeight: 600,
    lineHeight: 1.4,
    color: 'rgba(0, 0, 0, 0.87)',
    marginBottom: '0.5rem',
  },
  
  metricValue: {
    fontSize: '2.5rem',
    fontWeight: 700,
    lineHeight: 1.2,
    color: 'rgba(0, 0, 0, 0.87)',
  },
  
  metricLabel: {
    fontSize: '0.875rem',
    fontWeight: 500,
    lineHeight: 1.4,
    color: 'rgba(0, 0, 0, 0.6)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
};
