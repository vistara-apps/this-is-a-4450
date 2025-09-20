// Mock implementation of niche analysis
// In production, this would integrate with Google Places API and other data sources

const mockNiches = [
  {
    nicheId: '1',
    name: 'Local home inspection',
    demandScore: 8.2,
    competitionScore: 6.5,
    satisfactionScore: 5.8,
    reachabilityScore: 9.1,
    overallScore: 8.4,
    rationale: 'High demand due to active real estate market, moderate competition with room for differentiation, current providers show low satisfaction scores indicating opportunity for improvement.'
  },
  {
    nicheId: '2',
    name: 'Dog grooming mobile',
    demandScore: 7.8,
    competitionScore: 7.2,
    satisfactionScore: 6.1,
    reachabilityScore: 8.5,
    overallScore: 8.1,
    rationale: 'Growing pet ownership and busy lifestyles drive demand for mobile services. Competition exists but market can support additional quality providers.'
  },
  {
    nicheId: '3',
    name: 'Car detail-luxury',
    demandScore: 7.5,
    competitionScore: 8.9,
    satisfactionScore: 7.2,
    reachabilityScore: 6.8,
    overallScore: 7.9,
    rationale: 'Affluent area with luxury vehicle ownership. High competition but premium pricing potential for exceptional service quality.'
  },
  {
    nicheId: '4',
    name: 'Casa life organization',
    demandScore: 6.9,
    competitionScore: 4.3,
    satisfactionScore: 8.1,
    reachabilityScore: 8.2,
    overallScore: 7.7,
    rationale: 'Emerging niche with low competition. High customer satisfaction among existing providers indicates market viability.'
  },
  {
    nicheId: '5',
    name: 'Pool service/cleaning',
    demandScore: 8.5,
    competitionScore: 7.8,
    satisfactionScore: 5.9,
    reachabilityScore: 7.1,
    overallScore: 7.5,
    rationale: 'Consistent demand in warm climate areas. Competition is present but satisfaction scores suggest room for improvement.'
  },
  {
    nicheId: '6',
    name: 'Personal chef services',
    demandScore: 6.2,
    competitionScore: 3.8,
    satisfactionScore: 8.7,
    reachabilityScore: 6.9,
    overallScore: 7.3,
    rationale: 'Niche market with low competition and high satisfaction. Growing trend among busy professionals and health-conscious consumers.'
  },
  {
    nicheId: '7',
    name: 'Elderly care assistant',
    demandScore: 9.1,
    competitionScore: 6.8,
    satisfactionScore: 6.4,
    reachabilityScore: 5.9,
    overallScore: 7.1,
    rationale: 'Aging population drives high demand. Moderate competition with opportunity for specialized, high-quality services.'
  },
  {
    nicheId: '8',
    name: 'Window cleaning service',
    demandScore: 5.8,
    competitionScore: 8.2,
    satisfactionScore: 6.7,
    reachabilityScore: 8.1,
    overallScore: 6.9,
    rationale: 'Steady demand but high competition. Success requires competitive pricing and reliable service delivery.'
  },
  {
    nicheId: '9',
    name: 'Tutoring/test prep',
    demandScore: 7.2,
    competitionScore: 7.9,
    satisfactionScore: 7.8,
    reachabilityScore: 5.2,
    overallScore: 6.7,
    rationale: 'Consistent demand from education-focused families. High competition requires specialization in specific subjects or test types.'
  },
  {
    nicheId: '10',
    name: 'Lawn care/landscaping',
    demandScore: 8.7,
    competitionScore: 9.2,
    satisfactionScore: 6.3,
    reachabilityScore: 4.8,
    overallScore: 6.5,
    rationale: 'High demand but saturated market with many competitors. Success requires differentiation through specialized services or superior quality.'
  }
];

export const generateNicheScores = async (userInputs) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // In production, this would:
  // 1. Geocode the city using Google Geocoding API
  // 2. Search for businesses using Google Places API
  // 3. Analyze demand (review velocity), competition (density), satisfaction (sentiment)
  // 4. Calculate reachability based on user skills and budget
  // 5. Generate overall opportunity scores
  
  // For now, return mock data sorted by overall score
  return mockNiches
    .sort((a, b) => b.overallScore - a.overallScore)
    .slice(0, 10);
};