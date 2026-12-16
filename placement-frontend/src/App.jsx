import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import Practice from "./pages/Practice";
import Applications from "./pages/Applications";

function App() {

    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Landing />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/jobs" element={<Jobs />} />
                
                <Route path="/practice" element={<Practice />} />

                <Route path="/applications" element={<Applications />}/>

            </Routes>

        </BrowserRouter>
    );
}

export default App;