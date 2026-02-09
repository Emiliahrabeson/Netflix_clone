import { Route, Routes } from "react-router-dom";
import PrivateRoute from "./routes/PrivateRoutes";
import Home from "./Pages/Homes/Homes";
import Login from "./Pages/login/login";
import Player from "./Pages/Player/Player";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<PrivateRoute />}>
        <Route path="/" element={<Home />} />
        <Route path="/watch/:id" element={<Player />} />
      </Route>
    </Routes>
  );
}

export default App;
