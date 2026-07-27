import { Routes, Route } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout";
import { Landing } from "./pages/Landing";
import { Overview } from "./pages/Overview";
import { Compose } from "./pages/Compose";
import { AlertLog } from "./pages/AlertLog";
import { Analytics } from "./pages/Analytics";
import { AlertsProvider } from "./lib/AlertsContext";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route
        path="/console"
        element={
          <AlertsProvider>
            <AppLayout />
          </AlertsProvider>
        }
      >
        <Route index element={<Overview />} />
        <Route path="compose" element={<Compose />} />
        <Route path="history" element={<AlertLog />} />
        <Route path="analytics" element={<Analytics />} />
      </Route>
    </Routes>
  );
}

export default App;
