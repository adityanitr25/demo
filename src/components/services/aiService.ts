import { NewsArticle, ArticleSummary } from "../types";

// Mock AI service - in a real app, this would call actual AI APIs
class AIService {
  private delay = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  async summarizeArticle(article: NewsArticle): Promise<ArticleSummary> {
    // Simulate API call delay
    await this.delay(1500 + Math.random() * 1000);

    // Mock AI-generated summaries based on article content
    const summaries: Record<string, Partial<ArticleSummary>> = {
      "1": {
        tldr: [
          "Mediterranean diet may reduce Alzheimer's risk by up to 40% according to 15-year Harvard study.",
          "Anti-inflammatory foods like olive oil and fish protect brain function and reduce shrinkage.",
        ],
        keyTakeaways: [
          "Study tracked 12,000 participants over 15 years with remarkable consistency",
          "Benefits most pronounced with long-term adherence rather than short-term dieting",
          "MRI scans showed actual brain protection and better cognitive function",
        ],
      },
      "2": {
        tldr: [
          "Stanford gene therapy helps Type 1 diabetes patients produce their own insulin naturally.",
          "80% of trial participants achieved normal blood sugar without insulin injections for 6+ months.",
        ],
        keyTakeaways: [
          "Treatment reprograms pancreatic cells to become insulin-producing beta cells",
          "No significant side effects observed in 25-patient Phase II trial",
          "Phase III trials with 500 participants planned for next year",
        ],
      },
      "3": {
        tldr: [
          "WHO updates guidelines: just 75 minutes of vigorous exercise weekly provides major health benefits.",
          "Even 15 minutes daily activity can reduce heart disease risk by 35% and extend life by 4 years.",
        ],
        keyTakeaways: [
          "Weekend warriors achieve similar benefits to daily exercisers",
          "Any movement is better than none - benefits start immediately",
          "Study reviewed over 200 research papers involving 2 million participants",
        ],
      },
      "4": {
        tldr: [
          "AI-powered MindEase app reduced anxiety symptoms by 60% in clinical trials.",
          "App combines CBT therapy with personalized meditation and real-time mood tracking.",
        ],
        keyTakeaways: [
          "12-week study involved 3,000 participants across 15 universities",
          "Machine learning adapts interventions based on user behavior patterns",
          "Benefits persisted even after participants stopped using the app",
        ],
      },
      "5": {
        tldr: [
          "Johns Hopkins study reveals how quality sleep (7-9 hours) strengthens immune system function.",
          "Good sleepers had 50% fewer infections and recovered 40% faster from illnesses.",
        ],
        keyTakeaways: [
          "Brain's glymphatic system flushes toxins while producing immune cells during sleep",
          "REM sleep plays crucial role in immune system memory consolidation",
          "3-year study monitored 5,000 participants with advanced brain imaging",
        ],
      },
      "6": {
        tldr: [
          "Mayo Clinic's robotic heart surgery technique reduces recovery time from months to just 2 weeks.",
          "AI-guided precision surgery completed successfully on over 500 patients with high satisfaction.",
        ],
        keyTakeaways: [
          "Combines 3D imaging with haptic feedback for unprecedented surgical precision",
          "Hospital costs decreased by 40% due to shorter patient stays",
          "Tiny incisions and remote operation eliminate need for open-heart procedures",
        ],
      },
    };

    const summary = summaries[article.id] || {
      tldr: [
        "This health article discusses important medical developments and research findings.",
        "The study provides valuable insights for improving health outcomes and treatments.",
      ],
      keyTakeaways: [
        "Research conducted by leading medical institutions",
        "Significant improvements observed in patient outcomes",
        "Promising implications for future healthcare developments",
      ],
    };

    return {
      id: article.id,
      tldr: summary.tldr!,
      keyTakeaways: summary.keyTakeaways!,
    };
  }

  async simplifyArticle(article: NewsArticle): Promise<string> {
    // Simulate API call delay
    await this.delay(2000 + Math.random() * 1500);

    // Mock simplified, friendly rewrites
    const simplifications: Record<string, string> = {
      "1": `Hey there! 🥗 Here's some fantastic news about brain health that'll make you want to cook Mediterranean tonight!\n\nScientists followed 12,000 people for 15 whole years (that's dedication!) and discovered something amazing: eating like they do in the Mediterranean could cut your Alzheimer's risk by almost half! We're talking about delicious foods like olive oil, fish, and fresh vegetables.\n\nHere's what's so cool about it: when researchers looked at brain scans, people eating this way had healthier, bigger brains and sharper thinking. The secret? Those anti-inflammatory superfoods are like bodyguards for your brain cells.\n\nThe best part? You don't need to be perfect - just consistently choosing healthier Mediterranean-style meals over time makes a real difference. Think of it as a delicious investment in your future self! 🧠✨`,

      "2": `This is incredible news for anyone affected by Type 1 diabetes! 🎉\n\nResearchers at Stanford basically figured out how to teach your body to make its own insulin again. They take some of your cells and give them new "instructions" (using safe, modified viruses as messengers) to become insulin factories.\n\nIn their trial with 25 brave volunteers, 8 out of 10 people didn't need insulin shots for over 6 months! Their blood sugar stayed normal all on its own. Imagine not having to worry about injections or constant monitoring.\n\nThe really exciting part? No nasty side effects, and people say their quality of life improved dramatically. They're planning much bigger trials next year with 500 participants. While it's still early days, this could be the game-changer families have been waiting for! 💙`,

      "3": `Great news for busy people everywhere! 🏃‍♀️ The World Health Organization just made exercise way less intimidating.\n\nTurns out you only need about 75 minutes of good, heart-pumping exercise per week (or 150 minutes of moderate stuff like brisk walking) to get huge health benefits. That's barely 11 minutes a day!\n\nEven better: if you're a "weekend warrior" who crams all their exercise into Saturday and Sunday, you'll still get nearly the same awesome benefits as people who work out every single day. Talk about flexible!\n\nHere's the kicker - even just 15 minutes of movement daily can cut your heart disease risk by over a third and potentially add 4 years to your life. The researchers looked at data from 2 million people, so this isn't just wishful thinking. Every little bit truly counts! 💪`,

      "4": `Mental health just got a major tech upgrade! 📱✨\n\nA new app called MindEase is helping people feel significantly less anxious - we're talking about a 60% improvement! That's huge in the anxiety world.\n\nWhat makes this app special? It's like having a smart therapist in your pocket that learns about YOU. It combines proven therapy techniques with personalized meditation and tracks how you're feeling in real-time. The AI actually adapts to your unique patterns and suggests exactly what might help you in that moment.\n\nThey tested it with 3,000 people across 15 universities for 12 weeks, and the results were amazing. People didn't just feel less anxious - they slept better and learned lasting stress management skills. The best part? These improvements stuck around even after people stopped using the app!\n\nIt's like teaching your brain new, healthier habits that become second nature. 🧠💚`,

      "5": `Your grandma was right - sleep really IS medicine! 😴✨\n\nJohns Hopkins researchers spent 3 years studying 5,000 people and discovered exactly why good sleep is like a superpower for your immune system.\n\nPeople getting that sweet spot of 7-9 hours of quality sleep had HALF as many infections as poor sleepers, and when they did get sick, they bounced back 40% faster. That's like having a built-in health shield!\n\nHere's the cool science: while you're dreaming, your brain has a special cleaning system (called the glymphatic system - fancy, right?) that washes out toxins and produces important immune cells. It's like your brain runs a car wash and immune cell factory overnight!\n\nREM sleep is especially crucial - that's when your brain creates "memory files" of how to fight off germs you've encountered. Think of sleep as your body's daily maintenance and upgrade session! 🌙💤`,

      "6": `Heart surgery just got a sci-fi makeover! 🤖❤️\n\nDoctors at Mayo Clinic are now performing heart surgery using tiny robots and 3D imaging - and patients are going home in days instead of months!\n\nInstead of cracking open your chest (ouch!), surgeons make tiny keyhole incisions and use super-precise robotic arms guided by AI. They can even "feel" your heart tissue through haptic feedback technology, like advanced video game controllers but for surgery!\n\nThe results are mind-blowing: what used to take 6-8 weeks of recovery now takes about 2 weeks. They've done this successfully on over 500 patients, and everyone's raving about how much better they feel.\n\nHospital stays are shorter (40% cheaper!), there's less pain, tiny scars, and people get back to their normal lives super quickly. It's like science fiction became beautiful reality! The future of medicine is looking pretty amazing. ✨🔬`,
    };

    return (
      simplifications[article.id] ||
      `This health article shares some really interesting findings that could help improve your wellbeing! The researchers put a lot of effort into studying this topic and found some promising results. While the science might sound complex, the main takeaway is that there are always new developments happening in healthcare that might benefit you and your loved ones. It's exciting to see how medical knowledge keeps growing and finding better ways to help people live healthier, happier lives! 😊💙`
    );
  }
}

export const aiService = new AIService();
