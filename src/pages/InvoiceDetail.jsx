import { useParams, useNavigate } from "react-router-dom";
import { useInvoices } from "../context/InvoiceContext";
import { useState } from "react";
import Modal from "../components/Modal";

export default function InvoiceDetail() {
  const { id } = useParams();
  const { invoices, deleteInvoice, updateInvoice } = useInvoices();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const invoice = invoices.find((i) => i.id === id);
  if (!invoice) return <p>Not found</p>;

  const markPaid = () => {
    if (invoice.status !== "paid") {
      updateInvoice(id, { ...invoice, status: "paid" });
    }
  };

  return (
    <div className="container">
      <button className="secondary" onClick={() => navigate("/")}>
        ← Back
      </button>

      <h2>Invoice #{invoice.id}</h2>
      <p>{invoice.clientName}</p>

      <span className={`status ${invoice.status}`}>
        {invoice.status}
      </span>

      <h3>₦{invoice.total}</h3>

      <div className="actions">
        {invoice.status === "pending" && (
          <button className="btn" onClick={markPaid}>
            Mark as Paid
          </button>
        )}

        <button
          className="secondary"
          onClick={() => navigate(`/edit/${id}`)}
        >
          Edit
        </button>

        <button className="danger" onClick={() => setOpen(true)}>
          Delete
        </button>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={() => {
          deleteInvoice(id);
          navigate("/");
        }}
      />
    </div>
  );
}