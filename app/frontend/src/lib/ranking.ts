export type Source = 'Knowledge base' | 'Catalog' | 'Skills' | 'Incidents' | 'External';

export type SearchDoc = {
  id: string;
  title: string;
  snippet: string;
  source: Source;
  /** Lifetime document views, mirroring sys_view_count. */
  views: number;
  /** Days since the document was last updated. */
  daysOld: number;
  /** Precomputed dense-embedding similarity to the query, 0–1. */
  dense: number;
  /** Graded relevance label used for evaluation: 0 irrelevant → 3 fully answers. */
  grade: 0 | 1 | 2 | 3;
};

export const QUERY = 'vpn troubleshooting';

export const documents: SearchDoc[] = [
  {
    id: 'kb-vpn-client',
    title: 'VPN client fails to connect on Windows 11',
    snippet: 'Step-by-step troubleshooting for the VPN client: certificate errors, reconnection loops, and log collection.',
    source: 'Knowledge base',
    views: 1840,
    daysOld: 210,
    dense: 0.92,
    grade: 3,
  },
  {
    id: 'kb-vpn-drops',
    title: 'VPN connection keeps dropping mid-session',
    snippet: 'Diagnose unstable tunnels, MTU negotiation problems, and idle timeouts on managed devices.',
    source: 'Knowledge base',
    views: 1420,
    daysOld: 480,
    dense: 0.88,
    grade: 3,
  },
  {
    id: 'kb-vpn-error-809',
    title: 'VPN error 809: remote server not responding',
    snippet: 'Newly documented fix for error 809 on hotel and home networks, including firewall exceptions.',
    source: 'Knowledge base',
    views: 5,
    daysOld: 6,
    dense: 0.84,
    grade: 3,
  },
  {
    id: 'kb-vpn-macos',
    title: 'Configure a VPN profile on macOS',
    snippet: 'Create and install a managed VPN profile with certificates and per-app routing.',
    source: 'Knowledge base',
    views: 260,
    daysOld: 30,
    dense: 0.71,
    grade: 2,
  },
  {
    id: 'skills-connectivity',
    title: 'Ask IT: connectivity diagnostics',
    snippet: 'Conversational skill that runs network checks and suggests the next troubleshooting step.',
    source: 'Skills',
    views: 90,
    daysOld: 45,
    dense: 0.66,
    grade: 2,
  },
  {
    id: 'external-windows-vpn',
    title: 'Windows 11 built-in VPN troubleshooting',
    snippet: 'External vendor guidance for native Windows VPN profiles, DNS leaks, and adapter resets.',
    source: 'External',
    views: 0,
    daysOld: 3,
    dense: 0.74,
    grade: 2,
  },
  {
    id: 'incident-vpn-gateway',
    title: 'Outage: VPN gateway degradation',
    snippet: 'Incident record for the regional gateway degradation, with resolution timeline and affected users.',
    source: 'Incidents',
    views: 2100,
    daysOld: 12,
    dense: 0.79,
    grade: 2,
  },
  {
    id: 'catalog-network-access',
    title: 'Request network access',
    snippet: 'Catalog item to request VPN group membership and remote access approval.',
    source: 'Catalog',
    views: 620,
    daysOld: 900,
    dense: 0.52,
    grade: 1,
  },
  {
    id: 'kb-split-tunneling',
    title: 'VPN split tunneling explained',
    snippet: 'Conceptual overview of split tunneling policy and which traffic stays on the local network.',
    source: 'Knowledge base',
    views: 410,
    daysOld: 620,
    dense: 0.63,
    grade: 1,
  },
  {
    id: 'kb-password-reset',
    title: 'Reset your corporate password',
    snippet: 'Self-service password reset steps for employees and contractors.',
    source: 'Knowledge base',
    views: 3200,
    daysOld: 700,
    dense: 0.18,
    grade: 0,
  },
];

export type RankingConfig = {
  /** RRF rank constant; higher values flatten the contribution of top ranks. */
  k: number;
  lexicalWeight: number;
  denseWeight: number;
  /** Strength of the popularity boost. */
  popularityWeight: number;
  /** Cap on the popularity multiplier, so views cannot dominate relevance. */
  maxBoost: number;
  /** Strength of the freshness boost. */
  freshnessWeight: number;
  /** Document age at which the freshness signal halves, in days. */
  halfLifeDays: number;
};

export const defaultConfig: RankingConfig = {
  k: 60,
  lexicalWeight: 1,
  denseWeight: 1,
  popularityWeight: 0.55,
  maxBoost: 0.7,
  freshnessWeight: 0.18,
  halfLifeDays: 120,
};

export const baselineConfig: RankingConfig = {
  k: 60,
  lexicalWeight: 1,
  denseWeight: 1,
  popularityWeight: 0,
  maxBoost: 0,
  freshnessWeight: 0,
  halfLifeDays: 120,
};

export type ScoredDoc = {
  doc: SearchDoc;
  lexical: number;
  lexicalRank: number;
  denseRank: number;
  rrf: number;
  popularity: number;
  freshness: number;
  boost: number;
  score: number;
  rank: number;
  baselineRank: number;
  moved: number;
};

const STOP_WORDS = new Set(['a', 'an', 'the', 'on', 'for', 'and', 'of', 'to', 'in', 'with', 'your', 'it']);

const tokenize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));

/** Lexical overlap with a title bonus, standing in for a BM25-style score. */
export function lexicalScore(doc: SearchDoc, query: string): number {
  const queryTokens = tokenize(query);
  const titleTokens = new Set(tokenize(doc.title));
  const bodyTokens = new Set(tokenize(doc.snippet));
  if (queryTokens.length === 0) return 0;

  const matched = queryTokens.reduce((total, token) => {
    if (titleTokens.has(token)) return total + 1;
    if (bodyTokens.has(token)) return total + 0.45;
    return total;
  }, 0);

  return Math.min(1, matched / queryTokens.length);
}

const rankBy = <T,>(items: T[], score: (item: T) => number) => {
  const sorted = [...items].sort((a, b) => score(b) - score(a));
  return new Map(sorted.map((item, index) => [item, index + 1]));
};

const maxViews = Math.max(...documents.map((doc) => doc.views));

export function scoreDocuments(config: RankingConfig, query: string = QUERY): ScoredDoc[] {
  const lexical = new Map(documents.map((doc) => [doc.id, lexicalScore(doc, query)]));
  const lexicalRanks = rankBy(documents, (doc) => lexical.get(doc.id) ?? 0);
  const denseRanks = rankBy(documents, (doc) => doc.dense);

  const scored = documents.map((doc) => {
    const lexicalRank = lexicalRanks.get(doc) ?? documents.length;
    const denseRank = denseRanks.get(doc) ?? documents.length;
    const rrf =
      config.lexicalWeight / (config.k + lexicalRank) + config.denseWeight / (config.k + denseRank);

    const popularity = Math.min(
      config.maxBoost,
      config.popularityWeight * (Math.log1p(doc.views) / Math.log1p(maxViews)),
    );
    const freshness = config.freshnessWeight * Math.pow(0.5, doc.daysOld / config.halfLifeDays);
    const boost = popularity + freshness;

    return {
      doc,
      lexical: lexical.get(doc.id) ?? 0,
      lexicalRank,
      denseRank,
      rrf,
      popularity,
      freshness,
      boost,
      score: rrf * (1 + boost),
      rank: 0,
      baselineRank: 0,
      moved: 0,
    };
  });

  const baselineOrder = [...scored].sort((a, b) => b.rrf - a.rrf);
  baselineOrder.forEach((item, index) => {
    item.baselineRank = index + 1;
  });

  return [...scored]
    .sort((a, b) => b.score - a.score)
    .map((item, index) => ({ ...item, rank: index + 1, moved: item.baselineRank - (index + 1) }));
}

const MIN_GAIN = 2 ** 2 - 1;

/** NDCG@k with exponential gain over graded relevance labels. */
export function ndcg(scored: ScoredDoc[], k = 5): number {
  const dcg = scored
    .slice(0, k)
    .reduce((total, item, index) => total + (2 ** item.doc.grade - 1) / Math.log2(index + 2), 0);

  const ideal = [...documents]
    .sort((a, b) => b.grade - a.grade)
    .slice(0, k)
    .reduce((total, doc, index) => total + (2 ** doc.grade - 1) / Math.log2(index + 2), 0);

  return ideal === 0 ? 0 : dcg / ideal;
}

/** Graded recall@k: retrieved relevance mass over total available relevance mass. */
export function recall(scored: ScoredDoc[], k = 5): number {
  const retrieved = scored.slice(0, k).reduce((total, item) => total + item.doc.grade, 0);
  const available = documents.reduce((total, doc) => total + doc.grade, 0);
  return available === 0 ? 0 : retrieved / available;
}

export type Evaluation = {
  results: ScoredDoc[];
  baseline: ScoredDoc[];
  tuned: { ndcg5: number; recall5: number };
  base: { ndcg5: number; recall5: number };
};

export function evaluate(config: RankingConfig): Evaluation {
  const results = scoreDocuments(config);
  const baseline = scoreDocuments(baselineConfig);
  return {
    results,
    baseline,
    tuned: { ndcg5: ndcg(results), recall5: recall(results) },
    base: { ndcg5: ndcg(baseline), recall5: recall(baseline) },
  };
}

export const relevantCount = documents.filter((doc) => doc.grade >= 2).length;
export const zeroViewCount = documents.filter((doc) => doc.views === 0).length;
export const minGain = MIN_GAIN;