import { useEffect } from "react";
import IncRoutes from "./routes/IncRoutes";

//
function App() {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // Adds a smooth scrolling effect
    });
  }, [])
  return (
    <div className="bg-aths">
      <IncRoutes />
    </div>
  );
}

export default App;
