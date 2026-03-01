import { Outlet } from "react-router-dom";
import { Header } from "./layouts";
import "./App.css";

function App() {
  return (
    <div
      className="app"
      style={{ height: "100vh", display: "flex", flexDirection: "column" }}
    >
      <Header />

      <main style={{ flex: 1, overflow: "hidden" }}>
        <Outlet />
      </main>
    </div>
  );
}

export default App;
