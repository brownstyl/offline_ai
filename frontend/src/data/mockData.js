// Mock data for the frontend phase. The shapes here mirror what the Go
// backend should eventually return from /api/logs, /api/customers and
// /api/analytics, so pages can switch to real data without restructuring.

export const adminUser = {
  name: "Odeh Gabriel",
  email: "admin@nexussms.com",
  role: "Administrator",
  phone: "+254 700 100 200",
};

export const customers = [
  {
    id: "u1",
    name: "Amina Otieno",
    phone: "+254 712 345 678",
    county: "Nairobi",
    messages: 128,
    status: "active",
    lastActive: "2 min ago",
    minutesAgo: 2,
  },
  {
    id: "u2",
    name: "Brian Kimani",
    phone: "+254 723 456 789",
    county: "Nakuru",
    messages: 96,
    status: "active",
    lastActive: "18 min ago",
    minutesAgo: 18,
  },
  {
    id: "u3",
    name: "Grace Wanjiku",
    phone: "+254 734 567 890",
    county: "Kisumu",
    messages: 84,
    status: "active",
    lastActive: "41 min ago",
    minutesAgo: 41,
  },
  {
    id: "u4",
    name: "David Ochieng",
    phone: "+254 745 678 901",
    county: "Mombasa",
    messages: 61,
    status: "idle",
    lastActive: "3 hours ago",
    minutesAgo: 180,
  },
  {
    id: "u5",
    name: "Faith Njeri",
    phone: "+254 756 789 012",
    county: "Eldoret",
    messages: 57,
    status: "active",
    lastActive: "1 hour ago",
    minutesAgo: 60,
  },
  {
    id: "u6",
    name: "Peter Mwangi",
    phone: "+254 767 890 123",
    county: "Thika",
    messages: 44,
    status: "idle",
    lastActive: "Yesterday",
    minutesAgo: 1440,
  },
  {
    id: "u7",
    name: "Mercy Achieng",
    phone: "+254 778 901 234",
    county: "Kisumu",
    messages: 39,
    status: "active",
    lastActive: "22 min ago",
    minutesAgo: 22,
  },
  {
    id: "u8",
    name: "Samuel Kiptoo",
    phone: "+254 789 012 345",
    county: "Kericho",
    messages: 33,
    status: "idle",
    lastActive: "Yesterday",
    minutesAgo: 1500,
  },
  {
    id: "u9",
    name: "Lucy Wambui",
    phone: "+254 790 123 456",
    county: "Nyeri",
    messages: 27,
    status: "active",
    lastActive: "6 hours ago",
    minutesAgo: 360,
  },
  {
    id: "u10",
    name: "Hassan Ali",
    phone: "+254 701 234 567",
    county: "Garissa",
    messages: 19,
    status: "blocked",
    lastActive: "5 days ago",
    minutesAgo: 7200,
  },
];

export const conversations = [
  {
    id: "c1",
    customerId: "u1",
    name: "Amina Otieno",
    phone: "+254 712 345 678",
    county: "Nairobi",
    unread: 2,
    status: "open",
    flagged: false,
    minutesAgo: 2,
    lastActive: "2 min ago",
    preview: "Asante. Do you also have advice for beans?",
    messages: [
      {
        id: "m1",
        direction: "inbound",
        text: "Habari. Which fertilizer should I use for maize in Rift Valley?",
        time: "09:36",
      },
      {
        id: "m2",
        direction: "outbound",
        ai: true,
        text: "For maize in Rift Valley, apply DAP at planting (about 50 kg per acre), then top-dress with CAN after 4-6 weeks. A soil test will give you the most accurate rates.",
        time: "09:36",
        status: "delivered",
      },
      {
        id: "m3",
        direction: "inbound",
        text: "Asante. Do you also have advice for beans?",
        time: "09:42",
      },
    ],
  },
  {
    id: "c2",
    customerId: "u2",
    name: "Brian Kimani",
    phone: "+254 723 456 789",
    county: "Nakuru",
    unread: 1,
    status: "open",
    flagged: false,
    minutesAgo: 18,
    lastActive: "18 min ago",
    preview: "I used the fungicide but the leaves are still curling.",
    messages: [
      {
        id: "m1",
        direction: "inbound",
        text: "My tomato leaves have brown spots and are curling. What can I do?",
        time: "09:12",
      },
      {
        id: "m2",
        direction: "outbound",
        ai: true,
        text: "That sounds like early blight. Remove and burn affected leaves, avoid watering the foliage, and spray a copper-based fungicide every 7-10 days. Keep plants spaced for airflow.",
        time: "09:13",
        status: "delivered",
      },
      {
        id: "m3",
        direction: "inbound",
        text: "I used the fungicide but the leaves are still curling.",
        time: "09:24",
      },
    ],
  },
  {
    id: "c3",
    customerId: "u3",
    name: "Grace Wanjiku",
    phone: "+254 734 567 890",
    county: "Kisumu",
    unread: 0,
    status: "resolved",
    flagged: false,
    minutesAgo: 41,
    lastActive: "41 min ago",
    preview: "Asante sana for the help.",
    messages: [
      {
        id: "m1",
        direction: "inbound",
        text: "What are the first signs of malaria?",
        time: "08:48",
      },
      {
        id: "m2",
        direction: "outbound",
        ai: true,
        text: "Common early signs are fever, chills, headache and body aches. Please visit a clinic for a malaria test before taking any medicine. Seek urgent care for confusion or difficulty breathing.",
        time: "08:49",
        status: "delivered",
      },
      {
        id: "m3",
        direction: "inbound",
        text: "Asante sana for the help.",
        time: "08:55",
      },
      {
        id: "m4",
        direction: "outbound",
        ai: true,
        text: "Karibu. Reply here any time you need information.",
        time: "08:55",
        status: "delivered",
      },
    ],
  },
  {
    id: "c4",
    customerId: "u4",
    name: "David Ochieng",
    phone: "+254 745 678 901",
    county: "Mombasa",
    unread: 0,
    status: "escalated",
    flagged: true,
    minutesAgo: 180,
    lastActive: "3 hours ago",
    preview: "It has been two days and she is weaker.",
    messages: [
      {
        id: "m1",
        direction: "inbound",
        text: "My dairy cow is not eating and looks weak. What should I do?",
        time: "06:20",
      },
      {
        id: "m2",
        direction: "outbound",
        ai: true,
        text: "Stop any new feed, make sure she has clean water, and check her temperature if you can. A cow that has not eaten for a day needs a vet visit. I can share signs to watch for.",
        time: "06:21",
        status: "delivered",
      },
      {
        id: "m3",
        direction: "inbound",
        text: "It has been two days and she is weaker.",
        time: "06:44",
      },
      {
        id: "m4",
        direction: "outbound",
        ai: false,
        text: "Thank you for the update. We are flagging this for a livestock officer to call you shortly. Please keep the cow warm and offer water.",
        time: "07:02",
        status: "delivered",
      },
    ],
  },
  {
    id: "c5",
    customerId: "u5",
    name: "Faith Njeri",
    phone: "+254 756 789 012",
    county: "Eldoret",
    unread: 1,
    status: "open",
    flagged: false,
    minutesAgo: 60,
    lastActive: "1 hour ago",
    preview: "When is the best time to plant beans in Uasin Gishu?",
    messages: [
      {
        id: "m1",
        direction: "inbound",
        text: "When is the best time to plant beans in Uasin Gishu?",
        time: "08:31",
      },
    ],
  },
  {
    id: "c6",
    customerId: "u6",
    name: "Peter Mwangi",
    phone: "+254 767 890 123",
    county: "Thika",
    unread: 0,
    status: "resolved",
    flagged: false,
    minutesAgo: 1440,
    lastActive: "Yesterday",
    preview: "Thank you, I will try that.",
    messages: [
      {
        id: "m1",
        direction: "inbound",
        text: "How much water does sukuma wiki need?",
        time: "17:05",
      },
      {
        id: "m2",
        direction: "outbound",
        ai: true,
        text: "Kale needs about 2-3 cm of water per week. Water early in the morning and keep the soil moist but not waterlogged. Mulch helps hold moisture.",
        time: "17:05",
        status: "delivered",
      },
      {
        id: "m3",
        direction: "inbound",
        text: "Thank you, I will try that.",
        time: "17:12",
      },
    ],
  },
  {
    id: "c7",
    customerId: "u7",
    name: "Mercy Achieng",
    phone: "+254 778 901 234",
    county: "Kisumu",
    unread: 1,
    status: "open",
    flagged: false,
    minutesAgo: 22,
    lastActive: "22 min ago",
    preview: "How much does a 50 kg bag of DAP cost today?",
    messages: [
      {
        id: "m1",
        direction: "inbound",
        text: "How much does a 50 kg bag of DAP cost today?",
        time: "09:20",
      },
    ],
  },
  {
    id: "c8",
    customerId: "u8",
    name: "Samuel Kiptoo",
    phone: "+254 789 012 345",
    county: "Kericho",
    unread: 0,
    status: "open",
    flagged: false,
    minutesAgo: 1500,
    lastActive: "Yesterday",
    preview: "Do I need a soil test before planting tea?",
    messages: [
      {
        id: "m1",
        direction: "inbound",
        text: "Do I need a soil test before planting tea?",
        time: "16:40",
      },
      {
        id: "m2",
        direction: "outbound",
        ai: true,
        text: "Yes. A soil test is recommended before planting tea so you can correct acidity and nutrients early. Your local agriculture office can advise on where to test.",
        time: "16:41",
        status: "delivered",
      },
    ],
  },
];

export const notifications = [
  {
    id: "n1",
    type: "warning",
    title: "Delivery failures detected",
    body: "4 outbound messages failed in the last hour.",
    time: "12 min ago",
  },
  {
    id: "n2",
    type: "info",
    title: "New customer",
    body: "Hassan Ali joined the SMS assistant.",
    time: "40 min ago",
  },
  {
    id: "n3",
    type: "success",
    title: "Daily digest ready",
    body: "184 conversations handled today.",
    time: "1 hour ago",
  },
];

export const knowledgeEntries = [
  {
    id: "k1",
    title: "Best fertilizer for maize",
    category: "Crops",
    content:
      "Apply DAP at planting (about 50 kg per acre) and top-dress with CAN after 4-6 weeks. A soil test gives the most accurate rates.",
    updated: "2 days ago",
    active: true,
    uses: 412,
  },
  {
    id: "k2",
    title: "Managing tomato blight",
    category: "Crops",
    content:
      "Remove and burn affected leaves, water at the base, and spray a copper-based fungicide every 7-10 days. Space plants for airflow.",
    updated: "4 days ago",
    active: true,
    uses: 286,
  },
  {
    id: "k3",
    title: "Bean planting calendar",
    category: "Crops",
    content:
      "Long rains: March to May. Short rains: October to December. Plant when the first steady rains arrive and the soil is moist.",
    updated: "1 week ago",
    active: true,
    uses: 198,
  },
  {
    id: "k4",
    title: "Caring for dairy cows",
    category: "Livestock",
    content:
      "Provide clean water at all times, 12-14 kg of dry matter per day, and a mineral lick. Call a vet if a cow stops eating for 24 hours.",
    updated: "1 week ago",
    active: true,
    uses: 174,
  },
  {
    id: "k5",
    title: "Common malaria symptoms",
    category: "Health",
    content:
      "Fever, chills, headache and body aches. Visit a clinic for a test before taking medicine. Seek urgent care for confusion or breathing difficulty.",
    updated: "2 weeks ago",
    active: true,
    uses: 331,
  },
  {
    id: "k6",
    title: "Kale irrigation basics",
    category: "Crops",
    content:
      "Kale needs 2-3 cm of water per week. Water early in the morning, keep soil moist but not waterlogged, and mulch to hold moisture.",
    updated: "2 weeks ago",
    active: true,
    uses: 152,
  },
  {
    id: "k7",
    title: "Registering for SHA cover",
    category: "General",
    content:
      "Dial *147# from your phone or visit the SHA website. Have your ID or birth certificate and a phone number ready.",
    updated: "3 weeks ago",
    active: true,
    uses: 267,
  },
  {
    id: "k8",
    title: "Supporting learners at home",
    category: "Education",
    content:
      "Set a short daily routine, keep sessions to 30 minutes, and praise effort. Ask the school for the current term's reading list.",
    updated: "1 month ago",
    active: false,
    uses: 88,
  },
];

export const dashboardKpis = [
  {
    label: "Messages today",
    value: "184",
    delta: "+12.4%",
    trend: "up",
    tone: "good",
    icon: "message",
    spark: [120, 132, 128, 150, 161, 174, 184],
  },
  {
    label: "Active customers",
    value: "1,284",
    delta: "+3.2%",
    trend: "up",
    tone: "good",
    icon: "users",
    spark: [1180, 1195, 1210, 1232, 1240, 1268, 1284],
  },
  {
    label: "Avg. response time",
    value: "6.2s",
    delta: "-18.0%",
    trend: "down",
    tone: "good",
    icon: "clock",
    spark: [9.8, 9.1, 8.4, 7.9, 7.2, 6.8, 6.2],
  },
  {
    label: "AI resolution rate",
    value: "94.2%",
    delta: "+1.1%",
    trend: "up",
    tone: "good",
    icon: "sparkles",
    spark: [91, 91.8, 92.4, 93, 93.4, 93.8, 94.2],
  },
];

export const weeklyVolume = [
  { day: "Mon", inbound: 148, outbound: 132 },
  { day: "Tue", inbound: 162, outbound: 151 },
  { day: "Wed", inbound: 155, outbound: 147 },
  { day: "Thu", inbound: 178, outbound: 160 },
  { day: "Fri", inbound: 184, outbound: 171 },
  { day: "Sat", inbound: 121, outbound: 108 },
  { day: "Sun", inbound: 99, outbound: 88 },
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Deterministic, seeded series so charts look stable between renders.
export function buildVolumeSeries(days) {
  const end = new Date(2026, 11, 4);
  const series = [];

  for (let i = days - 1; i >= 0; i -= 1) {
    const date = new Date(end);
    date.setDate(end.getDate() - i);

    const seed = date.getDate() + date.getMonth() * 31;
    const weekday = date.getDay();
    const weekendFactor = weekday === 0 ? 0.55 : weekday === 6 ? 0.7 : 1;
    const inbound = Math.round(
      (110 + ((seed * 37) % 70) + Math.sin(seed / 3) * 18) * weekendFactor
    );
    const outbound = Math.round(
      (98 + ((seed * 53) % 64) + Math.cos(seed / 4) * 14) * weekendFactor
    );

    series.push({
      label: `${MONTHS[date.getMonth()]} ${date.getDate()}`,
      weekday: WEEKDAYS[weekday],
      inbound,
      outbound,
    });
  }

  return series;
}

export function buildResponseSeries(days) {
  return buildVolumeSeries(days).map((point, index, all) => ({
    label: point.label,
    seconds: Number((8.8 - (index / Math.max(all.length - 1, 1)) * 2.6).toFixed(1)),
  }));
}

export const topQuestions = [
  { question: "Best fertilizer for maize", short: "Maize fertilizer", count: 412 },
  { question: "Tomato blight treatment", short: "Tomato blight", count: 286 },
  { question: "Malaria symptoms", short: "Malaria symptoms", count: 331 },
  { question: "Bean planting season", short: "Bean planting", count: 198 },
  { question: "Dairy cow not eating", short: "Cow not eating", count: 174 },
  { question: "Kale irrigation", short: "Kale irrigation", count: 152 },
];

export const deliveryBreakdown = {
  delivered: 4812,
  pending: 86,
  failed: 38,
};

export const peakHours = [
  { hour: "6a", messages: 48 },
  { hour: "7a", messages: 92 },
  { hour: "8a", messages: 164 },
  { hour: "9a", messages: 221 },
  { hour: "10a", messages: 198 },
  { hour: "11a", messages: 176 },
  { hour: "12p", messages: 142 },
  { hour: "1p", messages: 128 },
  { hour: "2p", messages: 154 },
  { hour: "3p", messages: 186 },
  { hour: "4p", messages: 203 },
  { hour: "5p", messages: 178 },
  { hour: "6p", messages: 132 },
  { hour: "7p", messages: 96 },
  { hour: "8p", messages: 61 },
];
