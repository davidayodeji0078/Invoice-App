import { BrowserRouter, Routes, Route } from "react-router-dom";
import InvoiceList from "./pages/InvoiceList";
import InvoiceDetail from "./pages/InvoiceDetail";
import InvoiceForm from "./pages/InvoiceForm";
import { useEffect, useState } from "react";

function App() {
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    document.body.className = dark ? "dark" : "";
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <BrowserRouter>
      <div className="topbar">
        <h2>Invoice App</h2>
        <button className="btn" onClick={() => setDark(!dark)}>
          Toggle Theme
        </button>
      </div>

      <Routes>
        <Route path="/" element={<InvoiceList />} />
        <Route path="/invoice/:id" element={<InvoiceDetail />} />
        <Route path="/new" element={<InvoiceForm />} />
        <Route path="/edit/:id" element={<InvoiceForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;