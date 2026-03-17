export type IndexItem = {
  name: string;
  value: string;
  change: string;
  negative: boolean;
};
export type IndicesData = Record<string, IndexItem[]>;

export type FavouritesItem = {
  name: string;
  price: string;
  change: string;
  negative: boolean;
  sparkColor: "positive" | "negative" | "neutral";
};

export type DiscoverMarket = {
  name: string;
  emoji: string;
};

export type Watchlist = {
  name: string;
  bg: string;
};

export type MostTraded = {
  name: string;
  change: string;
  negative: boolean;
  emoji: string;
};

export type VolatileItem = {
  name: string;
  price: string;
  change: string;
  sparkColor: "positive" | "negative" | "neutral";
  ticker: string;
  closed?: boolean;
};

export type MoversItem = {
  name: string;
  price: string;
  change: string;
  sparkColor: "positive" | "negative" | "neutral";
  emoji: string;
  closed?: boolean;
};
export type MoversData = Record<string, MoversItem[]>;

export type NewsItem = {
  title: string;
  time: string;
  breaking?: boolean;
};
