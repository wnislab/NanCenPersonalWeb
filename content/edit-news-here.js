/* ADD OR EDIT NEWS HERE.
 * Use YYYY-MM-DD dates. Entries are sorted newest-first automatically.
 * Only the newest visibleItems entries are displayed. Older entries stay in
 * this file as an archive but do not appear on the website.
 * acceptanceRate is optional. Use an empty string when not applicable.
 */
window.SITE_CONTENT = window.SITE_CONTENT || {};

window.SITE_CONTENT.news = {
  heading: "Latest from the lab",
  introduction: "Recent publications, milestones, and recognition.",
  visibleItems: 6,
  items: [
    {
      date: "2026-08-01",
      text: "Janus—one agent, two roles for digital twin construction and network orchestration—accepted to GLOBECOM 2026.",
      acceptanceRate: ""
    },
    {
      date: "2025-12-15",
      text: "AquaSaC, a single optical waveform for underwater sensing and communication, accepted to INFOCOM 2026.",
      acceptanceRate: "18.9%"
    },
    {
      date: "2025-12-01",
      text: "Our deep reinforcement learning work on device association in hybrid LiFi/WiFi networks accepted to Computer Networks.",
      acceptanceRate: ""
    },
    {
      date: "2025-11-01",
      text: "LightTells—lights reveal what you are doing—accepted to SenSys 2026 (first round).",
      acceptanceRate: "19.0%"
    },
    {
      date: "2025-04-01",
      text: "O-UAV, our programmable optical wireless UAV networking testbed, accepted by IEEE/ACM Transactions on Networking.",
      acceptanceRate: ""
    },
    {
      date: "2024-12-01",
      text: "OPTICS, human activity-aware integrated optical wireless communication and sensing, accepted to INFOCOM 2025.",
      acceptanceRate: "18.7%"
    }
  ]
};
