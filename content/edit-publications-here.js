/* ADD OR EDIT SELECTED PUBLICATIONS HERE.
 * Use YYYY-MM-DD dates. Publications are sorted newest-first automatically.
 * Only the newest visibleItems publications are displayed. Older entries stay
 * in this file as an archive but do not appear on the website.
 * publisherLabel is the source name shown on the official-version button.
 * preprintLabel and preprintUrl are optional. The second button appears only
 * when both values are provided. authors is also optional.
 */
window.SITE_CONTENT = window.SITE_CONTENT || {};

window.SITE_CONTENT.publications = {
  heading: "Selected work",
  introduction: "Research in optical networking, wireless systems, and intelligent control.",
  visibleItems: 5,
  items: [
    {
      date: "2026-05-18",
      year: "2026",
      title: "AquaSaC: A Single Optical Waveform for Underwater Sensing and Communication",
      venue: "IEEE INFOCOM 2026",
      publisherLabel: "IEEE",
      publisherUrl: "https://ieeexplore.ieee.org/document/11571529/",
      preprintLabel: "",
      preprintUrl: ""
    },
    {
      date: "2026-05-10",
      year: "2026",
      title: "LightTells: Lights Reveal What You Are Doing",
      venue: "ACM SenSys 2026",
      publisherLabel: "ACM",
      publisherUrl: "https://doi.org/10.1145/3774906.3800483",
      preprintLabel: "",
      preprintUrl: ""
    },
    {
      date: "2025-05-19",
      year: "2025",
      title: "OPTICS: Human Activity-Aware Integrated Optical Wireless Communication and Sensing",
      venue: "IEEE INFOCOM 2025",
      publisherLabel: "IEEE",
      publisherUrl: "https://ieeexplore.ieee.org/document/11044687/",
      preprintLabel: "",
      preprintUrl: ""
    },
    {
      date: "2025-03-03",
      year: "2025",
      title: "Deep Reinforcement Learning-Based User Association in Hybrid LiFi/WiFi Indoor Networks",
      authors: "P. Hou and N. Cen",
      venue: "arXiv:2503.01803",
      publisherLabel: "",
      publisherUrl: "",
      preprintLabel: "arXiv",
      preprintUrl: "https://doi.org/10.48550/arXiv.2503.01803"
    },
    {
      date: "2024-06-01",
      year: "2024",
      title: "DC-PPO for Joint User Association and Power Allocation in Dynamic Indoor Hybrid VLC/RF Networks",
      venue: "IEEE WoWMoM 2024 · Best Paper Award Finalist",
      publisherLabel: "IEEE",
      publisherUrl: "https://ieeexplore.ieee.org/document/10579245/",
      preprintLabel: "",
      preprintUrl: ""
    }
  ],
  linkText: "View complete publication list on Google Scholar"
};
