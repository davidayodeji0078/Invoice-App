import { useState } from "react";
import { useInvoices } from "../context/InvoiceContext";
import { useNavigate } from "react-router-dom";
import InvoiceCard from "../components/InvoiceCard";

export default function InvoiceList() {
  const { invoices } = useInvoices();
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  const filtered = invoices.filter((i) =>
    filter === "all" ? true : i.status === filter
  );

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Invoices</h1>
          <p>{filtered.length} invoices</p>
        </div>

        <div className="actions">
          <select onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="draft">Draft</option>
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
          </select>

          <button className="btn" onClick={() => navigate("/new")}>
            + New
          </button>
        </div>
      </header>

      {filtered.length === 0 ? (
        <div className="empty">
          <h2>No invoices found</h2>
          <p>Create your first invoice</p>
        </div>
      ) : (
        <div className="list">
          {filtered.map((inv) => (
            <InvoiceCard key={inv.id} invoice={inv} />
          ))}
        </div>
      )}
    </div>
  );
}