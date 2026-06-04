import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import InputPage from './pages/InputPage';
import ResultPage from './pages/ResultPage';
import { AnimatePresence } from 'framer-motion';

function App() {
  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/input" element={<InputPage />} />
          <Route path="/result/:id" element={<ResultPage />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
}

export default App;
