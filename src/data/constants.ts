export const SITE_URL = 'https://www.situationalmutism.com';
export const SITE_NAME = 'Situational Mutism';
export const GA_ID = 'G-XXXXXXXXXX'; // Replace with real GA4 Measurement ID

export type CategoryKey = 'understanding' | 'support' | 'helps';

export interface CategoryConfig {
  class: string;
  label: string;
  title: string;
  id: string;
  layout: 'grid' | 'list';
  heroTitle: string;
  heroSub: string;
}

export const CATEGORIES: Record<CategoryKey, CategoryConfig> = {
  understanding: {
    class: 'cat-understanding',
    label: 'Understanding SM',
    title: 'Understanding SM',
    id: 'section-understanding',
    layout: 'grid',
    heroTitle: 'Understanding Selective Mutism',
    heroSub: 'Evidence-based guidance and strategies for navigating selective mutism, sometimes referred to as situational mutism.',
  },
  support: {
    class: 'cat-support',
    label: 'Getting Support',
    title: 'Getting support',
    id: 'section-support',
    layout: 'list',
    heroTitle: 'Getting Support',
    heroSub: 'Where to find help, how to navigate the system, and what to ask for at school and beyond.',
  },
  helps: {
    class: 'cat-helps',
    label: 'What Helps',
    title: 'What helps',
    id: 'section-helps',
    layout: 'grid',
    heroTitle: 'What Helps',
    heroSub: 'Practical strategies, techniques, and approaches that make a real difference for children with selective mutism.',
  },
};

export const CATEGORIES_ORDER: CategoryKey[] = ['understanding', 'support', 'helps'];
