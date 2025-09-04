import * as React from "react"
import { Button as MuiButton } from "@mui/material"
import { cn } from "./utils"

const buttonVariants = {
  default: {
    variant: "contained",
    color: "primary",
    sx: {
      backgroundColor: '#42a5f5',
      color: '#ffffff',
      '&:hover': {
        backgroundColor: '#2196f3',
      }
    }
  },
  destructive: {
    variant: "contained",
    sx: {
      backgroundColor: '#f44336',
      color: '#ffffff',
      '&:hover': {
        backgroundColor: '#d32f2f',
      }
    }
  },
  outline: {
    variant: "outlined",
    sx: {
      borderColor: '#42a5f5',
      color: '#42a5f5',
      '&:hover': {
        backgroundColor: 'rgba(66, 165, 245, 0.04)',
        borderColor: '#2196f3',
      }
    }
  },
  secondary: {
    variant: "contained",
    sx: {
      backgroundColor: '#90caf9',
      color: '#1a1a1a',
      '&:hover': {
        backgroundColor: '#64b5f6',
      }
    }
  },
  ghost: {
    variant: "text",
    sx: {
      color: '#42a5f5',
      '&:hover': {
        backgroundColor: 'rgba(66, 165, 245, 0.04)',
      }
    }
  },
  link: {
    variant: "text",
    sx: {
      color: '#42a5f5',
      textDecoration: 'underline',
      '&:hover': {
        textDecoration: 'underline',
        backgroundColor: 'rgba(66, 165, 245, 0.04)',
      }
    }
  }
}

const sizeVariants = {
  default: {
    size: "medium"
  },
  sm: {
    size: "small"
  },
  lg: {
    size: "large"
  },
  icon: {
    size: "small",
    sx: {
      minWidth: 'auto',
      width: 40,
      height: 40,
      padding: 0
    }
  }
}

const Button = React.forwardRef(({ 
  className, 
  variant = "default", 
  size = "default", 
  asChild = false, 
  children,
  ...props 
}, ref) => {
  const variantProps = buttonVariants[variant] || buttonVariants.default
  const sizeProps = sizeVariants[size] || sizeVariants.default
  
  const combinedSx = {
    ...variantProps.sx,
    ...sizeProps.sx,
    ...props.sx
  }

  if (asChild) {
    return React.cloneElement(children, {
      ...variantProps,
      ...sizeProps,
      ...props,
      className: cn(className, children.props.className),
      sx: combinedSx,
      ref
    })
  }

  return (
    <MuiButton
      className={cn(className)}
      {...variantProps}
      {...sizeProps}
      {...props}
      sx={combinedSx}
      ref={ref}
    >
      {children}
    </MuiButton>
  )
})
Button.displayName = "Button"

export { Button, buttonVariants }