import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Topbar from "./scenes/global/Topbar";
import Sidebar from "./scenes/global/Sidebar";
import Dashboard from "./scenes/dashboard";
import Tasks from "./scenes/createprojet";



function App() {
  const [isSidebar, setIsSidebar] = useState(true);

  return (
        <div className="app">
           {/* <Sidebar isSidebar={isSidebar} />  */}
          <main className="content">
            <Topbar setIsSidebar={setIsSidebar} />
            <Routes>
              <Route path="/" element={<Tasks />} />
               <Route path="/tasks" element={<Tasks />} />
              {/*<Route path="/employees" element={<Employees />} />
              <Route path="/settings" element={<Settings />} /> */}
            </Routes>
          </main>
        </div>
  );
}

export default App;

