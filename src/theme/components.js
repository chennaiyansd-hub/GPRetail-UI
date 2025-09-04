// Professional Material UI Component Overrides
export const components = {
  // MuiCssBaseline
  MuiCssBaseline: {
    styleOverrides: {
      root: {
        '*': {
          boxSizing: 'border-box',
        },
        html: {
          MozOsxFontSmoothing: 'grayscale',
          WebkitFontSmoothing: 'antialiased',
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100%',
          width: '100%',
        },
        body: {
          display: 'flex',
          flex: '1 1 auto',
          flexDirection: 'column',
          minHeight: '100%',
          width: '100%',
        },
        '#root': {
          display: 'flex',
          flex: '1 1 auto',
          flexDirection: 'column',
          height: '100%',
          width: '100%',
        },
        // Scrollbar Styling
        '::-webkit-scrollbar': {
          width: '8px',
          height: '8px',
        },
        '::-webkit-scrollbar-track': {
          backgroundColor: '#f1f1f1',
          borderRadius: '4px',
        },
        '::-webkit-scrollbar-thumb': {
          backgroundColor: '#c1c1c1',
          borderRadius: '4px',
          '&:hover': {
            backgroundColor: '#a8a8a8',
          },
        },
      },
    },
  },
  
  // MuiAppBar
  MuiAppBar: {
    styleOverrides: {
      root: {
        backgroundColor: '#ffffff',
        backgroundImage: 'none',
        color: '#212121',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        borderBottom: '1px solid #e0e0e0',
        '&.MuiAppBar-positionSticky': {
          top: 0,
          zIndex: 1100,
        },
      },
    },
  },
  
  // MuiDrawer
  MuiDrawer: {
    styleOverrides: {
      paper: {
        backgroundColor: '#ffffff',
        borderRight: '1px solid #e0e0e0',
        boxShadow: '2px 0 8px rgba(0, 0, 0, 0.1)',
      },
      paperAnchorLeft: {
        borderRight: '1px solid #e0e0e0',
      },
    },
  },
  
  // MuiButton
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: '8px',
        textTransform: 'none',
        fontWeight: 600,
        fontSize: '0.875rem',
        padding: '10px 20px',
        minHeight: '42px',
        boxShadow: 'none',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          transform: 'translateY(-1px)',
        },
        '&:active': {
          transform: 'translateY(0)',
        },
      },
      contained: {
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        '&:hover': {
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
        },
      },
      outlined: {
        borderWidth: '2px',
        '&:hover': {
          borderWidth: '2px',
          backgroundColor: 'rgba(25, 118, 210, 0.04)',
        },
      },
      text: {
        '&:hover': {
          backgroundColor: 'rgba(25, 118, 210, 0.04)',
        },
      },
      sizeLarge: {
        padding: '12px 24px',
        fontSize: '1rem',
        minHeight: '48px',
      },
      sizeSmall: {
        padding: '6px 16px',
        fontSize: '0.8125rem',
        minHeight: '36px',
      },
    },
  },
  
  // MuiCard
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: '16px',
        boxShadow: '0 2px 16px rgba(0, 0, 0, 0.08)',
        border: '1px solid #f0f0f0',
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
          transform: 'translateY(-2px)',
        },
      },
    },
  },
  
  // MuiCardContent
  MuiCardContent: {
    styleOverrides: {
      root: {
        padding: '24px',
        '&:last-child': {
          paddingBottom: '24px',
        },
      },
    },
  },
  
  // MuiPaper
  MuiPaper: {
    styleOverrides: {
      root: {
        borderRadius: '12px',
        backgroundColor: '#ffffff',
      },
      elevation1: {
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
      },
      elevation2: {
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
      },
      elevation3: {
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
      },
      elevation4: {
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  
  // MuiListItemButton
  MuiListItemButton: {
    styleOverrides: {
      root: {
        borderRadius: '12px',
        margin: '4px 8px',
        padding: '12px 16px',
        transition: 'all 0.2s ease-in-out',
        '&.Mui-selected': {
          backgroundColor: '#1976d2',
          color: '#ffffff',
          boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
          '& .MuiListItemIcon-root': {
            color: '#ffffff',
          },
          '& .MuiListItemText-primary': {
            fontWeight: 600,
          },
          '&:hover': {
            backgroundColor: '#1565c0',
            boxShadow: '0 6px 16px rgba(25, 118, 210, 0.4)',
          },
        },
        '&:hover': {
          backgroundColor: 'rgba(25, 118, 210, 0.04)',
          transform: 'translateX(4px)',
        },
      },
    },
  },
  
  // MuiListItemIcon
  MuiListItemIcon: {
    styleOverrides: {
      root: {
        minWidth: '40px',
        color: 'rgba(0, 0, 0, 0.6)',
        transition: 'all 0.2s ease-in-out',
      },
    },
  },
  
  // MuiTextField
  MuiTextField: {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: '8px',
          backgroundColor: '#fafafa',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            backgroundColor: '#f5f5f5',
          },
          '&.Mui-focused': {
            backgroundColor: '#ffffff',
            boxShadow: '0 0 0 2px rgba(25, 118, 210, 0.2)',
          },
        },
      },
    },
  },
  
  // MuiChip
  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: '20px',
        fontWeight: 500,
        fontSize: '0.8125rem',
        height: '28px',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          transform: 'scale(1.05)',
        },
      },
      filled: {
        '&.MuiChip-colorPrimary': {
          backgroundColor: '#e3f2fd',
          color: '#1976d2',
        },
        '&.MuiChip-colorSecondary': {
          backgroundColor: '#e0f2f1',
          color: '#00695c',
        },
      },
    },
  },
  
  // MuiAvatar
  MuiAvatar: {
    styleOverrides: {
      root: {
        fontWeight: 600,
        backgroundColor: '#1976d2',
        color: '#ffffff',
        border: '2px solid #ffffff',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  
  // MuiIconButton
  MuiIconButton: {
    styleOverrides: {
      root: {
        borderRadius: '8px',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          backgroundColor: 'rgba(25, 118, 210, 0.04)',
          transform: 'scale(1.1)',
        },
      },
    },
  },
  
  // MuiTooltip
  MuiTooltip: {
    styleOverrides: {
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        color: '#ffffff',
        fontSize: '0.75rem',
        fontWeight: 500,
        borderRadius: '6px',
        padding: '8px 12px',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
      },
      arrow: {
        color: 'rgba(0, 0, 0, 0.9)',
      },
    },
  },
  
  // MuiTableHead
  MuiTableHead: {
    styleOverrides: {
      root: {
        backgroundColor: '#f8f9fa',
        '& .MuiTableCell-root': {
          fontWeight: 600,
          fontSize: '0.875rem',
          color: '#424242',
          borderBottom: '2px solid #e0e0e0',
        },
      },
    },
  },
  
  // MuiTableCell
  MuiTableCell: {
    styleOverrides: {
      root: {
        padding: '16px',
        borderBottom: '1px solid #f0f0f0',
      },
      head: {
        fontWeight: 600,
        color: '#424242',
      },
    },
  },
  
  // MuiTableRow
  MuiTableRow: {
    styleOverrides: {
      root: {
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          backgroundColor: '#f8f9fa',
        },
        '&.Mui-selected': {
          backgroundColor: 'rgba(25, 118, 210, 0.04)',
        },
      },
    },
  },
  
  // MuiLinearProgress
  MuiLinearProgress: {
    styleOverrides: {
      root: {
        borderRadius: '4px',
        height: '6px',
        backgroundColor: '#e0e0e0',
      },
      bar: {
        borderRadius: '4px',
      },
    },
  },
  
  // MuiSnackbar
  MuiSnackbar: {
    styleOverrides: {
      root: {
        '& .MuiSnackbarContent-root': {
          borderRadius: '8px',
          fontWeight: 500,
        },
      },
    },
  },
  
  // MuiDialog
  MuiDialog: {
    styleOverrides: {
      paper: {
        borderRadius: '16px',
        boxShadow: '0 24px 48px rgba(0, 0, 0, 0.2)',
      },
    },
  },
  
  // MuiDialogTitle
  MuiDialogTitle: {
    styleOverrides: {
      root: {
        fontSize: '1.25rem',
        fontWeight: 600,
        padding: '24px 24px 16px',
      },
    },
  },
  
  // MuiDialogContent
  MuiDialogContent: {
    styleOverrides: {
      root: {
        padding: '16px 24px',
      },
    },
  },
  
  // MuiDialogActions
  MuiDialogActions: {
    styleOverrides: {
      root: {
        padding: '16px 24px 24px',
        gap: '12px',
      },
    },
  },
};
