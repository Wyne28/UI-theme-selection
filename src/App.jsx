import Header from "./components/Header";
import PreviewCard from "./components/PreviewCard";
import SettingsPanel from "./components/SettingsPanel";
import "./App.css";

function App() {
  return (
    <main className="app">
      <Header />

      <div className="app-content">
        <SettingsPanel />
        <PreviewCard />
      </div>
    </main>
  );
}

export default App;
