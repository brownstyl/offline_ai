import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MessageSquare, Plus, Search, Users } from "lucide-react";
import Badge from "../components/Badge";
import EmptyState from "../components/EmptyState";
import Modal from "../components/Modal";
import PageHeader from "../components/PageHeader";
import { api } from "../lib/api";

const statusTone = {
  active: "success",
  idle: "neutral",
  blocked: "danger",
};

function initialsOf(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

const emptyForm = { name: "", phone: "", county: "" };

export default function Customers() {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    api.getCustomers().then((data) => {
      if (!active) return;
      setCustomers(data);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(""), 3200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const filteredCustomers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return customers.filter((customer) => {
      const matchesStatus =
        statusFilter === "all" || customer.status === statusFilter;
      const matchesSearch =
        !query ||
        [customer.name, customer.phone, customer.county].some((value) =>
          value.toLowerCase().includes(query)
        );
      return matchesStatus && matchesSearch;
    });
  }, [customers, search, statusFilter]);

  const counts = useMemo(
    () => ({
      total: customers.length,
      active: customers.filter((customer) => customer.status === "active").length,
      blocked: customers.filter((customer) => customer.status === "blocked").length,
    }),
    [customers]
  );

  function closeModal() {
    setAddOpen(false);
    setForm(emptyForm);
    setFormError("");
  }

  function handleAddCustomer(event) {
    event.preventDefault();
    const name = form.name.trim();
    const phone = form.phone.trim();
    const county = form.county.trim() || "Unknown";

    if (name.length < 2) {
      setFormError("Enter the customer's full name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 9) {
      setFormError("Enter a valid phone number, for example +254 712 345 678.");
      return;
    }

    setCustomers((current) => [
      {
        id: `local-${Date.now()}`,
        name,
        phone,
        county,
        messages: 0,
        status: "active",
        lastActive: "Just now",
        minutesAgo: 0,
      },
      ...current,
    ]);
    closeModal();
    setNotice(`${name} was added to your customers.`);
  }

  return (
    <>
      <PageHeader
        title="Customers"
        description={`${counts.total} people use the SMS assistant · ${counts.active} active this week`}
        actions={
          <button
            type="button"
            className="primary-btn"
            onClick={() => setAddOpen(true)}
          >
            <Plus size={17} aria-hidden="true" />
            Add customer
          </button>
        }
      />

      {notice ? (
        <div className="notice is-success" role="status">
          <Users size={18} aria-hidden="true" />
          <span>{notice}</span>
        </div>
      ) : null}

      <section className="card">
        <div className="table-toolbar">
          <div className="search-field">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, phone or county"
              aria-label="Search customers"
            />
          </div>

          <div className="toolbar-right">
            <select
              className="select-control"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by status"
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="idle">Idle</option>
              <option value="blocked">Blocked</option>
            </select>
            <span className="table-count">
              {filteredCustomers.length} shown
            </span>
          </div>
        </div>

        {loading ? (
          <div className="loading-state">
            <span className="spinner" aria-hidden="true" />
            Loading customers…
          </div>
        ) : filteredCustomers.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No customers match"
            description="Try a different search term or status filter."
          />
        ) : (
          <div className="table-scroll">
            <table className="data-table customers-table">
              <thead>
                <tr>
                  <th scope="col">Customer</th>
                  <th scope="col">County</th>
                  <th scope="col" className="align-right">
                    Messages
                  </th>
                  <th scope="col">Last active</th>
                  <th scope="col">Status</th>
                  <th scope="col" className="align-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <div className="customer-cell">
                        <span className="avatar avatar-sm">
                          {initialsOf(customer.name)}
                        </span>
                        <span>
                          <strong>{customer.name}</strong>
                          <small>{customer.phone}</small>
                        </span>
                      </div>
                    </td>
                    <td>{customer.county}</td>
                    <td className="align-right tabular">
                      {customer.messages.toLocaleString()}
                    </td>
                    <td className="muted">{customer.lastActive}</td>
                    <td>
                      <Badge tone={statusTone[customer.status]}>
                        {customer.status}
                      </Badge>
                    </td>
                    <td className="align-right">
                      <button
                        type="button"
                        className="ghost-btn ghost-btn-sm"
                        onClick={() =>
                          navigate(
                            `/messages?q=${encodeURIComponent(customer.phone)}`
                          )
                        }
                      >
                        <MessageSquare size={14} aria-hidden="true" />
                        Message
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <Modal
        open={addOpen}
        onClose={closeModal}
        title="Add a customer"
        description="Create a customer record manually. In production this will post to the Go API."
        footer={
          <>
            <button type="button" className="ghost-btn" onClick={closeModal}>
              Cancel
            </button>
            <button
              type="submit"
              form="add-customer-form"
              className="primary-btn"
            >
              Add customer
            </button>
          </>
        }
      >
        <form id="add-customer-form" onSubmit={handleAddCustomer} className="form-grid">
          <label className="field">
            <span>Full name</span>
            <input
              type="text"
              value={form.name}
              onChange={(event) =>
                setForm((current) => ({ ...current, name: event.target.value }))
              }
              placeholder="e.g. Jane Wairimu"
              required
            />
          </label>

          <label className="field">
            <span>Phone number</span>
            <input
              type="tel"
              value={form.phone}
              onChange={(event) =>
                setForm((current) => ({ ...current, phone: event.target.value }))
              }
              placeholder="+254 712 345 678"
              required
            />
          </label>

          <label className="field">
            <span>County</span>
            <input
              type="text"
              value={form.county}
              onChange={(event) =>
                setForm((current) => ({ ...current, county: event.target.value }))
              }
              placeholder="e.g. Nairobi"
            />
          </label>

          {formError ? (
            <p className="form-error" role="alert">
              {formError}
            </p>
          ) : null}
        </form>
      </Modal>
    </>
  );
}
