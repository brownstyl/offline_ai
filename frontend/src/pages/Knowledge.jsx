import { useEffect, useMemo, useState } from "react";
import { BookOpen, Pencil, Plus, Search, Trash2 } from "lucide-react";
import Badge from "../components/Badge";
import EmptyState from "../components/EmptyState";
import Modal from "../components/Modal";
import PageHeader from "../components/PageHeader";
import Switch from "../components/Switch";
import { api } from "../lib/api";

const categories = ["All", "Crops", "Livestock", "Health", "Education", "General"];

const categoryTone = {
  Crops: "success",
  Livestock: "warning",
  Health: "danger",
  Education: "info",
  General: "neutral",
};

const emptyForm = {
  title: "",
  category: "Crops",
  content: "",
  active: true,
};

export default function Knowledge() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    api.getKnowledge().then((data) => {
      if (!active) return;
      setEntries(data);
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

  const filteredEntries = useMemo(() => {
    const query = search.trim().toLowerCase();
    return entries.filter((entry) => {
      const matchesCategory =
        category === "All" || entry.category === category;
      const matchesSearch =
        !query ||
        [entry.title, entry.content, entry.category].some((value) =>
          value.toLowerCase().includes(query)
        );
      return matchesCategory && matchesSearch;
    });
  }, [entries, search, category]);

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setFormError("");
    setModalOpen(true);
  }

  function openEdit(entry) {
    setEditingId(entry.id);
    setForm({
      title: entry.title,
      category: entry.category,
      content: entry.content,
      active: entry.active,
    });
    setFormError("");
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingId(null);
    setForm(emptyForm);
    setFormError("");
  }

  function handleSave(event) {
    event.preventDefault();
    const title = form.title.trim();
    const content = form.content.trim();

    if (title.length < 3) {
      setFormError("Give the entry a title of at least 3 characters.");
      return;
    }
    if (content.length < 10) {
      setFormError("Add a little more detail to the answer.");
      return;
    }

    if (editingId) {
      setEntries((current) =>
        current.map((entry) =>
          entry.id === editingId
            ? { ...entry, ...form, title, content, updated: "Just now" }
            : entry
        )
      );
      setNotice(`“${title}” was updated.`);
    } else {
      setEntries((current) => [
        {
          id: `local-${Date.now()}`,
          ...form,
          title,
          content,
          updated: "Just now",
          uses: 0,
        },
        ...current,
      ]);
      setNotice(`“${title}” was added to the knowledge base.`);
    }

    closeModal();
  }

  function toggleActive(entry) {
    setEntries((current) =>
      current.map((item) =>
        item.id === entry.id ? { ...item, active: !item.active } : item
      )
    );
  }

  function deleteEntry(entry) {
    const confirmed = window.confirm(`Delete “${entry.title}”?`);
    if (!confirmed) return;
    setEntries((current) => current.filter((item) => item.id !== entry.id));
    setNotice(`“${entry.title}” was deleted.`);
  }

  return (
    <>
      <PageHeader
        title="Knowledge base"
        description="The answers the AI assistant can draw on when replying by SMS."
        actions={
          <button type="button" className="primary-btn" onClick={openCreate}>
            <Plus size={17} aria-hidden="true" />
            Add entry
          </button>
        }
      />

      {notice ? (
        <div className="notice is-success" role="status">
          <BookOpen size={18} aria-hidden="true" />
          <span>{notice}</span>
        </div>
      ) : null}

      <div className="knowledge-toolbar">
        <div className="search-field">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search the knowledge base"
            aria-label="Search knowledge base"
          />
        </div>

        <div className="filter-row" role="tablist" aria-label="Filter by category">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={category === item}
              className={`filter-chip${category === item ? " is-active" : ""}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="card loading-state">
          <span className="spinner" aria-hidden="true" />
          Loading knowledge base…
        </div>
      ) : filteredEntries.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={BookOpen}
            title="No entries found"
            description="Try another search term, or add a new entry."
            action={
              <button type="button" className="primary-btn" onClick={openCreate}>
                <Plus size={16} aria-hidden="true" />
                Add entry
              </button>
            }
          />
        </div>
      ) : (
        <div className="knowledge-grid">
          {filteredEntries.map((entry) => (
            <article
              key={entry.id}
              className={`card knowledge-card${entry.active ? "" : " is-inactive"}`}
            >
              <div className="knowledge-top">
                <Badge tone={categoryTone[entry.category] || "neutral"}>
                  {entry.category}
                </Badge>
                <div className="knowledge-controls">
                  <span className="knowledge-state">
                    {entry.active ? "Active" : "Paused"}
                  </span>
                  <Switch
                    checked={entry.active}
                    onChange={() => toggleActive(entry)}
                    label={
                      entry.active
                        ? `Pause ${entry.title}`
                        : `Activate ${entry.title}`
                    }
                  />
                </div>
              </div>

              <h3>{entry.title}</h3>
              <p>{entry.content}</p>

              <footer className="knowledge-foot">
                <span>
                  {entry.uses.toLocaleString()} uses · Updated {entry.updated}
                </span>
                <div className="knowledge-actions">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => openEdit(entry)}
                    aria-label={`Edit ${entry.title}`}
                    title="Edit"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn is-danger"
                    onClick={() => deleteEntry(entry)}
                    aria-label={`Delete ${entry.title}`}
                    title="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </footer>
            </article>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={closeModal}
        title={editingId ? "Edit knowledge entry" : "Add knowledge entry"}
        description="These answers guide the AI when it replies to SMS questions."
        footer={
          <>
            <button type="button" className="ghost-btn" onClick={closeModal}>
              Cancel
            </button>
            <button type="submit" form="knowledge-form" className="primary-btn">
              {editingId ? "Save changes" : "Add entry"}
            </button>
          </>
        }
      >
        <form id="knowledge-form" onSubmit={handleSave} className="form-grid">
          <label className="field">
            <span>Title</span>
            <input
              type="text"
              value={form.title}
              onChange={(event) =>
                setForm((current) => ({ ...current, title: event.target.value }))
              }
              placeholder="e.g. Best fertilizer for maize"
              required
            />
          </label>

          <label className="field">
            <span>Category</span>
            <select
              className="select-control"
              value={form.category}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  category: event.target.value,
                }))
              }
            >
              {categories
                .filter((item) => item !== "All")
                .map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
            </select>
          </label>

          <label className="field">
            <span>Answer</span>
            <textarea
              rows={6}
              value={form.content}
              onChange={(event) =>
                setForm((current) => ({ ...current, content: event.target.value }))
              }
              placeholder="Write the answer the assistant should use. Keep it short enough for SMS."
              required
            />
          </label>

          <div className="switch-field">
            <div>
              <strong>Available to the AI</strong>
              <small>Paused entries stay saved but are not used in replies.</small>
            </div>
            <Switch
              checked={form.active}
              onChange={() =>
                setForm((current) => ({ ...current, active: !current.active }))
              }
              label="Toggle entry availability"
            />
          </div>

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
