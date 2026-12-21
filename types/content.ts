export interface InfoSection {
  heading: string
  paragraphs: string[]
  list?: string[]
}

export interface InfoPage {
  slug: string
  title: string
  description: string
  updatedAt: string
  sections: InfoSection[]
}

export interface FaqItem {
  question: string
  answer: string
}

export interface Guide {
  slug: string
  title: string
  excerpt: string
  cover: string
  publishedAt: string
  sections: InfoSection[]
}
