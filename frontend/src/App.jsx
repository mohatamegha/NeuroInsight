import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Todo from "./pages/Todo";
import Result from "./pages/Result";

function App() {
  return (
    <Router>
      <Routes>

        {/* PARENT ROUTE */}
        <Route path="/" element={<Layout />}>

          {/* CHILD ROUTES */}
          <Route index element={<Dashboard />} />
          <Route path="upload" element={<Upload />} />
          <Route path="todo" element={<Todo />} />
          <Route path="result" element={<Result/>} />

        </Route>

      </Routes>
    </Router>
  );
}

export default App;