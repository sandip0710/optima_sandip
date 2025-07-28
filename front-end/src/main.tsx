import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { themes } from "./styles/theme.ts";

import { ThemeProvider } from "styled-components";
import { GlobalStyle } from "./styles/styles.global.tsx";
import Loader from "./Components/Spinner/Spinner.tsx";
import { BrowserRouter } from "react-router-dom";
import { CURRENT_THEME } from "../src/Config/theme.config.ts";


const selectedTheme = themes[CURRENT_THEME];
//theme provider configured
ReactDOM.createRoot(document.getElementById("root")!).render(

  <React.StrictMode>
    <ThemeProvider theme={selectedTheme}>
      <GlobalStyle />
      <Suspense fallback={<Loader />}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
        </Suspense>
    </ThemeProvider>
  </React.StrictMode>
);
