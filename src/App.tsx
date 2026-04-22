import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import AnalysisPage from './pages/AnalysisPage';
import WrongBookPage from './pages/WrongBookPage';
import ProgressPage from './pages/ProgressPage';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/analysis" element={<AnalysisPage />} />
        <Route path="/wrong-book" element={<WrongBookPage />} />
        <Route path="/progress" element={<ProgressPage />} />
      </Routes>
    </Layout>
  );
}

export default App;