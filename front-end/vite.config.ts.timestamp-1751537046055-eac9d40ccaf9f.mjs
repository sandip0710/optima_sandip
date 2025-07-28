// vite.config.ts
import { defineConfig } from "file:///D:/wiki/optima/apps/front-end/node_modules/vite/dist/node/index.js";
import react from "file:///D:/wiki/optima/apps/front-end/node_modules/@vitejs/plugin-react/dist/index.mjs";
import path2 from "path";

// vite-plugin-auto-lazy.ts
import fs from "fs";
import path from "path";
function vitePluginAutoLazy(options = {}) {
  const { dir = "src/", virtualModuleId = "virtual:lazy-components" } = options;
  const resolvedVirtualModuleId = "\0" + virtualModuleId;
  return {
    name: "vite-plugin-auto-lazy",
    resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId;
      }
      return null;
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        const directoryPath = path.resolve(dir);
        let files = [];
        try {
          files = fs.readdirSync(directoryPath).filter(
            (f) => /\.(jsx|tsx|js|ts)$/.test(f)
          );
        } catch (e) {
          this.error(`Failed to read directory: ${directoryPath}`);
          return null;
        }
        const imports = files.map((file, i) => {
          const name = path.basename(file, path.extname(file));
          return `const Comp${i} = React.lazy(() => import('/${dir.replace(/\/$/, "")}/${file}'));`;
        });
        const exports = files.map((file, i) => {
          const name = path.basename(file, path.extname(file));
          return `export const ${name} = Comp${i};`;
        });
        return `
          import React from 'react';
          ${imports.join("\n")}
          ${exports.join("\n")}
        `;
      }
      return null;
    }
  };
}

// vite.config.ts
import tailwindcss from "file:///D:/wiki/optima/apps/front-end/node_modules/@tailwindcss/vite/dist/index.mjs";
import tsconfigPaths from "file:///D:/wiki/optima/apps/front-end/node_modules/vite-tsconfig-paths/dist/index.js";
var __vite_injected_original_dirname = "D:\\wiki\\optima\\apps\\front-end";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    tsconfigPaths(),
    vitePluginAutoLazy({
      dir: "src/",
      // folder where components live
      virtualModuleId: "virtual:lazy-components"
    }),
    tailwindcss()
  ],
  resolve: {
    alias: {
      "@assets": path2.resolve(__vite_injected_original_dirname, "src/assets"),
      "@components": path2.resolve(__vite_injected_original_dirname, "src/Components")
    }
  },
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true
      }
    }
  },
  optimizeDeps: {
    include: ["react-pdf", "pdfjs-dist"]
  },
  build: {
    chunkSizeWarningLimit: 600,
    // optional: silence 500KB warning
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("react") || id.includes("react-dom")) return "react";
            if (id.includes("@mui/material") || id.includes("@mui/icons-material")) return "ui";
            if (id.includes("lodash") || id.includes("axios")) return "vendor";
            if (id.includes("zustand")) return "zustand";
          }
          if (id.includes("/src/store/")) return "store";
          if (id.includes("/src/services/")) return "services";
          if (id.includes("/src/utils/")) return "utils";
          return void 0;
        }
      }
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiLCAidml0ZS1wbHVnaW4tYXV0by1sYXp5LnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiRDpcXFxcd2lraVxcXFxvcHRpbWFcXFxcYXBwc1xcXFxmcm9udC1lbmRcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkQ6XFxcXHdpa2lcXFxcb3B0aW1hXFxcXGFwcHNcXFxcZnJvbnQtZW5kXFxcXHZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9EOi93aWtpL29wdGltYS9hcHBzL2Zyb250LWVuZC92aXRlLmNvbmZpZy50c1wiO2ltcG9ydCB7IGRlZmluZUNvbmZpZyB9IGZyb20gJ3ZpdGUnO1xyXG5pbXBvcnQgcmVhY3QgZnJvbSAnQHZpdGVqcy9wbHVnaW4tcmVhY3QnO1xyXG5pbXBvcnQgcGF0aCBmcm9tICdwYXRoJztcclxuaW1wb3J0IHZpdGVQbHVnaW5BdXRvTGF6eSBmcm9tICcuL3ZpdGUtcGx1Z2luLWF1dG8tbGF6eSc7XHJcbmltcG9ydCB0YWlsd2luZGNzcyBmcm9tICdAdGFpbHdpbmRjc3Mvdml0ZSdcclxuaW1wb3J0IHRzY29uZmlnUGF0aHMgZnJvbSAndml0ZS10c2NvbmZpZy1wYXRocyc7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xyXG4gIHBsdWdpbnM6IFtcclxuICAgIHJlYWN0KCksXHJcbiAgICB0c2NvbmZpZ1BhdGhzKCksXHJcbiAgICB2aXRlUGx1Z2luQXV0b0xhenkoe1xyXG4gICAgICBkaXI6ICdzcmMvJywgLy8gZm9sZGVyIHdoZXJlIGNvbXBvbmVudHMgbGl2ZVxyXG4gICAgICB2aXJ0dWFsTW9kdWxlSWQ6ICd2aXJ0dWFsOmxhenktY29tcG9uZW50cycsXHJcbiAgICB9KSxcclxuICAgIHRhaWx3aW5kY3NzKClcclxuICBdLFxyXG5cclxuICByZXNvbHZlOiB7XHJcbiAgICBhbGlhczoge1xyXG4gICAgICAnQGFzc2V0cyc6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICdzcmMvYXNzZXRzJyksXHJcbiAgICAgICdAY29tcG9uZW50cyc6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICdzcmMvQ29tcG9uZW50cycpLFxyXG4gICAgfSxcclxuICB9LFxyXG5cclxuICBzZXJ2ZXI6IHtcclxuICAgIHByb3h5OiB7XHJcbiAgICAgICcvYXBpJzoge1xyXG4gICAgICAgIHRhcmdldDogJ2h0dHA6Ly9sb2NhbGhvc3Q6ODA4MCcsXHJcbiAgICAgICAgY2hhbmdlT3JpZ2luOiB0cnVlLFxyXG4gICAgICB9LFxyXG4gICAgfSxcclxuICB9LFxyXG5cclxuICBvcHRpbWl6ZURlcHM6IHtcclxuICAgIGluY2x1ZGU6IFsncmVhY3QtcGRmJywgJ3BkZmpzLWRpc3QnXSxcclxuICB9LFxyXG5cclxuICBidWlsZDoge1xyXG4gICAgY2h1bmtTaXplV2FybmluZ0xpbWl0OiA2MDAsIC8vIG9wdGlvbmFsOiBzaWxlbmNlIDUwMEtCIHdhcm5pbmdcclxuICAgIHJvbGx1cE9wdGlvbnM6IHtcclxuICAgICAgb3V0cHV0OiB7XHJcbiAgICAgICAgbWFudWFsQ2h1bmtzKGlkKSB7XHJcbiAgICAgICAgICBpZiAoaWQuaW5jbHVkZXMoJ25vZGVfbW9kdWxlcycpKSB7XHJcbiAgICAgICAgICAgIGlmIChpZC5pbmNsdWRlcygncmVhY3QnKSB8fCBpZC5pbmNsdWRlcygncmVhY3QtZG9tJykpIHJldHVybiAncmVhY3QnO1xyXG4gICAgICAgICAgICBpZiAoaWQuaW5jbHVkZXMoJ0BtdWkvbWF0ZXJpYWwnKSB8fCBpZC5pbmNsdWRlcygnQG11aS9pY29ucy1tYXRlcmlhbCcpKSByZXR1cm4gJ3VpJztcclxuICAgICAgICAgICAgaWYgKGlkLmluY2x1ZGVzKCdsb2Rhc2gnKSB8fCBpZC5pbmNsdWRlcygnYXhpb3MnKSkgcmV0dXJuICd2ZW5kb3InO1xyXG4gICAgICAgICAgICBpZiAoaWQuaW5jbHVkZXMoJ3p1c3RhbmQnKSkgcmV0dXJuICd6dXN0YW5kJztcclxuICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICBpZiAoaWQuaW5jbHVkZXMoJy9zcmMvc3RvcmUvJykpIHJldHVybiAnc3RvcmUnO1xyXG4gICAgICAgICAgaWYgKGlkLmluY2x1ZGVzKCcvc3JjL3NlcnZpY2VzLycpKSByZXR1cm4gJ3NlcnZpY2VzJztcclxuICAgICAgICAgIGlmIChpZC5pbmNsdWRlcygnL3NyYy91dGlscy8nKSkgcmV0dXJuICd1dGlscyc7XHJcblxyXG4gICAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcclxuICAgICAgICB9LFxyXG4gICAgICB9LFxyXG4gICAgfSxcclxuICB9LFxyXG59KTtcclxuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFx3aWtpXFxcXG9wdGltYVxcXFxhcHBzXFxcXGZyb250LWVuZFwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiRDpcXFxcd2lraVxcXFxvcHRpbWFcXFxcYXBwc1xcXFxmcm9udC1lbmRcXFxcdml0ZS1wbHVnaW4tYXV0by1sYXp5LnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9EOi93aWtpL29wdGltYS9hcHBzL2Zyb250LWVuZC92aXRlLXBsdWdpbi1hdXRvLWxhenkudHNcIjtpbXBvcnQgZnMgZnJvbSAnZnMnO1xyXG5pbXBvcnQgcGF0aCBmcm9tICdwYXRoJztcclxuaW1wb3J0IHR5cGUgeyBQbHVnaW4gfSBmcm9tICd2aXRlJztcclxuXHJcbmludGVyZmFjZSBBdXRvTGF6eU9wdGlvbnMge1xyXG4gIGRpcj86IHN0cmluZztcclxuICB2aXJ0dWFsTW9kdWxlSWQ/OiBzdHJpbmc7XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBWaXRlIHBsdWdpbiB0aGF0IGdlbmVyYXRlcyBhIHZpcnR1YWwgbW9kdWxlIGV4cG9ydGluZyBhbGwgY29tcG9uZW50c1xyXG4gKiBpbiBhIGRpcmVjdG9yeSBhcyBSZWFjdC5sYXp5IHdyYXBwZWQgY29tcG9uZW50cy5cclxuICovXHJcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHZpdGVQbHVnaW5BdXRvTGF6eShcclxuICBvcHRpb25zOiBBdXRvTGF6eU9wdGlvbnMgPSB7fVxyXG4pOiBQbHVnaW4ge1xyXG4gIGNvbnN0IHsgZGlyID0gJ3NyYy8nLCB2aXJ0dWFsTW9kdWxlSWQgPSAndmlydHVhbDpsYXp5LWNvbXBvbmVudHMnIH0gPSBvcHRpb25zO1xyXG4gIGNvbnN0IHJlc29sdmVkVmlydHVhbE1vZHVsZUlkID0gJ1xcMCcgKyB2aXJ0dWFsTW9kdWxlSWQ7XHJcblxyXG4gIHJldHVybiB7XHJcbiAgICBuYW1lOiAndml0ZS1wbHVnaW4tYXV0by1sYXp5JyxcclxuXHJcbiAgICByZXNvbHZlSWQoaWQ6IHN0cmluZykge1xyXG4gICAgICBpZiAoaWQgPT09IHZpcnR1YWxNb2R1bGVJZCkge1xyXG4gICAgICAgIHJldHVybiByZXNvbHZlZFZpcnR1YWxNb2R1bGVJZDtcclxuICAgICAgfVxyXG4gICAgICByZXR1cm4gbnVsbDtcclxuICAgIH0sXHJcblxyXG4gICAgbG9hZChpZDogc3RyaW5nKSB7XHJcbiAgICAgIGlmIChpZCA9PT0gcmVzb2x2ZWRWaXJ0dWFsTW9kdWxlSWQpIHtcclxuICAgICAgICBjb25zdCBkaXJlY3RvcnlQYXRoID0gcGF0aC5yZXNvbHZlKGRpcik7XHJcbiAgICAgICAgbGV0IGZpbGVzOiBzdHJpbmdbXSA9IFtdO1xyXG5cclxuICAgICAgICB0cnkge1xyXG4gICAgICAgICAgZmlsZXMgPSBmcy5yZWFkZGlyU3luYyhkaXJlY3RvcnlQYXRoKS5maWx0ZXIoKGYpID0+XHJcbiAgICAgICAgICAgIC9cXC4oanN4fHRzeHxqc3x0cykkLy50ZXN0KGYpXHJcbiAgICAgICAgICApO1xyXG4gICAgICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgICAgIHRoaXMuZXJyb3IoYEZhaWxlZCB0byByZWFkIGRpcmVjdG9yeTogJHtkaXJlY3RvcnlQYXRofWApO1xyXG4gICAgICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBpbXBvcnRzID0gZmlsZXMubWFwKChmaWxlLCBpKSA9PiB7XHJcbiAgICAgICAgICBjb25zdCBuYW1lID0gcGF0aC5iYXNlbmFtZShmaWxlLCBwYXRoLmV4dG5hbWUoZmlsZSkpO1xyXG4gICAgICAgICAgLy8gVXNpbmcgcmVsYXRpdmUgaW1wb3J0cyB3aXRoIGZvcndhcmQgc2xhc2ggZm9yIFZpdGUgY29tcGF0aWJpbGl0eVxyXG4gICAgICAgICAgcmV0dXJuIGBjb25zdCBDb21wJHtpfSA9IFJlYWN0LmxhenkoKCkgPT4gaW1wb3J0KCcvJHtkaXIucmVwbGFjZSgvXFwvJC8sICcnKX0vJHtmaWxlfScpKTtgO1xyXG4gICAgICAgIH0pO1xyXG5cclxuICAgICAgICBjb25zdCBleHBvcnRzID0gZmlsZXMubWFwKChmaWxlLCBpKSA9PiB7XHJcbiAgICAgICAgICBjb25zdCBuYW1lID0gcGF0aC5iYXNlbmFtZShmaWxlLCBwYXRoLmV4dG5hbWUoZmlsZSkpO1xyXG4gICAgICAgICAgcmV0dXJuIGBleHBvcnQgY29uc3QgJHtuYW1lfSA9IENvbXAke2l9O2A7XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIHJldHVybiBgXHJcbiAgICAgICAgICBpbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnO1xyXG4gICAgICAgICAgJHtpbXBvcnRzLmpvaW4oJ1xcbicpfVxyXG4gICAgICAgICAgJHtleHBvcnRzLmpvaW4oJ1xcbicpfVxyXG4gICAgICAgIGA7XHJcbiAgICAgIH1cclxuICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICB9LFxyXG4gIH07XHJcbn1cclxuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFtUixTQUFTLG9CQUFvQjtBQUNoVCxPQUFPLFdBQVc7QUFDbEIsT0FBT0EsV0FBVTs7O0FDRnNSLE9BQU8sUUFBUTtBQUN0VCxPQUFPLFVBQVU7QUFZRixTQUFSLG1CQUNMLFVBQTJCLENBQUMsR0FDcEI7QUFDUixRQUFNLEVBQUUsTUFBTSxRQUFRLGtCQUFrQiwwQkFBMEIsSUFBSTtBQUN0RSxRQUFNLDBCQUEwQixPQUFPO0FBRXZDLFNBQU87QUFBQSxJQUNMLE1BQU07QUFBQSxJQUVOLFVBQVUsSUFBWTtBQUNwQixVQUFJLE9BQU8saUJBQWlCO0FBQzFCLGVBQU87QUFBQSxNQUNUO0FBQ0EsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVBLEtBQUssSUFBWTtBQUNmLFVBQUksT0FBTyx5QkFBeUI7QUFDbEMsY0FBTSxnQkFBZ0IsS0FBSyxRQUFRLEdBQUc7QUFDdEMsWUFBSSxRQUFrQixDQUFDO0FBRXZCLFlBQUk7QUFDRixrQkFBUSxHQUFHLFlBQVksYUFBYSxFQUFFO0FBQUEsWUFBTyxDQUFDLE1BQzVDLHFCQUFxQixLQUFLLENBQUM7QUFBQSxVQUM3QjtBQUFBLFFBQ0YsU0FBUyxHQUFHO0FBQ1YsZUFBSyxNQUFNLDZCQUE2QixhQUFhLEVBQUU7QUFDdkQsaUJBQU87QUFBQSxRQUNUO0FBRUEsY0FBTSxVQUFVLE1BQU0sSUFBSSxDQUFDLE1BQU0sTUFBTTtBQUNyQyxnQkFBTSxPQUFPLEtBQUssU0FBUyxNQUFNLEtBQUssUUFBUSxJQUFJLENBQUM7QUFFbkQsaUJBQU8sYUFBYSxDQUFDLGdDQUFnQyxJQUFJLFFBQVEsT0FBTyxFQUFFLENBQUMsSUFBSSxJQUFJO0FBQUEsUUFDckYsQ0FBQztBQUVELGNBQU0sVUFBVSxNQUFNLElBQUksQ0FBQyxNQUFNLE1BQU07QUFDckMsZ0JBQU0sT0FBTyxLQUFLLFNBQVMsTUFBTSxLQUFLLFFBQVEsSUFBSSxDQUFDO0FBQ25ELGlCQUFPLGdCQUFnQixJQUFJLFVBQVUsQ0FBQztBQUFBLFFBQ3hDLENBQUM7QUFFRCxlQUFPO0FBQUE7QUFBQSxZQUVILFFBQVEsS0FBSyxJQUFJLENBQUM7QUFBQSxZQUNsQixRQUFRLEtBQUssSUFBSSxDQUFDO0FBQUE7QUFBQSxNQUV4QjtBQUNBLGFBQU87QUFBQSxJQUNUO0FBQUEsRUFDRjtBQUNGOzs7QUQzREEsT0FBTyxpQkFBaUI7QUFDeEIsT0FBTyxtQkFBbUI7QUFMMUIsSUFBTSxtQ0FBbUM7QUFPekMsSUFBTyxzQkFBUSxhQUFhO0FBQUEsRUFDMUIsU0FBUztBQUFBLElBQ1AsTUFBTTtBQUFBLElBQ04sY0FBYztBQUFBLElBQ2QsbUJBQW1CO0FBQUEsTUFDakIsS0FBSztBQUFBO0FBQUEsTUFDTCxpQkFBaUI7QUFBQSxJQUNuQixDQUFDO0FBQUEsSUFDRCxZQUFZO0FBQUEsRUFDZDtBQUFBLEVBRUEsU0FBUztBQUFBLElBQ1AsT0FBTztBQUFBLE1BQ0wsV0FBV0MsTUFBSyxRQUFRLGtDQUFXLFlBQVk7QUFBQSxNQUMvQyxlQUFlQSxNQUFLLFFBQVEsa0NBQVcsZ0JBQWdCO0FBQUEsSUFDekQ7QUFBQSxFQUNGO0FBQUEsRUFFQSxRQUFRO0FBQUEsSUFDTixPQUFPO0FBQUEsTUFDTCxRQUFRO0FBQUEsUUFDTixRQUFRO0FBQUEsUUFDUixjQUFjO0FBQUEsTUFDaEI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUFBLEVBRUEsY0FBYztBQUFBLElBQ1osU0FBUyxDQUFDLGFBQWEsWUFBWTtBQUFBLEVBQ3JDO0FBQUEsRUFFQSxPQUFPO0FBQUEsSUFDTCx1QkFBdUI7QUFBQTtBQUFBLElBQ3ZCLGVBQWU7QUFBQSxNQUNiLFFBQVE7QUFBQSxRQUNOLGFBQWEsSUFBSTtBQUNmLGNBQUksR0FBRyxTQUFTLGNBQWMsR0FBRztBQUMvQixnQkFBSSxHQUFHLFNBQVMsT0FBTyxLQUFLLEdBQUcsU0FBUyxXQUFXLEVBQUcsUUFBTztBQUM3RCxnQkFBSSxHQUFHLFNBQVMsZUFBZSxLQUFLLEdBQUcsU0FBUyxxQkFBcUIsRUFBRyxRQUFPO0FBQy9FLGdCQUFJLEdBQUcsU0FBUyxRQUFRLEtBQUssR0FBRyxTQUFTLE9BQU8sRUFBRyxRQUFPO0FBQzFELGdCQUFJLEdBQUcsU0FBUyxTQUFTLEVBQUcsUUFBTztBQUFBLFVBQ3JDO0FBRUEsY0FBSSxHQUFHLFNBQVMsYUFBYSxFQUFHLFFBQU87QUFDdkMsY0FBSSxHQUFHLFNBQVMsZ0JBQWdCLEVBQUcsUUFBTztBQUMxQyxjQUFJLEdBQUcsU0FBUyxhQUFhLEVBQUcsUUFBTztBQUV2QyxpQkFBTztBQUFBLFFBQ1Q7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogWyJwYXRoIiwgInBhdGgiXQp9Cg==
