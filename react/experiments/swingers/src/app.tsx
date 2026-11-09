import './styles/app.scss';

// hooks
import { useFontsReady } from './hooks/useFontsReady';

// components
import Hero from "./components/hero/hero"

function App() {
  const fontsReady = useFontsReady();

  return (
    <Hero fontsReady={fontsReady} />
  )
}

export default App