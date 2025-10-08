import { Strand, Question, GlossaryTerm } from './types';

export const CURRICULUM_FULL_TEXT = `
STRAND 1: Sports & Recreation Events
Students will explore the varied world of recreation and sports events.
Standard 1: Explore recreation and sports opportunities available in your area. Define recreation: an activity done for enjoyment. Define sports: activity involving physical exertion and skill in which an individual or team competes against another or others for entertainment.
Standard 2: Identify programs (both individual and team) for youth, adults, and seniors in your school, city, and state. e.g., Seasonal recreational programs, City sports leagues, Club sports teams, Youth, adult, and seniors fitness programs, UHSAA sanctioned events.

STRAND 2: Campaign Objectives
Students will be able to write SMART campaign goals that meet the organization or entity's vision for the event.
Standard 1: Distinguish between commonly used campaign goals and determine appropriate goals for your marketing campaign. Specific: Pinpoint problems and opportunities, Identifies a timeline, Describes target market, Determines metrics. Relevant: Determine campaign theme, Brand Awareness, Consider economic conditions.
Standard 2: Demonstrate evidence of marketing knowledge by describing goals that will challenge the student's abilities and are still attainable. Attainable: Compare competitive events, Set integrated marketing goals (traditional and digital).
Standard 3: Research-based goals. Demonstrate a variety of key metrics both digital and traditional. Measurable: Base goals on research, Sales goal based on past data, Track and report progress, Identify quantitative and qualitative indicators.

STRAND 3: Campaign Target Market
Students will be able to identify and utilize relevant primary and secondary markets.
Standard 1: Marketing Segmentation. Describe how marketing segmentation can be used to think through primary and secondary markets. Review marketing segmentation: Demographics, Geographics/Location, Psychographics/Interests, Behavioral.
Standard 2: Campaign Reach. Targeting your marketing efforts to attract participants, fans, and community. Use specific keywords, Determine a unifying theme or central message, Brand your campaign with a common look and feel.
Standard 3: Campaign Season. Identify the seasonality of the event. Define Seasons: based on time of year and holidays. Discuss recreation and sports examples of seasons. Identify a promotional campaign that fits the season. Purpose is to create brand/event awareness and build anticipation.

STRAND 4: Sponsors or Corporate Partnerships
Students will understand the relationship between sponsors and the recreation and sports events.
Standard 1: Describe the concept of sponsorship and its importance. Define, understand, and identify sponsorship and sponsorship levels, including benefits and challenges. Determine levels of sponsorship, match promotional opportunity to level, include theme in level, distinct benefits per level.
Standard 2: Sponsorship Strategy. Describe the process of finding and building relationships with sponsors that share the same values and target market. Identifying potential sponsors, Sponsorship goals, Understand borrowed equity, Creating a sponsorship proposal.
Standard 3: Sponsorship Evaluation. Evaluate the sponsor's effectiveness. Assessing return on investment (ROI), Measuring brand awareness of a sponsor, Obtaining and analyzing customer feedback.

STRAND 5: Marketing Campaign Activities and Schedule
Students will explore and determine the marketing campaign activities and promotions.
Standard 1: Explore the brainstorming process of creating a campaign theme. Branding your campaign (brand awareness, consistency). Brainstorm a theme (slogans, taglines). Deciding on the visualization of the campaign (filters, color palette, signage).
Standard 2: Campaign Activities. Describe possible choices for effective campaign activities. Consider target audience (participants and viewers). Select and develop activities to promote the event (registration sign-up, audience attendance). Unifying theme throughout all activities. Promote activities and event (social media, broadcasting, traditional media).
Standard 3: Campaign Schedule and Calendars. An overview of the campaign. Campaign Calendar: 45-day schedule of promotions. Campaign Schedule: breakdown of specific dates and times, who is responsible, what is the form of promotion, where is the distribution.

STRAND 6: Event Budget
Students will be able to create a detailed projection of the actual cost for marketing and promotions.
Standard 1: Research Projected Cost. Research the campaign event type and identify applicable costs. Venue costs, Staffing costs (janitorial, security, officials, tech, etc.). Look for primary and secondary research on vendors. Include "In-Kind" donations.
Standard 2: Marketing Budget Categories. Identify commonly used categories when budgeting. Media Production, Web Designer, Graphic Designer, Copy Writer, Print Promotion, Influencer/SM Content Creator, Public Relations, Merchandise, Giveaways.

STRAND 7: Key Metrics
Students will understand various key metrics to determine the success of a campaign.
Standard 1: Discuss qualitative metrics. Qualitative Metric: metrics that look at perceived value. Customer satisfaction, Reviews and comments, Feedback surveys.
Standard 2: Discuss quantitative metrics. Quantitative Metric: a set of measurements that objectively evaluate performance. Attendance rates, Tickets sales, Repeat purchases, Total revenue, Increase in sales/participation, Merchandise and concession sales.

STRAND 8: Pathways, Post Secondary, and Careers
Students will understand opportunities to graduate as a pathway completer, post-secondary programs and Career opportunities in Marketing.
Standard 1: Highlight the courses offered at your school in the marketing pathway. Explorer, Concentrator, and Completer Courses.
Standard 2: Explore post-secondary school programs in the region. Tech colleges & certifications, Associate degree programs, 4-year Bachelor's degrees.
Standard 3: Explore potential careers in sport and recreation marketing. e.g., Athletic Director, Program Directors, Sports Event Planner, Sales Manager, etc.
`;

export const CURRICULUM_DATA: Strand[] = [
  {
    id: "strand-1",
    title: "STRAND 1: Sports & Recreation Events",
    description: "Students will explore the varied world of recreation and sports events.",
    standards: [
      { id: "s1-1", title: "Standard 1", description: "Explore recreation and sports opportunities available in your area. Define recreation: an activity done for enjoyment. Define sports: activity involving physical exertion and skill in which an individual or team competes against another or others for entertainment." },
      { id: "s1-2", title: "Standard 2", description: "Identify programs (both individual and team) for youth, adults, and seniors in your school, city, and state, such as seasonal recreational programs, city sports leagues, and club sports teams." }
    ]
  },
  {
    id: "strand-2",
    title: "STRAND 2: Campaign Objectives",
    description: "Students will be able to write SMART campaign goals that meet the organization or entity's vision for the event.",
    standards: [
      { id: "s2-1", title: "Standard 1", description: "Distinguish between commonly used campaign goals and determine appropriate goals for your marketing campaign, focusing on Specific and Relevant aspects of SMART goals." },
      { id: "s2-2", title: "Standard 2", description: "Demonstrate evidence of marketing knowledge by describing goals that are challenging yet attainable, considering competitive events and integrated marketing strategies." },
      { id: "s2-3", title: "Standard 3", description: "Demonstrate a variety of key metrics, both digital and traditional, that can be used in the goal-setting process. This includes basing goals on research and tracking progress with quantitative and qualitative indicators." }
    ]
  },
  {
    id: "strand-3",
    title: "STRAND 3: Campaign Target Market",
    description: "Students will be able to identify and utilize relevant primary and secondary markets.",
    standards: [
        { id: "s3-1", title: "Standard 1", description: "Marketing Segmentation. Describe how marketing segmentation (Demographics, Geographics, Psychographics, Behavioral) can be used to identify primary and secondary markets." },
        { id: "s3-2", title: "Standard 2", description: "Campaign Reach. Targeting marketing efforts to attract participants, fans, and community engagement through keywords, a unifying theme, and consistent branding." },
        { id: "s3-3", title: "Standard 3", description: "Campaign Season. Identify the seasonality of an event, providing examples of promotional campaigns that fit the appropriate season to build awareness and anticipation." }
    ]
  },
  {
    id: "strand-4",
    title: "STRAND 4: Sponsors or Corporate Partnerships",
    description: "Students will understand the relationship between sponsors and the recreation and sports events.",
    standards: [
        { id: "s4-1", title: "Standard 1", description: "Describe the concept of sponsorship, including sponsorship levels, benefits, and challenges of sponsoring an event." },
        { id: "s4-2", title: "Standard 2", description: "Sponsorship Strategy. Describe finding and building relationships with sponsors, understanding borrowed equity, and creating a sponsorship proposal." },
        { id: "s4-3", title: "Standard 3", description: "Sponsorship Evaluation. Evaluate sponsor effectiveness by assessing return on investment (ROI), measuring brand awareness, and analyzing customer feedback." }
    ]
  },
   {
    id: "strand-5",
    title: "STRAND 5: Marketing Campaign Activities and Schedule",
    description: "Students will explore and determine the marketing campaign activities and promotions that will be used for the event.",
    standards: [
        { id: "s5-1", title: "Standard 1", description: "Explore the brainstorming process for creating a campaign theme, including branding, slogans, and the visualization of the campaign." },
        { id: "s5-2", title: "Standard 2", description: "Describe possible choices for effective campaign activities, considering the target audience, and promotional media types like social, broadcasting, and traditional media." },
        { id: "s5-3", title: "Standard 3", description: "Understand Campaign Schedules and Calendars, including creating a 45-day plan and detailing the who, what, when, and where of each promotion." }
    ]
  },
  {
    id: "strand-6",
    title: "STRAND 6: Event Budget",
    description: "Students will be able to create a detailed projection of the actual cost for the marketing of the event and all promotional activities and materials.",
    standards: [
        { id: "s6-1", title: "Standard 1", description: "Research Projected Cost. Identify applicable costs for a campaign event, including venue, staffing, and vendors. Understand the role of 'In-Kind' donations." },
        { id: "s6-2", title: "Standard 2", description: "Marketing Budget Categories. Identify common categories for a marketing budget, such as media production, designers, print promotion, influencers, and merchandise." }
    ]
  },
  {
    id: "strand-7",
    title: "STRAND 7: Key Metrics",
    description: "Students will understand various key metrics to determine the success of a recreation or sports campaign.",
    standards: [
        { id: "s7-1", title: "Standard 1", description: "Discuss qualitative metrics used to measure campaign success, focusing on perceived value through customer satisfaction, reviews, and feedback surveys." },
        { id: "s7-2", title: "Standard 2", description: "Discuss quantitative metrics used to measure campaign success, focusing on objective evaluations like attendance rates, ticket sales, total revenue, and merchandise sales." }
    ]
  },
  {
    id: "strand-8",
    title: "STRAND 8: Pathways, Post Secondary, and Careers",
    description: "Students will understand the opportunities to graduate as a pathway completer, the post-secondary programs and Career opportunities in Marketing.",
    standards: [
        { id: "s8-1", title: "Standard 1", description: "Highlight the courses offered at a school in the marketing pathway, such as Explorer, Concentrator, and Completer courses." },
        { id: "s8-2", title: "Standard 2", description: "Explore post-secondary school programs in the region, including tech colleges, certifications, associate degrees, and bachelor's degrees." },
        { id: "s8-3", title: "Standard 3", description: "Explore potential careers in sport and recreation marketing, including roles like Athletic Director, Sports Event Planner, and Sales Manager, considering salary and work/life balance." }
    ]
  }
];

export const STATIC_QUESTIONS: Question[] = [
  // Strand 1
  { id: 's1-1-q1', strandId: 'strand-1', standardId: 's1-1', questionText: 'Which of the following best defines recreation?', options: [{ id: 'A', text: 'A job you do for money' },{ id: 'B', text: 'An activity done for enjoyment during free time' },{ id: 'C', text: 'A competition between two teams' },{ id: 'D', text: 'A required school program' }], correctOptionId: 'B', explanation: 'Recreation is an activity done for enjoyment when one is not working.' },
  { id: 's1-1-q2', strandId: 'strand-1', standardId: 's1-1', questionText: 'What makes an activity a sport?', options: [{ id: 'A', text: 'It requires skill and physical effort in competition' },{ id: 'B', text: 'It must happen outdoors' },{ id: 'C', text: 'It does not involve rules' },{ id: 'D', text: 'It must include a referee' }], correctOptionId: 'A', explanation: 'A sport is an activity involving physical exertion and skill in which an individual or team competes against another.' },
  { id: 's1-1-q3', strandId: 'strand-1', standardId: 's1-1', questionText: 'Which example best fits a seasonal recreation program?', options: [{ id: 'A', text: 'Year-round basketball practice' },{ id: 'B', text: 'Summer hiking and camping trips' },{ id: 'C', text: 'Online chess tournaments' },{ id: 'D', text: 'After-school tutoring' }], correctOptionId: 'B', explanation: 'Seasonal programs, like summer hiking, are offered only during specific times of the year.' },
  { id: 's1-1-q4', strandId: 'strand-1', standardId: 's1-1', questionText: 'Which event would most likely need community sponsors?', options: [{ id: 'A', text: 'Neighborhood cookout' },{ id: 'B', text: 'Local 5K charity run' },{ id: 'C', text: 'Small group study session' },{ id: 'D', text: 'Family dinner night' }], correctOptionId: 'B', explanation: 'Large community events like a charity run often rely on sponsors for funding and resources.' },
  { id: 's1-1-q5', strandId: 'strand-1', standardId: 's1-1', questionText: 'What is the main goal of a sports marketing campaign?', options: [{ id: 'A', text: 'Increase participation and attendance' },{ id: 'B', text: 'Reduce competition' },{ id: 'C', text: 'Create new sports rules' },{ id: 'D', text: 'Limit publicity' }], correctOptionId: 'A', explanation: 'Sports marketing aims to attract more participants and spectators to an event.' },
  { id: 's1-2-q1', strandId: 'strand-1', standardId: 's1-2', questionText: 'City youth leagues, such as soccer or basketball, are examples of:', options: [{ id: 'A', text: 'National sports programs' },{ id: 'B', text: 'Club sports teams' },{ id: 'C', text: 'Recreational programs' },{ id: 'D', text: 'School-only programs' }], correctOptionId: 'C', explanation: 'City leagues are a common form of organized recreational programs for the community.' },
  { id: 's1-2-q2', strandId: 'strand-1', standardId: 's1-2', questionText: 'What does UHSAA-sanctioned event mean?', options: [{ id: 'A', text: 'A state-approved school athletic event' },{ id: 'B', text: 'An unsupervised recreational outing' },{ id: 'C', text: 'A corporate fitness challenge' },{ id: 'D', text: 'A community concert' }], correctOptionId: 'A', explanation: 'UHSAA (Utah High School Activities Association) sanctions official high school sports events in Utah.' },
  { id: 's1-2-q3', strandId: 'strand-1', standardId: 's1-2', questionText: 'Before creating a campaign, what should you do first?', options: [{ id: 'A', text: 'Choose a mascot' },{ id: 'B', text: 'Evaluate the existing event’s audience and goals' },{ id: 'C', text: 'Print flyers immediately' },{ id: 'D', text: 'Hire a celebrity' }], correctOptionId: 'B', explanation: 'Evaluation is a critical first step to understand the event and set clear objectives for the campaign.' },
  { id: 's1-2-q4', strandId: 'strand-1', standardId: 's1-2', questionText: 'Which age group benefits most from senior fitness programs?', options: [{ id: 'A', text: 'Children under 12' },{ id: 'B', text: 'Teens' },{ id: 'C', text: 'Adults 60 and older' },{ id: 'D', text: 'College students' }], correctOptionId: 'C', explanation: 'Senior fitness programs are specifically designed for the health and wellness of older adults.' },
  { id: 's1-2-q5', strandId: 'strand-1', standardId: 's1-2', questionText: 'Why is it important to explore local recreation and sports opportunities?', options: [{ id: 'A', text: 'To identify possible events to promote or improve' },{ id: 'B', text: 'To compete with other schools' },{ id: 'C', text: 'To avoid outdoor activities' },{ id: 'D', text: 'To increase school homework time' }], correctOptionId: 'A', explanation: 'Understanding the local landscape helps marketers find opportunities to create successful events.' },
  
  // Strand 2
  { id: 's2-1-q1', strandId: 'strand-2', standardId: 's2-1', questionText: 'What does the “S” in SMART goals stand for?', options: [{ id: 'A', text: 'Simple' },{ id: 'B', text: 'Strong' },{ id: 'C', text: 'Specific' },{ id: 'D', text: 'Strategic' }], correctOptionId: 'C', explanation: 'The "S" in the SMART acronym stands for Specific, meaning the goal is clear and well-defined.' },
  { id: 's2-1-q2', strandId: 'strand-2', standardId: 's2-1', questionText: 'A specific campaign goal should:', options: [{ id: 'A', text: 'Be vague to allow flexibility' },{ id: 'B', text: 'Identify the exact goal and audience' },{ id: 'C', text: 'Avoid numbers' },{ id: 'D', text: 'Depend on luck' }], correctOptionId: 'B', explanation: 'A specific goal clearly defines what you want to accomplish and who is involved.' },
  { id: 's2-1-q3', strandId: 'strand-2', standardId: 's2-1', questionText: 'The “M” in SMART goals means:', options: [{ id: 'A', text: 'Motivating' },{ id: 'B', text: 'Marketable' },{ id: 'C', text: 'Measurable' },{ id: 'D', text: 'Manageable' }], correctOptionId: 'C', explanation: 'The "M" stands for Measurable, so you can track your progress and know when the goal is met.' },
  { id: 's2-2-q1', strandId: 'strand-2', standardId: 's2-2', questionText: 'What does “A” in SMART stand for?', options: [{ id: 'A', text: 'Aggressive' },{ id: 'B', text: 'Attainable' },{ id: 'C', text: 'Accurate' },{ id: 'D', text: 'Attractive' }], correctOptionId: 'B', explanation: 'The "A" stands for Attainable, meaning the goal is realistic and achievable.' },
  { id: 's2-2-q2', strandId: 'strand-2', standardId: 's2-2', questionText: 'A relevant goal should:', options: [{ id: 'A', text: 'Match your organization’s vision and current needs' },{ id: 'B', text: 'Be unrelated to the campaign purpose' },{ id: 'C', text: 'Focus only on personal interests' },{ id: 'D', text: 'Ignore the budget' }], correctOptionId: 'A', explanation: 'A relevant goal aligns with the overall objectives of the organization or campaign.' },
  { id: 's2-2-q3', strandId: 'strand-2', standardId: 's2-2', questionText: '“Time-based” goals include what feature?', options: [{ id: 'A', text: 'A set deadline or schedule' },{ id: 'B', text: 'Unlimited time' },{ id: 'C', text: 'No timeline' },{ id: 'D', text: 'Year-round activity only' }], correctOptionId: 'A', explanation: 'A time-based goal has a target date or deadline to create urgency and focus.' },
  { id: 's2-3-q1', strandId: 'strand-2', standardId: 's2-3', questionText: 'Which of the following is a measurable goal?', options: [{ id: 'A', text: '“We want more people to attend someday.”' },{ id: 'B', text: '“Increase attendance by 15% in six weeks.”' },{ id: 'C', text: '“Make it the best event ever.”' },{ id: 'D', text: '“Post more on social media.”' }], correctOptionId: 'B', explanation: 'This goal is measurable because it includes a specific number (15%) to track.' },
  { id: 's2-3-q2', strandId: 'strand-2', standardId: 's2-3', questionText: 'Why is research important in setting campaign goals?', options: [{ id: 'A', text: 'It helps make realistic, data-based targets' },{ id: 'B', text: 'It wastes time' },{ id: 'C', text: 'It’s optional' },{ id: 'D', text: 'It’s only used for college projects' }], correctOptionId: 'A', explanation: 'Research provides data that helps in setting goals that are both challenging and achievable.' },
  { id: 's2-3-q3', strandId: 'strand-2', standardId: 's2-3', questionText: 'Which statement best describes attainable?', options: [{ id: 'A', text: 'Impossible goals inspire people' },{ id: 'B', text: 'Goals should be challenging but realistic' },{ id: 'C', text: 'Goals must be easy' },{ id: 'D', text: 'Attainable means short-term only' }], correctOptionId: 'B', explanation: 'An attainable goal is one that you can realistically achieve with your available resources.' },
  { id: 's2-3-q4', strandId: 'strand-2', standardId: 's2-3', questionText: 'What is the purpose of checkpoints during a campaign?', options: [{ id: 'A', text: 'To see if strategies are working and adjust if needed' },{ id: 'B', text: 'To make events longer' },{ id: 'C', text: 'To replace your goals' },{ id: 'D', text: 'To hire more people' }], correctOptionId: 'A', explanation: 'Checkpoints allow you to monitor progress and make adjustments to your strategy.' },

  // Strand 3
  { id: 's3-1-q1', strandId: 'strand-3', standardId: 's3-1', questionText: 'What is market segmentation?', options: [{ id: 'A', text: 'Making a product smaller' },{ id: 'B', text: 'Dividing customers into groups with similar traits' },{ id: 'C', text: 'Choosing one social media platform' },{ id: 'D', text: 'Selling in only one location' }], correctOptionId: 'B', explanation: 'Market segmentation is the process of dividing a broad consumer market into sub-groups of consumers with common needs or characteristics.' },
  { id: 's3-1-q2', strandId: 'strand-3', standardId: 's3-1', questionText: 'Which segmentation type uses age, gender, or income?', options: [{ id: 'A', text: 'Demographic' },{ id: 'B', text: 'Geographic' },{ id: 'C', text: 'Behavioral' },{ id: 'D', text: 'Psychographic' }], correctOptionId: 'A', explanation: 'Demographic segmentation groups customers based on statistical data like age, gender, and income.' },
  { id: 's3-1-q3', strandId: 'strand-3', standardId: 's3-1', questionText: 'Segmenting by where people live is called:', options: [{ id: 'A', text: 'Geographic segmentation' },{ id: 'B', text: 'Psychographic segmentation' },{ id: 'C', text: 'Behavioral segmentation' },{ id: 'D', text: 'Economic segmentation' }], correctOptionId: 'A', explanation: 'Geographic segmentation involves grouping customers based on their physical location.' },
  { id: 's3-2-q1', strandId: 'strand-3', standardId: 's3-2', questionText: 'A company targets fans who buy jerseys each year. This is:', options: [{ id: 'A', text: 'Behavioral segmentation' },{ id: 'B', text: 'Geographic segmentation' },{ id: 'C', text: 'Age-based marketing' },{ id: 'D', text: 'Cultural branding' }], correctOptionId: 'A', explanation: 'Behavioral segmentation groups customers based on their actions, such as purchase history and brand loyalty.' },
  { id: 's3-2-q2', strandId: 'strand-3', standardId: 's3-2', questionText: 'What does psychographic segmentation focus on?', options: [{ id: 'A', text: 'Interests and lifestyles' },{ id: 'B', text: 'Number of family members' },{ id: 'C', text: 'City population' },{ id: 'D', text: 'Weather' }], correctOptionId: 'A', explanation: 'Psychographic segmentation groups customers based on their interests, values, attitudes, and lifestyles.' },
  { id: 's3-2-q3', strandId: 'strand-3', standardId: 's3-2', questionText: 'Why is identifying a target market important?', options: [{ id: 'A', text: 'It helps focus promotions on the right people' },{ id: 'B', text: 'It saves money for others' },{ id: 'C', text: 'It limits sales' },{ id: 'D', text: 'It replaces advertising' }], correctOptionId: 'A', explanation: 'Identifying a target market allows for more efficient and effective marketing efforts.' },
  { id: 's3-3-q1', strandId: 'strand-3', standardId: 's3-3', questionText: 'The primary market is:', options: [{ id: 'A', text: 'The group most likely to buy or attend' },{ id: 'B', text: 'Everyone in the community' },{ id: 'C', text: 'Competitors' },{ id: 'D', text: 'Sponsors only' }], correctOptionId: 'A', explanation: 'The primary market is the main target audience that a campaign aims to reach.' },
  { id: 's3-3-q2', strandId: 'strand-3', standardId: 's3-3', questionText: 'What is a unifying campaign theme?', options: [{ id: 'A', text: 'The consistent message that ties marketing together' },{ id: 'B', text: 'A random slogan' },{ id: 'C', text: 'A yearly budget plan' },{ id: 'D', text: 'A playlist of songs' }], correctOptionId: 'A', explanation: 'A unifying theme creates a consistent look, feel, and message across all campaign materials.' },
  { id: 's3-3-q3', strandId: 'strand-3', standardId: 's3-3', questionText: 'What is an off-season promotion?', options: [{ id: 'A', text: 'Ads run when the event is not happening' },{ id: 'B', text: 'Advertising only at the event' },{ id: 'C', text: 'Sports practice' },{ id: 'D', text: 'Merchandise storage' }], correctOptionId: 'A', explanation: 'Off-season promotions are used to maintain fan engagement and interest when the sport or event is not active.' },
  { id: 's3-3-q4', strandId: 'strand-3', standardId: 's3-3', questionText: 'Why use fan appreciation events?', options: [{ id: 'A', text: 'To build loyalty and goodwill' },{ id: 'B', text: 'To reduce ticket prices' },{ id: 'C', text: 'To train staff' },{ id: 'D', text: 'To avoid competition' }], correctOptionId: 'A', explanation: 'Fan appreciation events are a strategy to reward loyal fans and strengthen their connection to the brand or team.' },

  // Strand 4
  { id: 's4-1-q1', strandId: 'strand-4', standardId: 's4-1', questionText: 'What is the main purpose of a sponsorship?', options: [{ id: 'A', text: 'To create competition between companies' },{ id: 'B', text: 'To build a relationship that benefits both the sponsor and the event' },{ id: 'C', text: 'To replace advertising entirely' },{ id: 'D', text: 'To limit public access' }], correctOptionId: 'B', explanation: 'Sponsorship is a mutually beneficial partnership between a company and an event.' },
  { id: 's4-1-q2', strandId: 'strand-4', standardId: 's4-1', questionText: 'What is a sponsorship level?', options: [{ id: 'A', text: 'The number of sports a company supports' },{ id: 'B', text: 'The amount of promotion and benefits offered for a certain cost' },{ id: 'C', text: 'The age group of participants' },{ id: 'D', text: 'The color scheme of a logo' }], correctOptionId: 'B', explanation: 'Sponsorship levels are packages that offer different benefits to sponsors based on their level of contribution.' },
  { id: 's4-1-q3', strandId: 'strand-4', standardId: 's4-1', questionText: 'Why would a company sponsor a sporting event?', options: [{ id: 'A', text: 'To gain exposure and connect with its target market' },{ id: 'B', text: 'To avoid public attention' },{ id: 'C', text: 'To donate unused money' },{ id: 'D', text: 'To reduce its brand visibility' }], correctOptionId: 'A', explanation: 'Companies sponsor events to reach their target audience and increase brand awareness.' },
  { id: 's4-2-q1', strandId: 'strand-4', standardId: 's4-2', questionText: 'What is borrowed equity?', options: [{ id: 'A', text: 'Using an event’s popularity to boost a brand’s image' },{ id: 'B', text: 'Taking out a business loan for a sponsor' },{ id: 'C', text: 'Building an arena together' },{ id: 'D', text: 'Trading goods for services' }], correctOptionId: 'A', explanation: 'Borrowed equity is a marketing strategy where a brand associates itself with a popular event to enhance its own image.' },
  { id: 's4-2-q2', strandId: 'strand-4', standardId: 's4-2', questionText: 'Which of the following is a challenge of sponsorship?', options: [{ id: 'A', text: 'Too few sponsors' },{ id: 'B', text: 'Too many requests from teams or events' },{ id: 'C', text: 'Easy accountability' },{ id: 'D', text: 'Guaranteed profit' }], correctOptionId: 'B', explanation: 'Many companies receive a high volume of sponsorship requests, making it a challenge to choose the right opportunities.' },
  { id: 's4-2-q3', strandId: 'strand-4', standardId: 's4-2', questionText: 'Why should sponsorship benefits match sponsorship levels?', options: [{ id: 'A', text: 'To ensure fairness and clear value for each investment' },{ id: 'B', text: 'To confuse competitors' },{ id: 'C', text: 'To make sponsorship random' },{ id: 'D', text: 'To hide costs' }], correctOptionId: 'A', explanation: 'Matching benefits to levels provides clear value and makes the sponsorship packages attractive to potential partners.' },
  { id: 's4-3-q1', strandId: 'strand-4', standardId: 's4-3', questionText: 'What is included in a sponsorship proposal?', options: [{ id: 'A', text: 'Levels of sponsorship and benefits for each level' },{ id: 'B', text: 'Only the event schedule' },{ id: 'C', text: 'Competitors’ personal data' },{ id: 'D', text: 'The city budget' }], correctOptionId: 'A', explanation: 'A sponsorship proposal outlines the event, the audience, and the specific benefits offered at different sponsorship levels.' },
  { id: 's4-3-q2', strandId: 'strand-4', standardId: 's4-3', questionText: 'What is one way to evaluate sponsorship success?', options: [{ id: 'A', text: 'Measure brand awareness and collect audience feedback' },{ id: 'B', text: 'Ask only employees for opinions' },{ id: 'C', text: 'Wait until the next event' },{ id: 'D', text: 'Compare unrelated events' }], correctOptionId: 'A', explanation: 'Evaluating success involves measuring metrics like brand exposure, lead generation, and audience feedback.' },
  { id: 's4-3-q3', strandId: 'strand-4', standardId: 's4-3', questionText: 'Why is relationship-building important in sponsorships?', options: [{ id: 'A', text: 'It encourages long-term support and trust' },{ id: 'B', text: 'It replaces written contracts' },{ id: 'C', text: 'It guarantees money' },{ id: 'D', text: 'It reduces marketing needs' }], correctOptionId: 'A', explanation: 'Strong relationships can lead to long-term partnerships that are more valuable for both the event and the sponsor.' },
  { id: 's4-3-q4', strandId: 'strand-4', standardId: 's4-3', questionText: 'What does ROI stand for?', options: [{ id: 'A', text: 'Rate of Interest' },{ id: 'B', text: 'Return on Investment' },{ id: 'C', text: 'Real Opportunity Index' },{ id: 'D', text: 'Revenue on Insurance' }], correctOptionId: 'B', explanation: 'ROI (Return on Investment) is a key metric used to measure the financial success of a sponsorship.' },

  // Strand 5
  { id: 's5-1-q1', strandId: 'strand-5', standardId: 's5-1', questionText: 'What is the first step in creating a marketing campaign theme?', options: [{ id: 'A', text: 'Brainstorming ideas' },{ id: 'B', text: 'Buying ad space' },{ id: 'C', text: 'Printing t-shirts' },{ id: 'D', text: 'Posting without a plan' }], correctOptionId: 'A', explanation: 'Brainstorming is the creative process of generating ideas for the campaign\'s central message and look.' },
  { id: 's5-1-q2', strandId: 'strand-5', standardId: 's5-1', questionText: 'What does brand awareness mean?', options: [{ id: 'A', text: 'How well people know and recognize your brand' },{ id: 'B', text: 'How expensive your logo is' },{ id: 'C', text: 'The number of employees a company has' },{ id: 'D', text: 'The speed of your social media posts' }], correctOptionId: 'A', explanation: 'Brand awareness is the extent to which consumers are familiar with a brand and its products or services.' },
  { id: 's5-1-q3', strandId: 'strand-5', standardId: 's5-1', questionText: 'What should all campaign materials have in common?', options: [{ id: 'A', text: 'Consistent color, slogan, and tone' },{ id: 'B', text: 'Random styles for variety' },{ id: 'C', text: 'Different logos for each post' },{ id: 'D', text: 'No visual design' }], correctOptionId: 'A', explanation: 'Consistency in branding across all materials helps to create a strong, recognizable identity for the campaign.' },
  { id: 's5-2-q1', strandId: 'strand-5', standardId: 's5-2', questionText: 'What is an ethical consideration in marketing?', options: [{ id: 'A', text: 'Using honest, respectful communication' },{ id: 'B', text: 'Copying another brand’s logo' },{ id: 'C', text: 'Exaggerating product claims' },{ id: 'D', text: 'Ignoring ADA compliance' }], correctOptionId: 'A', explanation: 'Ethical marketing involves being truthful and respectful in all communications with the audience.' },
  { id: 's5-2-q2', strandId: 'strand-5', standardId: 's5-2', questionText: 'Why is ADA compliance important?', options: [{ id: 'A', text: 'It ensures accessibility for all people, including those with disabilities' },{ id: 'B', text: 'It limits website traffic' },{ id: 'C', text: 'It reduces color options' },{ id: 'D', text: 'It’s optional in social media' }], correctOptionId: 'A', explanation: 'ADA compliance ensures that marketing materials and events are accessible to people with disabilities.' },
  { id: 's5-2-q3', strandId: 'strand-5', standardId: 's5-2', questionText: 'What does a campaign calendar show?', options: [{ id: 'A', text: 'The full 45-day overview of all promotions and timing' },{ id: 'B', text: 'Only the day of the event' },{ id: 'C', text: 'The list of sponsors' },{ id: 'D', text: 'The staff schedule' }], correctOptionId: 'A', explanation: 'A campaign calendar is a schedule that plans out all marketing activities over a specific period.' },
  { id: 's5-3-q1', strandId: 'strand-5', standardId: 's5-3', questionText: 'What is the purpose of theme nights and giveaways?', options: [{ id: 'A', text: 'To increase audience engagement and attendance' },{ id: 'B', text: 'To confuse participants' },{ id: 'C', text: 'To reduce attendance' },{ id: 'D', text: 'To distract from the main event' }], correctOptionId: 'A', explanation: 'Special promotions like theme nights and giveaways are tactics to attract a larger audience and create a more exciting event.' },
  { id: 's5-3-q2', strandId: 'strand-5', standardId: 's5-3', questionText: 'What type of media includes social posts, videos, and memes?', options: [{ id: 'A', text: 'Digital media' },{ id: 'B', text: 'Traditional media' },{ id: 'C', text: 'Outdoor advertising only' },{ id: 'D', text: 'Press releases' }], correctOptionId: 'A', explanation: 'Digital media refers to any marketing that uses electronic devices and the internet.' },
  { id: 's5-3-q3', strandId: 'strand-5', standardId: 's5-3', questionText: 'What should be included in a press release?', options: [{ id: 'A', text: 'Key event details and quotes from organizers' },{ id: 'B', text: 'Gossip or rumors' },{ id: 'C', text: 'Competitor criticism' },{ id: 'D', text: 'Irrelevant photos' }], correctOptionId: 'A', explanation: 'A press release is an official statement delivered to the media to provide information on a newsworthy event.' },
  { id: 's5-3-q4', strandId: 'strand-5', standardId: 's5-3', questionText: 'What does a campaign schedule include?', options: [{ id: 'A', text: 'Who, what, when, and where each promotion happens' },{ id: 'B', text: 'Only team names' },{ id: 'C', text: 'Ticket prices only' },{ id: 'D', text: 'Volunteer phone numbers' }], correctOptionId: 'A', explanation: 'A detailed campaign schedule breaks down the specifics of each promotional activity.' },

  // Strand 6
  { id: 's6-1-q1', strandId: 'strand-6', standardId: 's6-1', questionText: 'What is the first step in building a marketing event budget?', options: [{ id: 'A', text: 'Researching projected costs' },{ id: 'B', text: 'Designing a logo' },{ id: 'C', text: 'Printing flyers' },{ id: 'D', text: 'Asking for donations' }], correctOptionId: 'A', explanation: 'Before creating a budget, you must research all potential costs to make accurate projections.' },
  { id: 's6-1-q2', strandId: 'strand-6', standardId: 's6-1', questionText: 'What is an example of a venue cost?', options: [{ id: 'A', text: 'Renting a stadium or gym for the event' },{ id: 'B', text: 'Buying uniforms' },{ id: 'C', text: 'Paying for souvenirs' },{ id: 'D', text: 'Hiring volunteers' }], correctOptionId: 'A', explanation: 'A venue cost is the expense associated with securing the location for the event.' },
  { id: 's6-1-q3', strandId: 'strand-6', standardId: 's6-1', questionText: 'Which of the following could be a staffing cost?', options: [{ id: 'A', text: 'Janitorial services' },{ id: 'B', text: 'Poster design' },{ id: 'C', text: 'Merchandise printing' },{ id: 'D', text: 'Food trucks' }], correctOptionId: 'A', explanation: 'Staffing costs include payments to all personnel required to run the event, such as security, setup crews, and cleaning services.' },
  { id: 's6-1-q4', strandId: 'strand-6', standardId: 's6-1', questionText: 'Why is it important to research vendors?', options: [{ id: 'A', text: 'To find fair prices and quality service' },{ id: 'B', text: 'To increase costs' },{ id: 'C', text: 'To delay the project' },{ id: 'D', text: 'To avoid getting quotes' }], correctOptionId: 'A', explanation: 'Researching vendors helps you compare prices and quality to make the best purchasing decisions for your event.' },
  { id: 's6-1-q5', strandId: 'strand-6', standardId: 's6-1', questionText: 'What is an in-kind donation?', options: [{ id: 'A', text: 'A non-cash contribution like free products or services' },{ id: 'B', text: 'A bank loan' },{ id: 'C', text: 'An investment stock' },{ id: 'D', text: 'A sponsorship payment' }], correctOptionId: 'A', explanation: 'An in-kind donation is a contribution of goods or services, rather than cash.' },
  { id: 's6-2-q1', strandId: 'strand-6', standardId: 's6-2', questionText: 'What does primary research involve?', options: [{ id: 'A', text: 'Collecting new information directly' },{ id: 'B', text: 'Reading someone else’s report' },{ id: 'C', text: 'Guessing based on memory' },{ id: 'D', text: 'Reposting data online' }], correctOptionId: 'A', explanation: 'Primary research is the collection of new, original data directly from sources.' },
  { id: 's6-2-q2', strandId: 'strand-6', standardId: 's6-2', questionText: 'What is a marketing budget category?', options: [{ id: 'A', text: 'A group of related costs (like advertising or design)' },{ id: 'B', text: 'A random spending list' },{ id: 'C', text: 'A one-time payment' },{ id: 'D', text: 'A prize giveaway' }], correctOptionId: 'A', explanation: 'Budget categories help organize expenses into logical groups for better tracking and management.' },
  { id: 's6-2-q3', strandId: 'strand-6', standardId: 's6-2', questionText: 'Why is a realistic budget important?', options: [{ id: 'A', text: 'It helps prevent overspending and keeps goals achievable' },{ id: 'B', text: 'It reduces sponsorships' },{ id: 'C', text: 'It makes the event longer' },{ id: 'D', text: 'It avoids recordkeeping' }], correctOptionId: 'A', explanation: 'A realistic budget is a critical tool for financial planning and ensuring the event stays within its means.' },
  { id: 's6-2-q4', strandId: 'strand-6', standardId: 's6-2', questionText: 'Which role designs graphics for posters or ads?', options: [{ id: 'A', text: 'Graphic designer' },{ id: 'B', text: 'Janitor' },{ id: 'C', text: 'Volunteer' },{ id: 'D', text: 'Athlete' }], correctOptionId: 'A', explanation: 'A graphic designer is a professional responsible for creating visual concepts for marketing materials.' },
  { id: 's6-2-q5', strandId: 'strand-6', standardId: 's6-2', questionText: 'What type of research looks at past events and online reviews?', options: [{ id: 'A', text: 'Secondary research' },{ id: 'B', text: 'Primary research' },{ id: 'C', text: 'Hypothetical research' },{ id: 'D', text: 'Random testing' }], correctOptionId: 'A', explanation: 'Secondary research involves using existing data and information that has been collected by others.' },

  // Strand 7
  { id: 's7-1-q1', strandId: 'strand-7', standardId: 's7-1', questionText: 'What does metric mean in marketing?', options: [{ id: 'A', text: 'A way to measure success or performance' },{ id: 'B', text: 'A type of goal' },{ id: 'C', text: 'A social media post' },{ id: 'D', text: 'A random guess' }], correctOptionId: 'A', explanation: 'A metric is a standard of measurement used to track performance and progress.' },
  { id: 's7-1-q2', strandId: 'strand-7', standardId: 's7-1', questionText: 'Which is an example of a quantitative metric?', options: [{ id: 'A', text: 'Ticket sales' },{ id: 'B', text: 'Positive feelings' },{ id: 'C', text: 'Customer compliments' },{ id: 'D', text: 'Volunteer smiles' }], correctOptionId: 'A', explanation: 'Quantitative metrics are numerical and can be measured objectively, like the number of tickets sold.' },
  { id: 's7-1-q3', strandId: 'strand-7', standardId: 's7-1', questionText: 'What is a qualitative metric?', options: [{ id: 'A', text: 'Measures opinions and satisfaction' },{ id: 'B', text: 'Counts how many tickets were sold' },{ id: 'C', text: 'Calculates profit margin' },{ id: 'D', text: 'Adds up costs' }], correctOptionId: 'A', explanation: 'Qualitative metrics measure non-numerical data, such as customer opinions and feelings.' },
  { id: 's7-1-q4', strandId: 'strand-7', standardId: 's7-1', questionText: 'What does ROI measure?', options: [{ id: 'A', text: 'Return on Investment' },{ id: 'B', text: 'Rate of Influence' },{ id: 'C', text: 'Revenue of Industry' },{ id: 'D', text: 'Ratio of Income' }], correctOptionId: 'A', explanation: 'Return on Investment (ROI) measures the profitability of an investment by comparing the gain to the cost.' },
  { id: 's7-1-q5', strandId: 'strand-7', standardId: 's7-1', questionText: 'What is one way to measure brand awareness?', options: [{ id: 'A', text: 'Tracking social media mentions or surveys' },{ id: 'B', text: 'Counting posters' },{ id: 'C', text: 'Ignoring feedback' },{ id: 'D', text: 'Measuring distance' }], correctOptionId: 'A', explanation: 'Brand awareness can be measured through surveys, social media analytics, and website traffic.' },
  { id: 's7-2-q1', strandId: 'strand-7', standardId: 's7-2', questionText: 'Why are feedback surveys valuable?', options: [{ id: 'A', text: 'They show what customers liked or didn’t like' },{ id: 'B', text: 'They waste time' },{ id: 'C', text: 'They replace sales reports' },{ id: 'D', text: 'They’re used for pricing only' }], correctOptionId: 'A', explanation: 'Feedback surveys provide direct insight into customer satisfaction and areas for improvement.' },
  { id: 's7-2-q2', strandId: 'strand-7', standardId: 's7-2', questionText: 'Which metric shows growth over time?', options: [{ id: 'A', text: 'Attendance increase from last year' },{ id: 'B', text: 'Total event cost' },{ id: 'C', text: 'One-day ticket count' },{ id: 'D', text: 'Random opinions' }], correctOptionId: 'A', explanation: 'Comparing metrics from different time periods, like year-over-year attendance, is a key way to measure growth.' },
  { id: 's7-2-q3', strandId: 'strand-7', standardId: 's7-2', questionText: 'What does repeat purchase mean?', options: [{ id: 'A', text: 'Customers buying or attending again' },{ id: 'B', text: 'Buying from competitors' },{ id: 'C', text: 'One-time visitors' },{ id: 'D', text: 'Unused tickets' }], correctOptionId: 'A', explanation: 'Repeat purchases are a sign of customer loyalty and satisfaction.' },
  { id: 's7-2-q4', strandId: 'strand-7', standardId: 's7-2', questionText: 'How can social media analytics help a campaign?', options: [{ id: 'A', text: 'They track engagement and reach online' },{ id: 'B', text: 'They replace customer service' },{ id: 'C', text: 'They prevent ticket sales' },{ id: 'D', text: 'They hide results' }], correctOptionId: 'A', explanation: 'Social media analytics provide valuable data on how well your content is performing and who it is reaching.' },
  { id: 's7-2-q5', strandId: 'strand-7', standardId: 's7-2', questionText: 'Why should metrics be linked to campaign objectives?', options: [{ id: 'A', text: 'To prove if goals were met' },{ id: 'B', text: 'To decorate reports' },{ id: 'C', text: 'To make guessing easier' },{ id: 'D', text: 'To avoid research' }], correctOptionId: 'A', explanation: 'Linking metrics to objectives is essential for evaluating whether the campaign successfully achieved what it set out to do.' },

  // Strand 8
  { id: 's8-1-q1', strandId: 'strand-8', standardId: 's8-1', questionText: 'What is a pathway completer?', options: [{ id: 'A', text: 'A student who finishes all courses in a CTE pathway' },{ id: 'B', text: 'Someone who attends one marketing event' },{ id: 'C', text: 'A volunteer at a sports game' },{ id: 'D', text: 'A beginner athlete' }], correctOptionId: 'A', explanation: 'A pathway completer is a student who has successfully completed a sequence of courses in a specific Career and Technical Education (CTE) area.' },
  { id: 's8-1-q2', strandId: 'strand-8', standardId: 's8-1', questionText: 'What type of course is typically taken first in a pathway?', options: [{ id: 'A', text: 'Explorer course' },{ id: 'B', text: 'Concentrator course' },{ id: 'C', text: 'Completer course' },{ id: 'D', text: 'Graduate seminar' }], correctOptionId: 'A', explanation: 'An explorer or introductory course is the first step in a CTE pathway, designed to give students a broad overview of the field.' },
  { id: 's8-1-q3', strandId: 'strand-8', standardId: 's8-1', questionText: 'What is the goal of career and technical education (CTE)?', options: [{ id: 'A', text: 'To prepare students for college and real-world careers' },{ id: 'B', text: 'To avoid hands-on learning' },{ id: 'C', text: 'To teach only history' },{ id: 'D', text: 'To reduce teamwork' }], correctOptionId: 'A', explanation: 'CTE programs provide students with academic knowledge and technical skills to prepare them for future careers.' },
  { id: 's8-2-q1', strandId: 'strand-8', standardId: 's8-2', questionText: 'Which program offers short-term certificates and hands-on training?', options: [{ id: 'A', text: 'Technical college' },{ id: 'B', text: 'Four-year university' },{ id: 'C', text: 'Law school' },{ id: 'D', text: 'Medical school' }], correctOptionId: 'A', explanation: 'Technical colleges specialize in providing focused, hands-on training for specific careers, often leading to certificates or associate degrees.' },
  { id: 's8-2-q2', strandId: 'strand-8', standardId: 's8-2', questionText: 'Which degree usually takes about two years to earn?', options: [{ id: 'A', text: 'Associate degree' },{ id: 'B', text: 'Master’s degree' },{ id: 'C', text: 'Doctorate degree' },{ id: 'D', text: 'Certificate' }], correctOptionId: 'A', explanation: 'An associate degree is typically a two-year degree earned at a community or technical college.' },
  { id: 's8-2-q3', strandId: 'strand-8', standardId: 's8-2', questionText: 'A recreation manager might work in which field?', options: [{ id: 'A', text: 'Park operations or sports facilities' },{ id: 'B', text: 'Fast food' },{ id: 'C', text: 'Banking' },{ id: 'D', text: 'Law enforcement' }], correctOptionId: 'A', explanation: 'Recreation managers oversee the operations of parks, community centers, and other recreational facilities.' },
  { id: 's8-3-q1', strandId: 'strand-8', standardId: 's8-3', questionText: 'What does a sports event planner do?', options: [{ id: 'A', text: 'Organizes and markets athletic events' },{ id: 'B', text: 'Coaches players' },{ id: 'C', text: 'Referees games' },{ id: 'D', text: 'Sells tickets only' }], correctOptionId: 'A', explanation: 'A sports event planner is responsible for all aspects of organizing and promoting a sporting event, from logistics to marketing.' },
  { id: 's8-3-q2', strandId: 'strand-8', standardId: 's8-3', questionText: 'What is a sales manager’s main responsibility?', options: [{ id: 'A', text: 'Leading sales teams and meeting revenue goals' },{ id: 'B', text: 'Cleaning equipment' },{ id: 'C', text: 'Training athletes' },{ id: 'D', text: 'Managing concessions' }], correctOptionId: 'A', explanation: 'A sales manager in sports marketing leads a team responsible for selling tickets, sponsorships, and merchandise.' },
  { id: 's8-3-q3', strandId: 'strand-8', standardId: 's8-3', questionText: 'Why is work-life balance important in career planning?', options: [{ id: 'A', text: 'It helps maintain health and long-term satisfaction' },{ id: 'B', text: 'It reduces pay' },{ id: 'C', text: 'It replaces teamwork' },{ id: 'D', text: 'It prevents career growth' }], correctOptionId: 'A', explanation: 'Work-life balance is crucial for avoiding burnout and maintaining personal well-being and professional productivity.' },
  { id: 's8-3-q4', strandId: 'strand-8', standardId: 's8-3', questionText: 'What is one entrepreneurial opportunity in sports marketing?', options: [{ id: 'A', text: 'Starting your own sports event business' },{ id: 'B', text: 'Becoming a school principal' },{ id: 'C', text: 'Joining the military' },{ id: 'D', text: 'Teaching math' }], correctOptionId: 'A', explanation: 'Entrepreneurship in sports marketing can involve creating new events, marketing agencies, or sports-related products.' },
];

export const STATIC_GLOSSARY: GlossaryTerm[] = [
  { term: 'Accountability', definition: 'Being responsible for promised outcomes.' },
  { term: 'ADA Compliance', definition: 'Following accessibility laws for disabilities.' },
  { term: 'Analytics', definition: 'Data reports showing performance.' },
  { term: 'Associate Degree', definition: 'Two-year college degree.' },
  { term: 'Attainable', definition: 'Realistic based on time, skills, and resources.' },
  { term: 'Behavioral Segmentation', definition: 'Patterns like purchases or engagement.' },
  { term: 'Borrowed Equity', definition: 'Using the popularity of an event or celebrity to promote a brand.' },
  { term: 'Brand Awareness', definition: 'How well people recognize a company or event.' },
  { term: 'Budget Category', definition: 'A specific group of costs, such as advertising or design.' },
  { term: 'Campaign Calendar', definition: 'A visual plan showing when promotions happen.' },
  { term: 'Campaign Theme', definition: 'The main message and look of a campaign.' },
  { term: 'Checkpoint', definition: 'A scheduled progress review.' },
  { term: 'Club Sports Team', definition: 'Privately organized team competing outside school.' },
  { term: 'Community Event', definition: 'Local activity for fun, charity, or fitness.' },
  { term: 'Completer Course', definition: 'Final course that completes the pathway.' },
  { term: 'Concentrator Course', definition: 'Intermediate-level class that builds deeper skills.' },
  { term: 'Consistency', definition: 'Keeping tone, design, and message unified.' },
  { term: 'Cost Projection', definition: 'Estimating future expenses.' },
  { term: 'CTE (Career and Technical Education)', definition: 'Programs that combine academic and job-based learning.' },
  { term: 'Customer Feedback', definition: 'Comments or reviews from participants.' },
  { term: 'Demographics', definition: 'Age, income, gender, education level, etc.' },
  { term: 'Engagement', definition: 'How audiences interact with content.' },
  { term: 'Entrepreneurship', definition: 'Starting and running one’s own business.' },
  { term: 'Ethics', definition: 'Moral principles guiding behavior.' },
  { term: 'Evaluation', definition: 'Assessing what works and what needs improvement.' },
  { term: 'Event Marketing', definition: 'Promoting an event to attract audiences or participants.' },
  { term: 'Explorer Course', definition: 'An introduction to a subject or career area.' },
  { term: 'Geographics', definition: 'Where customers live.' },
  { term: 'Giveaway', definition: 'A free item to increase excitement or participation.' },
  { term: 'Graphic Designer', definition: 'A person who creates visuals for marketing.' },
  { term: 'In-Kind Donation', definition: 'Non-cash gifts like free supplies or services.' },
  { term: 'Integrated Marketing Campaign', definition: 'Coordinated use of several marketing tools to promote an event.' },
  { term: 'Market Segmentation', definition: 'Dividing consumers by shared traits.' },
  { term: 'Measurable', definition: 'Includes ways to track progress with numbers or feedback.' },
  { term: 'Metric', definition: 'A standard of measurement.' },
  { term: 'Off-Season Promotion', definition: 'Marketing done when the event is not active.' },
  { term: 'Participation', definition: 'The act of joining or taking part in an event.' },
  { term: 'Pathway', definition: 'A sequence of related courses leading to a career field.' },
  { term: 'Press Release', definition: 'An official announcement to the media.' },
  { term: 'Primary Market', definition: 'The main, most likely customers.' },
  { term: 'Primary Research', definition: 'Gathering new, original data.' },
  { term: 'Promotional Media', definition: 'Tools like social media, flyers, or videos to share messages.' },
  { term: 'Prospecting', definition: 'Searching for potential sponsors.' },
  { term: 'Psychographics', definition: 'Interests, values, and lifestyles.' },
  { term: 'Qualitative Metric', definition: 'Describes quality or opinions, like satisfaction.' },
  { term: 'Quantitative Metric', definition: 'Uses numbers like attendance or sales.' },
  { term: 'Quote', definition: 'An estimated price from a vendor.' },
  { term: 'ROI (Return on Investment)', definition: 'A measure of how much value or profit a sponsor gains.' },
  { term: 'Recreation', definition: 'Activities done for enjoyment in free time.' },
  { term: 'Recreation Management', definition: 'Overseeing programs for parks or outdoor activities.' },
  { term: 'Relationship Building', definition: 'Creating trust and cooperation between organizations.' },
  { term: 'Relevant', definition: 'Connects to the overall mission or purpose.' },
  { term: 'Repeat Purchase', definition: 'When a customer buys again.' },
  { term: 'Research-based', definition: 'Goals created using facts and data.' },
  { term: 'SMART Goals', definition: 'Specific, Measurable, Attainable, Relevant, Time-based goals.' },
  { term: 'Seasonal Program', definition: 'Activity offered only during certain times of the year.' },
  { term: 'Secondary Market', definition: 'A smaller or related group of customers.' },
  { term: 'Secondary Research', definition: 'Using existing data or reports.' },
  { term: 'Specific', definition: 'Clearly defines what will be done and who will do it.' },
  { term: 'Sponsorship', definition: 'A partnership where a company supports an event in exchange for promotion.' },
  { term: 'Sponsorship Levels', definition: 'Tiers of support with different costs and benefits.' },
  { term: 'Sponsorship Proposal', definition: 'A plan showing costs, benefits, and sponsor options.' },
  { term: 'Sport', definition: 'Physical competition requiring skill and effort.' },
  { term: 'Sports Event Planner', definition: 'Person who organizes and promotes sporting events.' },
  { term: 'Staffing Costs', definition: 'Money paid to people who help run the event.' },
  { term: 'Target Audience', definition: 'The group of people sponsors want to reach.' },
  { term: 'Target Market', definition: 'The main audience for a campaign.' },
  { term: 'Technical College', definition: 'School offering short-term skill training.' },
  { term: 'Theme Night', definition: 'A special event night to attract audiences.' },
  { term: 'Time-based', definition: 'Has a clear start and end date.' },
  { term: 'UHSAA', definition: 'Utah High School Activities Association; manages official high school sports.' },
  { term: 'Unifying Theme', definition: 'A consistent idea or look across materials.' },
  { term: 'Vendor', definition: 'A company that sells goods or services.' },
  { term: 'Venue', definition: 'The location where an event takes place.' },
].sort((a, b) => a.term.localeCompare(b.term)); // Sort glossary alphabetically
