import { Navigate, Route, Routes } from "react-router-dom";

import Profile from "./pages/Profile";
import Chats from "./pages/Chats";
import Updates from "./pages/Updates";
import Groups from "./pages/Groups";
import Calls from "./pages/Calls";
import Settings from "./pages/Settings";

function Placeholder({ title }) {
  return (
    <div className="flex h-screen items-center justify-center text-2xl font-bold">
      {title}
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/profile" replace />}
      />

      <Route
        path="/profile"
        element={<Profile />}
      />

      <Route
        path="/chats"
        element={<Chats />}
      />

       <Route path="/updates" element={<Updates />} />

       <Route
          path="/groups"
          element={<Groups />}
        />
        
      <Route path="/calls" element={<Calls />} />

     <Route
  path="/settings"
  element={<Settings />}
/>

    </Routes>
  );
}

export default App;