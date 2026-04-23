import { useState, useEffect } from "react";
import { useInvoices } from "../context/InvoiceContext";
import { useNavigate, useParams } from "react-router-dom";

export default function InvoiceForm() {
  const { addInvoice, invoices, updateInvoice } = useInvoices();
  const { id } = useParams();
  const navigate = useNavigate();

  const isEdit = Boolean(id);
  const existing = invoices.find((i) => i.id === id);

  const [form, setForm] = useState({
    clientName: "",
    email: "",
    dueDate: "",
    items: [],
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (existing) setForm(existing);
  }, [existing]);

  const addItem = () => {
    setForm((p) => ({
      ...p,
      items: [...p.items, { name: "", qty: 1, price: 0 }],
    }));
  };

  const updateItem = (i, key, value) => {
    const items = [...form.items];
    items[i][key] = value;
    setForm({ ...form, items });
  };

  const total = form.items.reduce(
    (sum, i) => sum + i.qty * i.price,
    0
  );

  const validate = () => {
    if (!form.clientName) return "Client name required";
    if (!/\S+@\S+\.\S+/.test(form.email))
      return "Valid email required";
    if (!form.dueDate) return "Due date required";
    if (form.items.length === 0) return "Add at least one item";
    if (form.items.some((i) => i.qty <= 0 || i.price <= 0))
      return "Quantity & price must be positive";
    return null;
  };

  const submit = (status) => {
    const err = validate();
    if (err) return setError(err);

    const data = {
      ...form,
      id: isEdit ? id : Math.random().toString(36).slice(2, 8),
      status,
      total,
    };

    isEdit ? updateInvoice(id, data) : addInvoice(data);
    navigate("/");
  };

  return (
    <div className="container">
      <h2>{isEdit ? "Edit" : "New"} Invoice</h2>

      {error && <p className="error">{error}</p>}

      <label>Client Name</label>
      <input
        value={form.clientName}
        onChange={(e) =>
          setForm({ ...form, clientName: e.target.value })
        }
      />

      <label>Email</label>
      <input
        type="email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <label>Due Date</label>
      <input
        type="date"
        value={form.dueDate}
        onChange={(e) =>
          setForm({ ...form, dueDate: e.target.value })
        }
      />

      <h3>Items</h3>

      {form.items.map((item, i) => (
        <div key={i} className="itemRow">
          <input
            placeholder="Item"
            onChange={(e) =>
              updateItem(i, "name", e.target.value)
            }
          />
          <input
            type="number"
            onChange={(e) =>
              updateItem(i, "qty", +e.target.value)
            }
          />
          <input
            type="number"
            onChange={(e) =>
              updateItem(i, "price", +e.target.value)
            }
          />
        </div>
      ))}

      <button className="secondary" onClick={addItem}>
        + Add Item
      </button>

      <h3>Total: ₦{total}</h3>

      <div className="actions">
        <button className="secondary" onClick={() => submit("draft")}>
          Save Draft
        </button>

        <button className="btn" onClick={() => submit("pending")}>
          Save & Send
        </button>
      </div>
    </div>
  );
}