
// Added React import to fix the missing namespace error for React.ReactNode
import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceScope {
  id: string;
  title: string;
  description: string;
  items: string[];
  icon: React.ReactNode;
}

export interface TimelineStep {
  week: string;
  task: string;
  details: string;
}

export interface PricingItem {
  name: string;
  amount: number;
  description: string;
}
