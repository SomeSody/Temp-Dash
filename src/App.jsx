import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

const Dashboard = React.lazy(() => import("./pages/main/Dashboard"))

function App() {

return (
  <Routes>
    <Route path="/" element={<Dashboard />} />
  </Routes>
  )
};  

export default App;