import { createContext, useContext, useEffect, useState } from "react";

const InvoiceContext = createContext();
export const useInvoices = () => useContext(InvoiceContext);

export default function InvoiceProvider({ children }) {
  const [invoices, setInvoices] = useState(() => {
    return JSON.parse(localStorage.getItem("invoices")) || [];
  });

  useEffect(() => {
    localStorage.setItem("invoices", JSON.stringify(invoices));
  }, [invoices]);

  const addInvoice = (inv) =>
    setInvoices((p) => [...p, inv]);

  const updateInvoice = (id, updated) =>
    setInvoices((p) =>
      p.map((i) => (i.id === id ? updated : i))
    );

  const deleteInvoice = (id) =>
    setInvoices((p) => p.filter((i) => i.id !== id));

  return (
    <InvoiceContext.Provider
      value={{ invoices, addInvoice, updateInvoice, deleteInvoice }}
    >
      {children}
    </InvoiceContext.Provider>
  );
}