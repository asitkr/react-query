import './App.css';
import Users from './features/Users';
import { Routes, Route } from "react-router-dom";
import Congratulations from './features/Congratulations';

const App = () => {

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <Routes>
        <Route path="/" element={<Users />} />
        <Route path="/congratulations" element={<Congratulations />} />
      </Routes>
    </div>
  )
}

export default App;
