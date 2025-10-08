import AddRoutes from "./routes/AddRoutes";
import "./App.css";
import { store } from "./store";
import { Provider } from "react-redux";
import { ThemeProvider } from "./contexts/ThemeContext";

const App = () => {
  return (
    <ThemeProvider>
      <Provider store={store}>
        <AddRoutes />
      </Provider>
    </ThemeProvider>
  );
};

export default App;
