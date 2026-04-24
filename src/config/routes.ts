export const ROUTES = {
  HOME: '/',
  TOPIC: '/topic/:categorySlug/:topicSlug',
  PROBLEMS: '/problems',
  PROBLEM: '/problems/:problemId',
  topicPath: (category: string, slug: string) => `/topic/${category}/${slug}`,
  problemPath: (id: string) => `/problems/${id}`,
} as const;
