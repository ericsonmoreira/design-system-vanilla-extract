import { Button } from "@components/Button/Button";
import { container } from "./App.css.ts";
import "./ds/global/global.css.ts";
import { useTheme } from "./theme/ThemeProvider.tsx";

function App() {
  const { toggleTheme } = useTheme();

  return (
    <div className={container}>
      <Button
        variant="contained"
        size="lg"
        onClick={() => toggleTheme()}
        icon={<span>🌓</span>}
      >
        Trocar thema
      </Button>
      <Button size="lg">teste</Button>
      <Button size="lg">teste</Button>
      <Button size="md">teste</Button>
      <Button variant="ghost" size="sm">
        teste
      </Button>
    </div>
  );
}

export default App;
