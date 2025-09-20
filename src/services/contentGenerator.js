// Mock implementation of SEO content generation
// In production, this would use OpenAI or another LLM API

export const generateSEOContent = async (niche, userInputs) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  const articles = [
    {
      title: `Complete Guide to ${niche.name} in ${userInputs.city}: Everything You Need to Know`,
      metaDescription: `Comprehensive guide to ${niche.name} services in ${userInputs.city}. Learn about costs, what to expect, and how to choose the right provider.`,
      wordCount: 2500,
      difficulty: 'Easy',
      timeToWrite: '4-5 hours',
      keywords: [`${niche.name} ${userInputs.city}`, `best ${niche.name}`, `${niche.name} cost`, `${niche.name} near me`],
      outline: [
        {
          heading: `What is ${niche.name}?`,
          description: 'Basic definition and overview of the service'
        },
        {
          heading: `Why ${userInputs.city} Residents Need ${niche.name}`,
          description: 'Local-specific benefits and considerations'
        },
        {
          heading: 'How to Choose the Right Provider',
          description: 'Key factors to consider when selecting a service'
        },
        {
          heading: 'Pricing Guide and What to Expect',
          description: 'Local pricing ranges and service breakdown'
        }
      ],
      preview: `When it comes to ${niche.name} in ${userInputs.city}, homeowners have more options than ever before. However, choosing the right service provider can make the difference between a great experience and a costly mistake...`
    },
    {
      title: `${niche.name} Cost in ${userInputs.city}: 2024 Pricing Guide`,
      metaDescription: `Learn about ${niche.name} pricing in ${userInputs.city}. Get accurate cost estimates and money-saving tips from local experts.`,
      wordCount: 1800,
      difficulty: 'Easy',
      timeToWrite: '3-4 hours',
      keywords: [`${niche.name} cost ${userInputs.city}`, `${niche.name} prices`, `how much does ${niche.name} cost`],
      outline: [
        {
          heading: `Average ${niche.name} Costs in ${userInputs.city}`,
          description: 'Local pricing ranges and factors that affect cost'
        },
        {
          heading: 'Factors That Affect Pricing',
          description: 'What makes prices go up or down'
        },
        {
          heading: 'How to Save Money',
          description: 'Tips for getting the best value'
        }
      ],
      preview: `Understanding the true cost of ${niche.name} in ${userInputs.city} can help you budget properly and avoid overpaying. In this comprehensive guide, we'll break down all the factors that influence pricing...`
    },
    {
      title: `Top 10 Questions to Ask Before Hiring ${niche.name} in ${userInputs.city}`,
      metaDescription: `Essential questions to ask ${niche.name} providers in ${userInputs.city}. Avoid costly mistakes with this expert checklist.`,
      wordCount: 1500,
      difficulty: 'Medium',
      timeToWrite: '2-3 hours',
      keywords: [`hiring ${niche.name}`, `${niche.name} questions`, `${niche.name} checklist`],
      outline: [
        {
          heading: 'License and Insurance Questions',
          description: 'Ensuring your provider is properly credentialed'
        },
        {
          heading: 'Experience and References',
          description: 'Verifying expertise and track record'
        },
        {
          heading: 'Pricing and Payment Terms',
          description: 'Understanding costs and payment expectations'
        }
      ],
      preview: `Hiring the wrong ${niche.name} provider can lead to poor results, unexpected costs, and major headaches. These 10 essential questions will help you identify the best professionals in ${userInputs.city}...`
    },
    {
      title: `${niche.name} Mistakes to Avoid in ${userInputs.city}`,
      metaDescription: `Common ${niche.name} mistakes that ${userInputs.city} homeowners make and how to avoid them. Expert tips for better results.`,
      wordCount: 1200,
      difficulty: 'Medium',
      timeToWrite: '2-3 hours',
      keywords: [`${niche.name} mistakes`, `${niche.name} problems`, `avoid ${niche.name} issues`],
      outline: [
        {
          heading: 'Choosing Based on Price Alone',
          description: 'Why cheapest isn\'t always best'
        },
        {
          heading: 'Not Checking References',
          description: 'The importance of due diligence'
        },
        {
          heading: 'Unclear Communication',
          description: 'Setting proper expectations'
        }
      ],
      preview: `Many ${userInputs.city} homeowners make costly mistakes when seeking ${niche.name} services. Learn from others' experiences and avoid these common pitfalls...`
    },
    {
      title: `When to Schedule ${niche.name} in ${userInputs.city}: Seasonal Guide`,
      metaDescription: `Best times for ${niche.name} in ${userInputs.city}. Seasonal considerations, booking tips, and how to save money with optimal timing.`,
      wordCount: 1000,
      difficulty: 'Easy',
      timeToWrite: '2 hours',
      keywords: [`${niche.name} scheduling`, `best time for ${niche.name}`, `${niche.name} seasons`],
      outline: [
        {
          heading: 'Seasonal Considerations',
          description: 'How weather and seasons affect service'
        },
        {
          heading: 'Peak vs Off-Peak Pricing',
          description: 'When to book for best rates'
        },
        {
          heading: 'Advance Booking Benefits',
          description: 'Why planning ahead pays off'
        }
      ],
      preview: `Timing can significantly impact both the quality and cost of ${niche.name} in ${userInputs.city}. This seasonal guide will help you choose the optimal time for service...`
    }
  ];

  return {
    articles: articles.slice(0, 10) // Return first 10 articles
  };
};