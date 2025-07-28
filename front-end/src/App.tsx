import { Route, Routes } from "react-router-dom";
import "./App.css";
import "gantt-task-react/dist/index.css";
import { Suspense, useEffect } from "react";
import Loader from "./Components/Spinner/Spinner";
import AppRoutes from "./routes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DynamicHeadElements from "./metadata";


function App() {


  return (
    <Suspense fallback={<Loader></Loader>}>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        icon={({ type }) =>
          type === "success" ? (
            <div className="custom-icon">
              ✔
            </div>
          ) : type === 'error' && <div className="custom-error">
            ✖
          </div>
        }
      />
      <DynamicHeadElements></DynamicHeadElements>
      <AppRoutes></AppRoutes>
    </Suspense>

  );
}

export default App;
