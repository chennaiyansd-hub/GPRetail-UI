import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react({
      // Enable React 19 features
      jsxRuntime: 'automatic',
      // Fast refresh for better development experience
      fastRefresh: true,
      // Support for JSX in .js files
      include: ["**/*.jsx", "**/*.js"]
    })
  ],
  
  // Build optimizations
  build: {
    target: 'esnext',
    minify: 'esbuild',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunk for better caching
          vendor: ['react', 'react-dom', 'react-router-dom'],
          // Material UI chunk
          mui: ['@mui/material', '@mui/icons-material'],
          // Animation libraries chunk
          animations: ['three', 'framer-motion', 'lottie-react']
        }
      }
    },
    // Increase chunk size warning limit
    chunkSizeWarningLimit: 1000
  },
  
  // Development server configuration
  server: {
    port: 3000,
    open: true,
    host: true,
    hmr: true
  },
  
  // Preview configuration for production builds
  preview: {
    port: 4173,
    host: true
  },
  
  // Resolve configuration for better module resolution
  resolve: {
    alias: {
      // Add path aliases if needed in the future
      '@': '/src',
      '@components': '/components',
      '@assets': '/assets'
    }
  },
  
  // Optimized dependencies for faster builds
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      '@mui/material',
      '@mui/icons-material',
      '@emotion/react',
      '@emotion/styled'
    ],
    exclude: [
      // Exclude large libraries from pre-bundling if not used immediately
      'three',
      'framer-motion'
    ]
  },
  
  // CSS configuration
  css: {
    devSourcemap: true,
    preprocessorOptions: {
      // Add any CSS preprocessor options here if needed
    }
  },
  
  // Environment variables configuration
  envPrefix: 'VITE_',
  
  // Define global constants
  define: {
    // Define any global constants here
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version || '1.0.0')
  }
});