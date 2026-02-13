/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


export interface MarketAsset {
  symbol: string;
  name: string;
  apy: number;
  tvl: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface Artist {
  name: string;
  image: string;
  day: string;
  genre: string;
}

export enum Section {
  HERO = 'hero',
  FEATURES = 'features',
  HOW_IT_WORKS = 'how-it-works',
  MARKETS = 'markets',
}