import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCheck,
  Flag,
  Inbox,
  Search,
  Send,
  Sparkles,
} from "lucide-react";
import Badge from "../components/Badge";
import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";
import { api } from "../lib/api";

const filters = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "escalated", label: "Escalated" },
];

const statusTone = {
  open: "info",
  resolved: "success",
  escalated: "warning",
};

function initialsOf(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export default function Messages() {
  const [searchParams] = useSearchParams();
  const queryParam = searchParams.get("q") ?? "";
  const threadParam = searchParams.get("thread");

  const [threads, setThreads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(queryParam);
  const [filter, setFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(threadParam);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [mobileThreadOpen, setMobileThreadOpen] = useState(Boolean(threadParam));

  const scrollRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    let active = true;

    api.getConversations().then((data) => {
      if (!active) return;
      setThreads(data);
      setSelectedId((current) =>
        data.some((thread) => thread.id === current)
          ? current
          : data[0]?.id || null
      );
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setSearch(queryParam);
  }, [queryParam]);

  const visibleThreads = useMemo(() => {
    const query = search.trim().toLowerCase();

    return threads.filter((thread) => {
      const matchesFilter =
        filter === "all" ||
        (filter === "unread" && thread.unread > 0) ||
        (filter === "escalated" && thread.status === "escalated");

      const matchesSearch =
        !query ||
        [thread.name, thread.phone, thread.preview].some((value) =>
          value.toLowerCase().includes(query)
        );

      return matchesFilter && matchesSearch;
    });
  }, [threads, search, filter]);

  const selectedThread = threads.find((thread) => thread.id === selectedId) || null;
  const totalUnread = threads.reduce((sum, thread) => sum + thread.unread, 0);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [selectedId, selectedThread?.messages.length]);

  function selectThread(thread) {
    setSelectedId(thread.id);
    setMobileThreadOpen(true);
    setThreads((current) =>
      current.map((item) => (item.id === thread.id ? { ...item, unread: 0 } : item))
    );
  }

  function updateThread(patch) {
    if (!selectedThread) return;
    setThreads((current) =>
      current.map((thread) =>
        thread.id === selectedThread.id ? { ...thread, ...patch } : thread
      )
    );
  }

  async function handleSend(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || !selectedThread || sending) return;

    setSending(true);
    const message = await api.sendReply(selectedThread.id, text);

    setThreads((current) =>
      current.map((thread) =>
        thread.id === selectedThread.id
          ? {
              ...thread,
              preview: text,
              lastActive: "Just now",
              messages: [...thread.messages, message],
            }
          : thread
      )
    );
    setDraft("");
    setSending(false);
  }

  function handleComposerKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      formRef.current?.requestSubmit();
    }
  }

  return (
    <>
      <PageHeader
        title="Messages"
        description="Read incoming SMS questions and reply as the support team."
        actions={
          <span className="env-pill">
            <span className="status-dot" aria-hidden="true" />
            {totalUnread} unread
          </span>
        }
      />

      <div
        className={`messages-layout${mobileThreadOpen ? " is-thread-open" : ""}`}
      >
        <section className="card inbox-panel">
          <div className="inbox-head">
            <div>
              <h2>Inbox</h2>
              <p>{visibleThreads.length} conversations</p>
            </div>
            <span className="inbox-count">{totalUnread}</span>
          </div>

          <div className="search-field">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, phone or message"
              aria-label="Search conversations"
            />
          </div>

          <div className="filter-row" role="tablist" aria-label="Filter conversations">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                className={`filter-chip${filter === item.id ? " is-active" : ""}`}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="thread-list">
            {loading ? (
              <div className="loading-state">
                <span className="spinner" aria-hidden="true" />
                Loading conversations…
              </div>
            ) : visibleThreads.length === 0 ? (
              <EmptyState
                icon={Inbox}
                title="No conversations found"
                description="Try a different search or filter."
              />
            ) : (
              visibleThreads.map((thread) => (
                <button
                  key={thread.id}
                  type="button"
                  className={`thread-item${thread.id === selectedId ? " is-selected" : ""}${
                    thread.unread ? " is-unread" : ""
                  }`}
                  onClick={() => selectThread(thread)}
                >
                  <span className="avatar">{initialsOf(thread.name)}</span>
                  <span className="thread-item-body">
                    <span className="thread-item-top">
                      <strong>{thread.name}</strong>
                      <small>{thread.lastActive}</small>
                    </span>
                    <span className="thread-item-preview">{thread.preview}</span>
                  </span>
                  {thread.unread > 0 ? (
                    <span className="unread-dot" aria-label={`${thread.unread} unread`}>
                      {thread.unread}
                    </span>
                  ) : null}
                </button>
              ))
            )}
          </div>
        </section>

        <section className="card thread-panel">
          {selectedThread ? (
            <>
              <header className="thread-head">
                <button
                  type="button"
                  className="icon-btn thread-back"
                  onClick={() => setMobileThreadOpen(false)}
                  aria-label="Back to conversations"
                >
                  <ArrowLeft size={19} />
                </button>

                <span className="avatar avatar-lg">{initialsOf(selectedThread.name)}</span>
                <div className="thread-head-info">
                  <strong>{selectedThread.name}</strong>
                  <small>
                    {selectedThread.phone} · {selectedThread.county}
                  </small>
                </div>

                <div className="thread-head-actions">
                  <Badge tone={statusTone[selectedThread.status]}>
                    {selectedThread.status}
                  </Badge>
                  <button
                    type="button"
                    className={`icon-btn${selectedThread.flagged ? " is-flagged" : ""}`}
                    onClick={() => updateThread({ flagged: !selectedThread.flagged })}
                    aria-label={
                      selectedThread.flagged
                        ? "Remove escalation flag"
                        : "Flag conversation"
                    }
                    title={selectedThread.flagged ? "Remove flag" : "Flag conversation"}
                  >
                    <Flag size={17} />
                  </button>
                  <button
                    type="button"
                    className="ghost-btn ghost-btn-sm"
                    onClick={() =>
                      updateThread({
                        status:
                          selectedThread.status === "resolved" ? "open" : "resolved",
                      })
                    }
                  >
                    {selectedThread.status === "resolved"
                      ? "Reopen"
                      : "Mark resolved"}
                  </button>
                </div>
              </header>

              <div className="thread-messages" ref={scrollRef}>
                {selectedThread.messages.map((message) => {
                  const outbound = message.direction === "outbound";
                  return (
                    <div
                      key={message.id}
                      className={`message-row${outbound ? " is-outbound" : ""}`}
                    >
                      {!outbound ? (
                        <span className="message-avatar">
                          {initialsOf(selectedThread.name)}
                        </span>
                      ) : null}

                      <div className="message-bubble">
                        <p>{message.text}</p>
                        <div className="message-meta">
                          {outbound ? (
                            <span className={`ai-chip${message.ai ? "" : " is-human"}`}>
                              {message.ai ? (
                                <Sparkles size={11} aria-hidden="true" />
                              ) : null}
                              {message.ai ? "AI assistant" : "Support agent"}
                            </span>
                          ) : null}
                          <span>{message.time}</span>
                          {outbound ? (
                            <CheckCheck
                              size={13}
                              aria-label={message.status || "sent"}
                            />
                          ) : null}
                        </div>
                      </div>

                      {outbound ? (
                        <span className="message-avatar is-agent" aria-hidden="true">
                          <Sparkles size={14} />
                        </span>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              <form className="composer" onSubmit={handleSend} ref={formRef}>
                <textarea
                  rows={2}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={handleComposerKeyDown}
                  placeholder="Write a reply to this customer…"
                  aria-label="Reply message"
                  maxLength={480}
                />
                <div className="composer-foot">
                  <span>
                    {draft.length}/480 · SMS reply
                  </span>
                  <button
                    type="submit"
                    className="primary-btn"
                    disabled={!draft.trim() || sending}
                  >
                    {sending ? "Sending…" : "Send reply"}
                    {!sending ? <Send size={16} aria-hidden="true" /> : null}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <EmptyState
              icon={Inbox}
              title="Select a conversation"
              description="Choose a conversation from the inbox to read the thread."
            />
          )}
        </section>
      </div>
    </>
  );
}
