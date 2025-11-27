import React from 'react';

export enum ImageSize {
  SIZE_1K = '1K',
  SIZE_2K = '2K',
  SIZE_4K = '4K',
}

export enum AspectRatio {
  SQUARE = '1:1',
  PORTRAIT = '3:4',
  LANDSCAPE = '4:3',
  WIDE = '16:9',
  TALL = '9:16',
}

export type MediaType = 'image' | 'video';

export enum VideoDuration {
  SHORT = '< 30s',
  LONG = '> 30s',
}

export interface NavItem {
  label: string;
  icon: React.ComponentType<any>;
  active?: boolean;
  subItems?: string[];
}

export interface StatMetric {
  label: string;
  value: string;
  change?: string;
  icon: React.ComponentType<any>;
  color: string; // Tailwind class for background
}

export interface FeatureCardData {
  title: string;
  subtitle: string;
  buttonText: string;
  bgGradient: string;
  icon: React.ComponentType<any>;
  onClick?: () => void;
}