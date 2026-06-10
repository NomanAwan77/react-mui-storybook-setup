import "./App.css";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./routes/appRoutes";
import { ToastContainer } from "react-toastify";
import { UserContextProvider } from "./context/userContextProvider";

function App() {
  return (
    <>
      <ToastContainer />
      <BrowserRouter>
        <UserContextProvider>
          <AppRoutes />
        </UserContextProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
