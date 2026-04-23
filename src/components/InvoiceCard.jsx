import { useNavigate } from "react-router-dom";

export default function InvoiceCard({ invoice }) {
  const navigate = useNavigate();

  return (
    <div
      className="card"
      onClick={() => navigate(`/invoice/${invoice.id}`)}
      tabIndex={0}
    >
      <div>
        <h3>#{invoice.id}</h3>
        <p>{invoice.clientName}</p>
        <p>Due {invoice.dueDate}</p>
      </div>

      <div className="right">
        <h3>₦{invoice.total}</h3>
        <span className={`status ${invoice.status}`}>
          {invoice.status}
        </span>
      </div>
    </div>
  );
}