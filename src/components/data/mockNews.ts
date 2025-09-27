import { NewsArticle } from "../types";

export const mockHealthNews: NewsArticle[] = [
  {
    id: "1",
    title:
      "Breakthrough Study Links Mediterranean Diet to Reduced Alzheimer's Risk",
    content:
      "A comprehensive 15-year study involving 12,000 participants has revealed that following a Mediterranean diet rich in olive oil, fish, and vegetables may reduce the risk of developing Alzheimer's disease by up to 40%. Researchers from Harvard Medical School found that participants who closely adhered to the Mediterranean dietary pattern showed significantly better cognitive function and less brain shrinkage on MRI scans. The study, published in the Journal of Neurology, suggests that the anti-inflammatory properties of foods like extra virgin olive oil and omega-3 rich fish play a crucial role in protecting neural pathways. Dr. Sarah Chen, lead researcher, emphasized that the benefits were most pronounced in individuals who maintained the diet consistently over decades rather than short-term adherence.",
    source: "Medical News Today",
    publishedAt: "2024-01-15T08:30:00Z",
    category: "Nutrition",
    imageUrl:
      "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
  },
  {
    id: "2",
    title:
      "Revolutionary Gene Therapy Shows Promise for Type 1 Diabetes Treatment",
    content:
      "Scientists at Stanford University have developed a groundbreaking gene therapy that could potentially cure Type 1 diabetes by reprogramming patients' own cells to produce insulin. The experimental treatment, tested on 25 patients in Phase II clinical trials, showed remarkable results with 80% of participants achieving normal blood sugar levels without insulin injections for over six months. The therapy works by using modified viral vectors to deliver genetic instructions to pancreatic cells, essentially teaching them to become insulin-producing beta cells. While still in early stages, the treatment has shown no significant side effects, and patients report dramatically improved quality of life. The research team plans to begin Phase III trials next year with 500 participants across multiple medical centers.",
    source: "Science Daily",
    publishedAt: "2024-01-14T14:20:00Z",
    category: "Medical Research",
    imageUrl:
      "https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg",
  },
  {
    id: "3",
    title:
      "New Exercise Guidelines Recommend Just 75 Minutes Weekly for Optimal Health",
    content:
      "The World Health Organization has updated its physical activity recommendations, revealing that adults need only 75 minutes of vigorous exercise or 150 minutes of moderate activity per week to achieve significant health benefits. This comprehensive review of over 200 studies involving 2 million participants found that even minimal exercise routines can reduce the risk of cardiovascular disease by 35% and extend life expectancy by up to 4 years. The new guidelines emphasize that any movement is better than none, with benefits beginning at just 15 minutes of daily activity. Particularly encouraging for busy individuals, the research showed that weekend warriors who compressed their weekly exercise into 1-2 sessions achieved nearly identical health outcomes to those who spread activity throughout the week.",
    source: "Health Line",
    publishedAt: "2024-01-13T11:45:00Z",
    category: "Fitness",
    imageUrl:
      "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg",
  },
  {
    id: "4",
    title:
      "Groundbreaking Mental Health App Reduces Anxiety by 60% in Clinical Trial",
    content:
      "A new AI-powered mental health application called MindEase has demonstrated unprecedented effectiveness in treating anxiety disorders, with clinical trials showing a 60% reduction in anxiety symptoms among users. The 12-week study, conducted across 15 universities, involved 3,000 participants with diagnosed anxiety disorders. The app combines cognitive behavioral therapy techniques with personalized meditation programs and real-time mood tracking using machine learning algorithms. Unlike traditional therapy apps, MindEase adapts its interventions based on user behavior patterns and physiological data from wearable devices. Participants reported not only reduced anxiety levels but also improved sleep quality and better stress management skills that persisted even after stopping app usage.",
    source: "Psychology Today",
    publishedAt: "2024-01-12T16:15:00Z",
    category: "Mental Health",
    imageUrl:
      "https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg",
  },
  {
    id: "5",
    title: "Sleep Quality Linked to Immune System Strength in Landmark Study",
    content:
      "Researchers at Johns Hopkins University have uncovered the precise mechanisms by which quality sleep strengthens immune function, potentially revolutionizing our understanding of preventive healthcare. The study, which monitored 5,000 participants for 3 years, found that individuals getting 7-9 hours of quality sleep had 50% fewer infections and recovered 40% faster from illnesses compared to those sleeping less than 6 hours nightly. Advanced brain imaging revealed that during deep sleep, the brain's glymphatic system flushes out toxins while producing crucial immune cells called T-lymphocytes. The research also identified specific sleep stages most critical for immune function, with REM sleep playing a vital role in memory consolidation of immune responses to pathogens.",
    source: "Sleep Medicine Review",
    publishedAt: "2024-01-11T09:30:00Z",
    category: "Sleep Health",
    imageUrl:
      "https://images.pexels.com/photos/935777/pexels-photo-935777.jpeg",
  },
  {
    id: "6",
    title: "Innovative Heart Surgery Technique Reduces Recovery Time by 75%",
    content:
      "Cardiac surgeons at Mayo Clinic have pioneered a minimally invasive heart surgery technique using robotic precision and 3D imaging that dramatically reduces patient recovery time from months to weeks. The procedure, successfully performed on over 500 patients, uses tiny incisions and AI-guided robotic arms to repair heart valves and clear blockages with unprecedented accuracy. Traditional open-heart surgery typically requires 6-8 weeks of recovery, but patients undergoing this new technique are returning to normal activities within 2 weeks. The innovation combines real-time 3D cardiac imaging with haptic feedback technology, allowing surgeons to feel tissue resistance even when operating remotely. Hospital costs have decreased by 40% due to shorter stays, and patient satisfaction scores have reached record highs.",
    source: "Cardiovascular Research",
    publishedAt: "2024-01-10T13:20:00Z",
    category: "Medical Technology",
    imageUrl:
      "https://images.pexels.com/photos/4021779/pexels-photo-4021779.jpeg",
  },
];

export const getArticlesBatch = (
  page: number,
  limit: number = 3
): NewsArticle[] => {
  const startIndex = (page - 1) * limit;
  return mockHealthNews.slice(startIndex, startIndex + limit);
};

export const getTotalPages = (limit: number = 3): number => {
  return Math.ceil(mockHealthNews.length / limit);
};
