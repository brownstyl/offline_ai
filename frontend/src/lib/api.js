import {
  conversations as mockConversations,
  customers as mockCustomers,
  knowledgeEntries as mockKnowledge,
  buildVolumeSeries,
  topQuestions,
  deliveryBreakdown,
  peakHours,
  buildResponseSeries,
} from "../data/mockData";

const wait = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));
const copy = (value) => JSON.parse(JSON.stringify(value));

/**
 * Frontend data layer.
 *
 * Every method below is mocked while the Go backend is still missing
 * /api/logs and auth endpoints. Swap a method body for a real fetch call
 * (for example `fetch("/api/logs")`) without touching the pages.
 */
export const api = {
  async getConversations() {
    await wait();
    return copy(mockConversations);
  },

  async getCustomers() {
    await wait();
    return copy(mockCustomers);
  },

  async getKnowledge() {
    await wait();
    return copy(mockKnowledge);
  },

  async getAnalytics(days = 7) {
    await wait();
    return {
      volume: buildVolumeSeries(days),
      responseTimes: buildResponseSeries(days),
      topQuestions: copy(topQuestions),
      delivery: copy(deliveryBreakdown),
      peakHours: copy(peakHours),
    };
  },

  async sendReply(conversationId, text) {
    await wait(220);
    const now = new Date();
    return {
      id: `local-${Date.now()}`,
      conversationId,
      direction: "outbound",
      ai: false,
      text: text.trim(),
      status: "sent",
      time: now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
  },
};
