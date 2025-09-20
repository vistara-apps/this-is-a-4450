// Mock implementation of marketing asset generation
// In production, this would use OpenAI or another LLM API

export const generateMarketingAssets = async (niche, userInputs) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  return {
    landingPage: {
      hero: {
        headline: `Professional ${niche.name} Services in ${userInputs.city}`,
        subheadline: `Reliable, insured, and locally-owned. Get your free quote today and see why we're the top-rated ${niche.name} service in the area.`,
        cta: 'Get Free Quote'
      },
      valueProps: [
        {
          title: 'Licensed & Insured',
          description: 'Fully licensed, bonded, and insured for your peace of mind.'
        },
        {
          title: 'Same-Day Service',
          description: 'Quick response times with flexible scheduling options.'
        },
        {
          title: '100% Satisfaction Guarantee',
          description: 'Not happy? We\'ll make it right or your money back.'
        }
      ],
      socialProof: {
        testimonial: 'Outstanding service! They were professional, thorough, and reasonably priced. I\'ll definitely be using them again.',
        author: 'Sarah M., Local Customer'
      }
    },
    emailSequence: [
      {
        day: 1,
        subject: `Welcome! Your ${niche.name} service guide is here`,
        preview: 'Everything you need to know about our services...',
        body: `Hi there!\n\nThanks for your interest in our ${niche.name} services. I wanted to personally welcome you and share what makes us different.\n\nIn ${userInputs.city}, there are many options, but here's why our customers choose us:\n\n• We're locally owned and operated\n• All our technicians are background-checked\n• We offer a 100% satisfaction guarantee\n\nI've attached our service guide with pricing and scheduling options.\n\nBest regards,\n[Your Name]`
      },
      {
        day: 3,
        subject: 'See what your neighbors are saying about us',
        preview: 'Real reviews from real customers in your area...',
        body: `Hi again!\n\nI thought you'd like to see what your neighbors in ${userInputs.city} are saying about our work.\n\n[Customer testimonials and reviews]\n\nReady to experience the difference for yourself?\n\nBest,\n[Your Name]`
      },
      {
        day: 7,
        subject: 'Special offer: 15% off your first service',
        preview: 'Limited-time discount for new customers...',
        body: `Hi there!\n\nAs a thank you for considering our services, I'd like to offer you 15% off your first ${niche.name} service.\n\nThis offer is valid for the next 7 days and includes:\n• Free consultation\n• Detailed written estimate\n• 15% discount on service\n\nUse code: WELCOME15\n\nBest,\n[Your Name]`
      },
      {
        day: 14,
        subject: 'Quick question about your project',
        preview: 'Do you still need help with your project?',
        body: `Hi!\n\nI wanted to follow up and see if you still need help with your ${niche.name} project.\n\nIf timing isn't right now, no problem! Feel free to reach out whenever you're ready.\n\nIf you have any questions about our services or pricing, just hit reply.\n\nBest,\n[Your Name]`
      },
      {
        day: 30,
        subject: 'Monthly maintenance programs available',
        preview: 'Save money with our recurring service plans...',
        body: `Hi there!\n\nI hope this email finds you well. I wanted to let you know about our monthly maintenance programs.\n\nMany of our customers save 20-30% by signing up for regular service.\n\nWould you like to learn more?\n\nBest,\n[Your Name]`
      }
    ],
    pitchDeck: {
      slides: [
        {
          title: 'Partnership Opportunity',
          content: [
            `Premium ${niche.name} services for your customers`,
            'Fully licensed, insured, and locally owned',
            'Competitive referral commission structure',
            'Professional marketing materials provided'
          ]
        },
        {
          title: 'Market Opportunity',
          content: [
            `Growing demand for ${niche.name} in ${userInputs.city}`,
            'Underserved market with quality gap',
            'Average transaction value: $275',
            'High customer satisfaction and retention rates'
          ]
        },
        {
          title: 'Service Quality',
          content: [
            '100% satisfaction guarantee',
            'Background-checked technicians',
            'Same-day service availability',
            'Full insurance coverage'
          ]
        },
        {
          title: 'Partnership Benefits',
          content: [
            '15% referral commission on all jobs',
            'Monthly performance bonuses available',
            'Co-branded marketing materials',
            'Dedicated partner support line'
          ]
        }
      ]
    },
    leadCapture: {
      leadMagnet: {
        title: `The Complete ${niche.name} Guide for ${userInputs.city} Homeowners`,
        description: 'Everything you need to know about choosing the right service provider, including pricing guides, questions to ask, and red flags to avoid.'
      },
      form: {
        headline: 'Get Your Free Service Guide',
        description: 'Download our comprehensive guide and get exclusive tips from local experts.',
        buttonText: 'Download Free Guide'
      },
      thankYou: {
        headline: 'Thank You! Check Your Email',
        message: 'Your free guide has been sent to your inbox. You\'ll also receive helpful tips and special offers from time to time.'
      }
    }
  };
};