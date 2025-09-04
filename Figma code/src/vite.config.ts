import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react({
      // Enable React 19 JSX transform
      jsxRuntime: 'automatic',
      jsxImportSource: 'react',
      // Enable SWC optimizations for better performance
      plugins: [
        ['@swc/plugin-styled-components', { 
          displayName: true,
          ssr: false 
        }]
      ],
    }),
  ],
  
  // Optimize dependencies for faster builds
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      '@mui/material',
      '@mui/icons-material',
      '@mui/system',
      '@emotion/react',
      '@emotion/styled',
    ],
    exclude: [
      // Exclude any problematic dependencies
    ],
  },
  
  // Build configuration for production optimization
  build: {
    target: 'esnext',
    minify: 'terser',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          // Separate Material UI into its own chunk for better caching
          'mui-core': ['@mui/material', '@mui/system'],
          'mui-icons': ['@mui/icons-material'],
          'vendor': ['react', 'react-dom'],
        },
      },
    },
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
  
  // Path resolution for cleaner imports
  resolve: {
    alias: {
      '@': resolve(__dirname, './'),
      '@components': resolve(__dirname, './components'),
      '@styles': resolve(__dirname, './styles'),
    },
  },
  
  // CSS configuration for Tailwind V4 and Material UI
  css: {
    preprocessorOptions: {
      css: {
        charset: false,
      },
    },
    postcss: {
      plugins: [
        // Add any PostCSS plugins if needed
      ],
    },
  },
  
  // Development server configuration
  server: {
    port: 3000,
    open: true,
    cors: true,
    hmr: {
      overlay: true,
    },
  },
  
  // Environment variables
  define: {
    __DEV__: JSON.stringify(process.env.NODE_ENV === 'development'),
  },
  
  // Preview server configuration
  preview: {
    port: 4173,
    open: true,
  },
});