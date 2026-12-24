(function () {
  const mapping = {
  "sugya-001": [
    {
      "tractate": "חולין",
      "daf": "קג",
      "coverage": "ע״ב",
      "role": "תחילת הסוגיה",
      "pageRefs": [
        "103b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=11&m=8&y=2026"
    },
    {
      "tractate": "חולין",
      "daf": "קד",
      "coverage": "ע״א",
      "role": "המשך הסוגיה",
      "pageRefs": [
        "104a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=12&m=8&y=2026"
    }
  ],
  "sugya-002": [
    {
      "tractate": "חולין",
      "daf": "קד",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "104a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=12&m=8&y=2026"
    }
  ],
  "sugya-003": [
    {
      "tractate": "חולין",
      "daf": "קד",
      "coverage": "ע״א–ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "104a",
        "104b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=12&m=8&y=2026"
    }
  ],
  "sugya-004": [
    {
      "tractate": "חולין",
      "daf": "קד",
      "coverage": "ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "104b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=12&m=8&y=2026"
    }
  ],
  "sugya-005": [
    {
      "tractate": "חולין",
      "daf": "קד",
      "coverage": "ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "104b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=12&m=8&y=2026"
    }
  ],
  "sugya-006": [
    {
      "tractate": "חולין",
      "daf": "קד",
      "coverage": "ע״ב",
      "role": "תחילת הסוגיה",
      "pageRefs": [
        "104b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=12&m=8&y=2026"
    },
    {
      "tractate": "חולין",
      "daf": "קה",
      "coverage": "ע״א",
      "role": "המשך הסוגיה",
      "pageRefs": [
        "105a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=13&m=8&y=2026"
    }
  ],
  "sugya-007": [
    {
      "tractate": "חולין",
      "daf": "קה",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "105a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=13&m=8&y=2026"
    }
  ],
  "sugya-008": [
    {
      "tractate": "חולין",
      "daf": "קה",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "105a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=13&m=8&y=2026"
    }
  ],
  "sugya-009": [
    {
      "tractate": "חולין",
      "daf": "קה",
      "coverage": "ע״א–ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "105a",
        "105b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=13&m=8&y=2026"
    }
  ],
  "sugya-010": [
    {
      "tractate": "חולין",
      "daf": "קה",
      "coverage": "ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "105b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=13&m=8&y=2026"
    }
  ],
  "sugya-011": [
    {
      "tractate": "חולין",
      "daf": "קה",
      "coverage": "ע״ב",
      "role": "תחילת הסוגיה",
      "pageRefs": [
        "105b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=13&m=8&y=2026"
    },
    {
      "tractate": "חולין",
      "daf": "קו",
      "coverage": "ע״א",
      "role": "המשך הסוגיה",
      "pageRefs": [
        "106a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=14&m=8&y=2026"
    }
  ],
  "sugya-012": [
    {
      "tractate": "חולין",
      "daf": "קו",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "106a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=14&m=8&y=2026"
    }
  ],
  "sugya-013": [
    {
      "tractate": "חולין",
      "daf": "קו",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "106a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=14&m=8&y=2026"
    }
  ],
  "sugya-014": [
    {
      "tractate": "חולין",
      "daf": "קו",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "106a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=14&m=8&y=2026"
    }
  ],
  "sugya-015": [
    {
      "tractate": "חולין",
      "daf": "קו",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "106a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=14&m=8&y=2026"
    }
  ],
  "sugya-016": [
    {
      "tractate": "חולין",
      "daf": "קו",
      "coverage": "ע״א–ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "106a",
        "106b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=14&m=8&y=2026"
    }
  ],
  "sugya-017": [
    {
      "tractate": "חולין",
      "daf": "קו",
      "coverage": "ע״ב",
      "role": "תחילת הסוגיה",
      "pageRefs": [
        "106b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=14&m=8&y=2026"
    },
    {
      "tractate": "חולין",
      "daf": "קז",
      "coverage": "ע״א",
      "role": "המשך הסוגיה",
      "pageRefs": [
        "107a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=15&m=8&y=2026"
    }
  ],
  "sugya-018": [
    {
      "tractate": "חולין",
      "daf": "קז",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "107a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=15&m=8&y=2026"
    }
  ],
  "sugya-019": [
    {
      "tractate": "חולין",
      "daf": "קז",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "107a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=15&m=8&y=2026"
    }
  ],
  "sugya-020": [
    {
      "tractate": "חולין",
      "daf": "קז",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "107a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=15&m=8&y=2026"
    }
  ],
  "sugya-021": [
    {
      "tractate": "חולין",
      "daf": "קז",
      "coverage": "ע״א–ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "107a",
        "107b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=15&m=8&y=2026"
    }
  ],
  "sugya-022": [
    {
      "tractate": "חולין",
      "daf": "קז",
      "coverage": "ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "107b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=15&m=8&y=2026"
    }
  ],
  "sugya-023": [
    {
      "tractate": "חולין",
      "daf": "קז",
      "coverage": "ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "107b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=15&m=8&y=2026"
    }
  ],
  "sugya-024": [
    {
      "tractate": "חולין",
      "daf": "קז",
      "coverage": "ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "107b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=15&m=8&y=2026"
    }
  ],
  "sugya-025": [
    {
      "tractate": "חולין",
      "daf": "קז",
      "coverage": "ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "107b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=15&m=8&y=2026"
    }
  ],
  "sugya-026": [
    {
      "tractate": "חולין",
      "daf": "קז",
      "coverage": "ע״ב",
      "role": "תחילת הסוגיה",
      "pageRefs": [
        "107b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=15&m=8&y=2026"
    },
    {
      "tractate": "חולין",
      "daf": "קח",
      "coverage": "ע״א",
      "role": "המשך הסוגיה",
      "pageRefs": [
        "108a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=16&m=8&y=2026"
    }
  ],
  "sugya-027": [
    {
      "tractate": "חולין",
      "daf": "קח",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "108a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=16&m=8&y=2026"
    }
  ],
  "sugya-028": [
    {
      "tractate": "חולין",
      "daf": "קח",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "108a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=16&m=8&y=2026"
    }
  ],
  "sugya-029": [
    {
      "tractate": "חולין",
      "daf": "קח",
      "coverage": "ע״א–ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "108a",
        "108b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=16&m=8&y=2026"
    }
  ],
  "sugya-030": [
    {
      "tractate": "חולין",
      "daf": "קח",
      "coverage": "ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "108b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=16&m=8&y=2026"
    }
  ],
  "sugya-031": [
    {
      "tractate": "חולין",
      "daf": "קח",
      "coverage": "ע״ב",
      "role": "תחילת הסוגיה",
      "pageRefs": [
        "108b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=16&m=8&y=2026"
    },
    {
      "tractate": "חולין",
      "daf": "קט",
      "coverage": "ע״א",
      "role": "המשך הסוגיה",
      "pageRefs": [
        "109a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=17&m=8&y=2026"
    }
  ],
  "sugya-032": [
    {
      "tractate": "חולין",
      "daf": "קט",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "109a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=17&m=8&y=2026"
    }
  ],
  "sugya-033": [
    {
      "tractate": "חולין",
      "daf": "קט",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "109a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=17&m=8&y=2026"
    }
  ],
  "sugya-034": [
    {
      "tractate": "חולין",
      "daf": "קט",
      "coverage": "ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "109b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=17&m=8&y=2026"
    }
  ],
  "sugya-035": [
    {
      "tractate": "חולין",
      "daf": "קט",
      "coverage": "ע״ב",
      "role": "תחילת הסוגיה",
      "pageRefs": [
        "109b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=17&m=8&y=2026"
    },
    {
      "tractate": "חולין",
      "daf": "קי",
      "coverage": "ע״א",
      "role": "המשך הסוגיה",
      "pageRefs": [
        "110a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=18&m=8&y=2026"
    }
  ],
  "sugya-036": [
    {
      "tractate": "חולין",
      "daf": "קי",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "110a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=18&m=8&y=2026"
    }
  ],
  "sugya-037": [
    {
      "tractate": "חולין",
      "daf": "קי",
      "coverage": "ע״א–ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "110a",
        "110b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=18&m=8&y=2026"
    }
  ],
  "sugya-038": [
    {
      "tractate": "חולין",
      "daf": "קי",
      "coverage": "ע״ב",
      "role": "תחילת הסוגיה",
      "pageRefs": [
        "110b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=18&m=8&y=2026"
    },
    {
      "tractate": "חולין",
      "daf": "קיא",
      "coverage": "ע״א",
      "role": "המשך הסוגיה",
      "pageRefs": [
        "111a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=19&m=8&y=2026"
    }
  ],
  "sugya-039": [
    {
      "tractate": "חולין",
      "daf": "קיא",
      "coverage": "ע״א–ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "111a",
        "111b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=19&m=8&y=2026"
    }
  ],
  "sugya-040": [
    {
      "tractate": "חולין",
      "daf": "קיא",
      "coverage": "ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "111b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=19&m=8&y=2026"
    }
  ],
  "sugya-041": [
    {
      "tractate": "חולין",
      "daf": "קיא",
      "coverage": "ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "111b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=19&m=8&y=2026"
    }
  ],
  "sugya-042": [
    {
      "tractate": "חולין",
      "daf": "קיא",
      "coverage": "ע״ב",
      "role": "תחילת הסוגיה",
      "pageRefs": [
        "111b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=19&m=8&y=2026"
    },
    {
      "tractate": "חולין",
      "daf": "קיב",
      "coverage": "ע״א",
      "role": "המשך הסוגיה",
      "pageRefs": [
        "112a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=20&m=8&y=2026"
    }
  ],
  "sugya-043": [
    {
      "tractate": "חולין",
      "daf": "קיב",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "112a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=20&m=8&y=2026"
    }
  ],
  "sugya-044": [
    {
      "tractate": "חולין",
      "daf": "קיב",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "112a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=20&m=8&y=2026"
    }
  ],
  "sugya-045": [
    {
      "tractate": "חולין",
      "daf": "קיב",
      "coverage": "ע״א–ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "112a",
        "112b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=20&m=8&y=2026"
    }
  ],
  "sugya-046": [
    {
      "tractate": "חולין",
      "daf": "קיב",
      "coverage": "ע״ב",
      "role": "תחילת הסוגיה",
      "pageRefs": [
        "112b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=20&m=8&y=2026"
    },
    {
      "tractate": "חולין",
      "daf": "קיג",
      "coverage": "ע״א",
      "role": "המשך הסוגיה",
      "pageRefs": [
        "113a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=21&m=8&y=2026"
    }
  ],
  "sugya-047": [
    {
      "tractate": "חולין",
      "daf": "קיג",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "113a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=21&m=8&y=2026"
    }
  ],
  "sugya-048": [
    {
      "tractate": "חולין",
      "daf": "קיג",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "113a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=21&m=8&y=2026"
    }
  ],
  "sugya-049": [
    {
      "tractate": "חולין",
      "daf": "קיג",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "113a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=21&m=8&y=2026"
    }
  ],
  "sugya-050": [
    {
      "tractate": "חולין",
      "daf": "קיג",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "113a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=21&m=8&y=2026"
    }
  ],
  "sugya-051": [
    {
      "tractate": "חולין",
      "daf": "קיג",
      "coverage": "ע״א–ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "113a",
        "113b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=21&m=8&y=2026"
    }
  ],
  "sugya-052": [
    {
      "tractate": "חולין",
      "daf": "קיג",
      "coverage": "ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "113b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=21&m=8&y=2026"
    }
  ],
  "sugya-053": [
    {
      "tractate": "חולין",
      "daf": "קיג",
      "coverage": "ע״ב",
      "role": "תחילת הסוגיה",
      "pageRefs": [
        "113b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=21&m=8&y=2026"
    },
    {
      "tractate": "חולין",
      "daf": "קיד",
      "coverage": "ע״א",
      "role": "המשך הסוגיה",
      "pageRefs": [
        "114a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=22&m=8&y=2026"
    }
  ],
  "sugya-054": [
    {
      "tractate": "חולין",
      "daf": "קיד",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "114a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=22&m=8&y=2026"
    }
  ],
  "sugya-055": [
    {
      "tractate": "חולין",
      "daf": "קיד",
      "coverage": "ע״א–ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "114a",
        "114b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=22&m=8&y=2026"
    }
  ],
  "sugya-056": [
    {
      "tractate": "חולין",
      "daf": "קיד",
      "coverage": "ע״ב",
      "role": "תחילת הסוגיה",
      "pageRefs": [
        "114b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=22&m=8&y=2026"
    },
    {
      "tractate": "חולין",
      "daf": "קטו",
      "coverage": "ע״א",
      "role": "המשך הסוגיה",
      "pageRefs": [
        "115a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=23&m=8&y=2026"
    }
  ],
  "sugya-057": [
    {
      "tractate": "חולין",
      "daf": "קטו",
      "coverage": "ע״א–ע״ב",
      "role": "תחילת הסוגיה",
      "pageRefs": [
        "115a",
        "115b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=23&m=8&y=2026"
    },
    {
      "tractate": "חולין",
      "daf": "קטז",
      "coverage": "ע״א",
      "role": "המשך הסוגיה",
      "pageRefs": [
        "116a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=24&m=8&y=2026"
    }
  ],
  "sugya-058": [
    {
      "tractate": "חולין",
      "daf": "קטז",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "116a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=24&m=8&y=2026"
    }
  ],
  "sugya-059": [
    {
      "tractate": "חולין",
      "daf": "קטז",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "116a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=24&m=8&y=2026"
    }
  ],
  "sugya-060": [
    {
      "tractate": "חולין",
      "daf": "קטז",
      "coverage": "ע״א–ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "116a",
        "116b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=24&m=8&y=2026"
    }
  ],
  "sugya-061": [
    {
      "tractate": "חולין",
      "daf": "קטז",
      "coverage": "ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "116b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=24&m=8&y=2026"
    }
  ],
  "sugya-062": [
    {
      "tractate": "חולין",
      "daf": "קטז",
      "coverage": "ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "116b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=24&m=8&y=2026"
    }
  ],
  "sugya-063": [
    {
      "tractate": "חולין",
      "daf": "קטז",
      "coverage": "ע״ב",
      "role": "תחילת הסוגיה",
      "pageRefs": [
        "116b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=24&m=8&y=2026"
    },
    {
      "tractate": "חולין",
      "daf": "קיז",
      "coverage": "ע״א",
      "role": "המשך הסוגיה",
      "pageRefs": [
        "117a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=25&m=8&y=2026"
    }
  ],
  "sugya-064": [
    {
      "tractate": "חולין",
      "daf": "קיז",
      "coverage": "ע״א",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "117a"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=25&m=8&y=2026"
    }
  ],
  "sugya-065": [
    {
      "tractate": "חולין",
      "daf": "קיז",
      "coverage": "ע״א–ע״ב",
      "role": "הסוגיה בדף זה",
      "pageRefs": [
        "117a",
        "117b"
      ],
      "url": "https://daf-yomi.com/dafyomi.aspx?d=25&m=8&y=2026"
    }
  ]
};
  window.KOL_HABASAR_PORTAL_REFS = Object.freeze(mapping);
})();
