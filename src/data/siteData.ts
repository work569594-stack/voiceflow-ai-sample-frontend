export const HERO_MEDIA = {
  studioMicrophone: '/src/assets/images/hero_voice_studio_1797747572957.jpg',
  hospitality: '/src/assets/images/industry_hospitality_1797747573335.jpg',
  healthcare: '/src/assets/images/industry_healthcare_1797747573455.jpg',
  realestate: '/src/assets/images/industry_realestate_1797747571910.jpg',
};

export const KINETIC_HERO_WORDS = [
  'reception',
  'first impression',
  'front desk',
  'customer line',
];

export const NAV_LINKS = [
  { label: 'Product', href: '#product' },
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Industries', href: '#industries' },
  { label: 'Contact', href: '#contact' },
];

export interface ArchitectureNode {
  id: string;
  step: string;
  label: string;
  shortDesc: string;
  detail: string;
  examplePayload: string;
}

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'customer',
    step: '01',
    label: 'Customer',
    shortDesc: 'Initiates a phone call',
    detail: 'A caller reaches out at any hour for directions, availability, service details, or appointment changes.',
    examplePayload: 'Caller intent: Reschedule Thursday appointment',
  },
  {
    id: 'call',
    step: '02',
    label: 'Incoming Call',
    shortDesc: 'Routed straight to front desk',
    detail: 'Instead of sending callers to voicemail or a busy tone, the line connects directly to the virtual receptionist.',
    examplePayload: 'Line status: Answered immediately on main number',
  },
  {
    id: 'receptionist',
    step: '03',
    label: 'AI Receptionist',
    shortDesc: 'Natural two-way conversation',
    detail: 'Listens patiently, handles interruptions gracefully, and adapts phrasing and language to the caller.',
    examplePayload: 'Language detected: English · Conversational tone',
  },
  {
    id: 'knowledge',
    step: '04',
    label: 'Business Knowledge',
    shortDesc: 'Grounded in your information',
    detail: 'Draws answers from your approved business hours, policies, services, pricing notes, and location guidance.',
    examplePayload: 'Source checked: Opening hours & booking rules',
  },
  {
    id: 'response',
    step: '05',
    label: 'Response',
    shortDesc: 'Clear, consistent reply',
    detail: 'Gives accurate answers without putting callers on hold or guessing at policy exceptions.',
    examplePayload: 'Outcome: Offered Friday 10:30 AM or Monday 2:00 PM',
  },
  {
    id: 'action',
    step: '06',
    label: 'Next Action',
    shortDesc: 'Coordinates or hands over',
    detail: 'Confirms next steps, captures structured call notes, or routes sensitive matters directly to your team.',
    examplePayload: 'Record saved: Transcript, intent & follow-up note',
  },
];

export interface ProblemItem {
  index: string;
  title: string;
  description: string;
  consequence: string;
}

export const PROBLEM_ITEMS: ProblemItem[] = [
  {
    index: '01',
    title: 'Missed incoming calls',
    description: 'Callers who reach voicemail during peak desk hours or after closing often move on without leaving a message.',
    consequence: 'Lost enquiries',
  },
  {
    index: '02',
    title: 'Repetitive everyday questions',
    description: 'Front-desk teams spend hours each week repeating opening hours, parking details, service options, and directions.',
    consequence: 'Repeated workload',
  },
  {
    index: '03',
    title: 'Limited desk availability',
    description: 'Evenings, weekends, lunch breaks, and simultaneous lines leave gaps when no staff member can pick up.',
    consequence: 'Uneven coverage',
  },
  {
    index: '04',
    title: 'Overstretched reception staff',
    description: 'Juggling in-person guests while managing ringing phones creates unnecessary pressure at the front desk.',
    consequence: 'Split attention',
  },
  {
    index: '05',
    title: 'Inconsistent information',
    description: 'Policies and schedule updates take time to spread across shifts, leading to differing answers from call to call.',
    consequence: 'Mixed messaging',
  },
  {
    index: '06',
    title: 'Manual follow-up coordination',
    description: 'Handwritten sticky notes and rushed voicemail checks make it easy for caller requests to fall through the cracks.',
    consequence: 'Delayed callbacks',
  },
];

export interface ProcessStep {
  index: string;
  title: string;
  summary: string;
  detail: string;
  signal: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Incoming customer call',
    summary: 'A customer dials your existing business line.',
    detail: 'Works around your peak periods, after-hours schedules, or overflow rules so calls never hit a dead end.',
    signal: 'Main line & overflow',
  },
  {
    index: '02',
    title: 'AI answers warmly',
    summary: 'Greets the caller using your business tone.',
    detail: 'No robotic phone-tree mazes. Callers simply speak naturally from the first sentence.',
    signal: 'Natural voice greeting',
  },
  {
    index: '03',
    title: 'Understands intent',
    summary: 'Recognises why the person is calling.',
    detail: 'Distinguishes between routine questions, booking requests, cancellations, and urgent matters requiring staff.',
    signal: 'Intent classification',
  },
  {
    index: '04',
    title: 'Responds with business info',
    summary: 'Shares approved details tailored to your organisation.',
    detail: 'Answers FAQs, explains services, confirms locations, and communicates hours consistently.',
    signal: 'Approved knowledge base',
  },
  {
    index: '05',
    title: 'Coordinates next step',
    summary: 'Handles bookings or routes to your team.',
    detail: 'Collects caller preferences for appointments, logs callback requests, or initiates a warm handover when needed.',
    signal: 'Booking & handover',
  },
  {
    index: '06',
    title: 'Details ready for your team',
    summary: 'Structured summary and transcript recorded.',
    detail: 'Staff can review the full conversation context, caller details, and recommended follow-up at a glance.',
    signal: 'Summary & transcript',
  },
];

export type CapabilityGroup = 'all' | 'conversation' | 'knowledge' | 'workflow';

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<CapabilityGroup, 'all'>;
  categoryLabel: string;
  description: string;
  span?: 'wide' | 'normal';
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'answering',
    index: '01',
    title: 'Intelligent incoming-call answering',
    category: 'conversation',
    categoryLabel: 'Conversation',
    description: 'Answers incoming calls promptly with a composed greeting tailored to your business name and speaking style.',
    span: 'wide',
  },
  {
    id: 'natural-voice',
    index: '02',
    title: 'Natural voice interactions',
    category: 'conversation',
    categoryLabel: 'Conversation',
    description: 'Handles back-and-forth dialogue, pauses, and follow-up clarifications without rigid keypad menus.',
    span: 'normal',
  },
  {
    id: 'multilingual',
    index: '03',
    title: 'Multilingual communication',
    category: 'conversation',
    categoryLabel: 'Conversation',
    description: 'Supports callers in their preferred language so diverse communities receive clear, welcoming answers.',
    span: 'normal',
  },
  {
    id: 'business-knowledge',
    index: '04',
    title: 'Business-specific knowledge',
    category: 'knowledge',
    categoryLabel: 'Knowledge',
    description: 'Grounded in your services, opening hours, policies, and location instructions so answers stay accurate and on-brand.',
    span: 'wide',
  },
  {
    id: 'faq',
    index: '05',
    title: 'FAQ handling',
    category: 'knowledge',
    categoryLabel: 'Knowledge',
    description: 'Resolves routine questions about parking, preparation steps, availability, and check-in procedures in one call.',
    span: 'normal',
  },
  {
    id: 'appointments',
    index: '06',
    title: 'Appointment coordination',
    category: 'workflow',
    categoryLabel: 'Coordination',
    description: 'Captures booking inquiries, preferred dates, and rescheduling requests cleanly for staff review or scheduling.',
    span: 'normal',
  },
  {
    id: 'summaries',
    index: '07',
    title: 'Call summaries',
    category: 'workflow',
    categoryLabel: 'Coordination',
    description: 'Condenses every conversation into clear key points, caller details, and next steps without listening back to recordings.',
    span: 'wide',
  },
  {
    id: 'transcripts',
    index: '08',
    title: 'Conversation transcripts',
    category: 'knowledge',
    categoryLabel: 'Knowledge',
    description: 'Keeps a searchable written record of each exchange so reception teams have full context before returning a call.',
    span: 'normal',
  },
  {
    id: 'handover',
    index: '09',
    title: 'Human handover',
    category: 'workflow',
    categoryLabel: 'Coordination',
    description: 'Passes sensitive, complex, or high-priority conversations directly to an available staff member with context intact.',
    span: 'normal',
  },
];

export interface DemoTurn {
  speaker: 'customer' | 'ai';
  text: string;
  time: string;
  note?: string;
}

export interface DemoScenario {
  id: string;
  label: string;
  industry: string;
  callerLabel: string;
  topic: string;
  language: string;
  turns: DemoTurn[];
  summary: {
    intent: string;
    outcome: string;
    captured: { label: string; value: string }[];
    nextStep: string;
  };
}

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: 'hospitality',
    label: 'Hospitality',
    industry: 'Boutique Hotel',
    callerLabel: 'Incoming guest inquiry',
    topic: 'Late check-in & parking request',
    language: 'English',
    turns: [
      {
        speaker: 'ai',
        text: 'Good evening, thank you for calling Harbour House Hotel. How can I help you today?',
        time: '0:02',
        note: 'Greeting delivered',
      },
      {
        speaker: 'customer',
        text: 'Hi, I have a reservation tonight and my train is delayed. Will someone still be there around 10:30 PM?',
        time: '0:09',
        note: 'Intent: Late check-in',
      },
      {
        speaker: 'ai',
        text: 'Not to worry at all. Reception stays staffed through midnight, and I can note your estimated arrival at 10:30 PM. Would you like me to share parking directions as well?',
        time: '0:17',
        note: 'Policy verified',
      },
      {
        speaker: 'customer',
        text: 'Yes please, I am driving from the station and have a small bag to unload.',
        time: '0:24',
      },
      {
        speaker: 'ai',
        text: 'You can pull into the unloading bay on North Quay right beside the entrance. Shall I take your booking name so the front desk has your key ready?',
        time: '0:33',
        note: 'Coordinating next step',
      },
      {
        speaker: 'customer',
        text: 'That would be great. It is under Hannah Patel.',
        time: '0:39',
      },
      {
        speaker: 'ai',
        text: 'Thank you, Hannah. I have logged a late-arrival note for 10:30 PM and flagged the unloading bay access. Safe travels tonight.',
        time: '0:46',
        note: 'Summary logged for desk',
      },
    ],
    summary: {
      intent: 'Late arrival & parking guidance',
      outcome: 'Resolved without putting guest on hold',
      captured: [
        { label: 'Guest', value: 'Hannah Patel' },
        { label: 'Arrival', value: '10:30 PM (delayed train)' },
        { label: 'Request', value: 'Unloading bay access' },
      ],
      nextStep: 'Notify evening desk to prepare room key before 10:15 PM.',
    },
  },
  {
    id: 'healthcare',
    label: 'Healthcare',
    industry: 'Dental & Wellness Clinic',
    callerLabel: 'Patient call',
    topic: 'Appointment reschedule',
    language: 'English',
    turns: [
      {
        speaker: 'ai',
        text: 'Hello, you have reached Linden Street Dental. How may I assist you?',
        time: '0:02',
        note: 'Greeting delivered',
      },
      {
        speaker: 'customer',
        text: 'Hi, I need to move my routine check-up scheduled for Thursday morning. Do you have anything early next week?',
        time: '0:10',
        note: 'Intent: Reschedule',
      },
      {
        speaker: 'ai',
        text: 'I can help coordinate that right away. Next week we have preference windows open on Monday afternoon or Tuesday morning. Which works better for you?',
        time: '0:19',
        note: 'Checking scheduling notes',
      },
      {
        speaker: 'customer',
        text: 'Tuesday morning would be ideal, ideally before 10:30.',
        time: '0:26',
      },
      {
        speaker: 'ai',
        text: 'Got it. Could you share your full name and callback number so our reception team can confirm the exact slot with you?',
        time: '0:34',
        note: 'Collecting contact details',
      },
      {
        speaker: 'customer',
        text: 'Sure, Daniel Okafor, and you can reach me on the number I am calling from.',
        time: '0:41',
      },
      {
        speaker: 'ai',
        text: 'Thank you, Daniel. I have recorded your request to move from Thursday morning to Tuesday before 10:30 AM. Our desk will confirm shortly.',
        time: '0:49',
        note: 'Handover note created',
      },
    ],
    summary: {
      intent: 'Reschedule routine check-up',
      outcome: 'Preferences captured for reception confirmation',
      captured: [
        { label: 'Patient', value: 'Daniel Okafor' },
        { label: 'Current', value: 'Thursday morning' },
        { label: 'Preferred', value: 'Tuesday before 10:30 AM' },
      ],
      nextStep: 'Reception confirms slot availability and sends confirmation.',
    },
  },
  {
    id: 'realestate',
    label: 'Real Estate',
    industry: 'Property Advisory',
    callerLabel: 'Prospective buyer',
    topic: 'Weekend viewing inquiry',
    language: 'English',
    turns: [
      {
        speaker: 'ai',
        text: 'Good afternoon, Mercer & Co. Property. Which listing or question can I help with today?',
        time: '0:02',
        note: 'Greeting delivered',
      },
      {
        speaker: 'customer',
        text: 'Hello, I saw the two-bedroom apartment on Oakridge Terrace. Is it still available for a viewing this Saturday?',
        time: '0:10',
        note: 'Intent: Property viewing',
      },
      {
        speaker: 'ai',
        text: 'Oakridge Terrace is currently listed and open viewings run Saturday between 11:00 AM and 1:00 PM. Would you like me to register your interest and pass your details to the listing agent?',
        time: '0:19',
        note: 'Listing notes checked',
      },
      {
        speaker: 'customer',
        text: 'Yes, please. Also, does the apartment include bicycle storage?',
        time: '0:26',
      },
      {
        speaker: 'ai',
        text: 'Yes, residents have access to a shared indoor bicycle room on the ground floor. What is the best name and email for the agent to send the brochure?',
        time: '0:35',
        note: 'FAQ resolved',
      },
      {
        speaker: 'customer',
        text: 'Claire Moreau — claire@example.com.',
        time: '0:42',
      },
      {
        speaker: 'ai',
        text: 'Wonderful. I have logged your Saturday viewing request and bicycle storage note for the Oakridge Terrace agent. Enjoy the rest of your afternoon.',
        time: '0:50',
        note: 'Lead note prepared',
      },
    ],
    summary: {
      intent: 'Viewing request & amenity question',
      outcome: 'FAQ answered and viewing request logged',
      captured: [
        { label: 'Caller', value: 'Claire Moreau' },
        { label: 'Property', value: 'Oakridge Terrace, 2BR' },
        { label: 'Window', value: 'Saturday 11:00 AM – 1:00 PM' },
      ],
      nextStep: 'Listing agent sends property brochure and viewing confirmation.',
    },
  },
];

export interface DashboardCallRecord {
  id: string;
  caller: string;
  topic: string;
  category: 'Inquiry' | 'Booking' | 'Handover' | 'FAQ';
  duration: string;
  time: string;
  outcome: 'Resolved' | 'Handover queued' | 'Callback noted';
  summary: string;
  transcriptSnippet: { speaker: string; line: string }[];
}

export const DASHBOARD_CALLS: DashboardCallRecord[] = [
  {
    id: 'call-101',
    caller: 'Hannah Patel',
    topic: 'Late check-in & unloading bay',
    category: 'Booking',
    duration: '0:46',
    time: '09:42',
    outcome: 'Resolved',
    summary: 'Guest confirmed delayed train arrival around 10:30 PM. Shared unloading bay access details and logged evening desk note.',
    transcriptSnippet: [
      { speaker: 'VoiceFlow AI', line: 'Reception stays staffed through midnight, and I can note your arrival at 10:30 PM.' },
      { speaker: 'Hannah Patel', line: 'Thank you, it is under Hannah Patel.' },
    ],
  },
  {
    id: 'call-102',
    caller: 'Daniel Okafor',
    topic: 'Move Thursday check-up',
    category: 'Booking',
    duration: '0:49',
    time: '09:28',
    outcome: 'Callback noted',
    summary: 'Requested reschedule from Thursday morning to Tuesday before 10:30 AM. Reception team notified to confirm exact time.',
    transcriptSnippet: [
      { speaker: 'Daniel Okafor', line: 'Tuesday morning would be ideal, ideally before 10:30.' },
      { speaker: 'VoiceFlow AI', line: 'I have recorded your preference and flagged reception to confirm.' },
    ],
  },
  {
    id: 'call-103',
    caller: 'Claire Moreau',
    topic: 'Oakridge Terrace viewing',
    category: 'Inquiry',
    duration: '0:50',
    time: '09:11',
    outcome: 'Resolved',
    summary: 'Confirmed Saturday open viewing window and indoor bicycle storage. Brochure request captured for listing agent.',
    transcriptSnippet: [
      { speaker: 'Claire Moreau', line: 'Does the apartment include bicycle storage?' },
      { speaker: 'VoiceFlow AI', line: 'Yes, residents have access to a shared indoor bicycle room.' },
    ],
  },
  {
    id: 'call-104',
    caller: 'Martin Alvarez',
    topic: 'Invoice question — account team',
    category: 'Handover',
    duration: '1:14',
    time: '08:54',
    outcome: 'Handover queued',
    summary: 'Caller requested clarification on a custom corporate billing schedule. Transferred context summary to office manager.',
    transcriptSnippet: [
      { speaker: 'Martin Alvarez', line: 'I need to adjust the billing address on our quarterly invoice.' },
      { speaker: 'VoiceFlow AI', line: 'I will pass your note directly to our accounts contact right away.' },
    ],
  },
  {
    id: 'call-105',
    caller: 'Priya Nair',
    topic: 'Parking & step-free entrance',
    category: 'FAQ',
    duration: '0:38',
    time: '08:37',
    outcome: 'Resolved',
    summary: 'Provided directions to the ground-level entrance and visitor parking bay directly across the courtyard.',
    transcriptSnippet: [
      { speaker: 'Priya Nair', line: 'Is there step-free access near the main entrance?' },
      { speaker: 'VoiceFlow AI', line: 'Yes, the courtyard side entrance is fully step-free.' },
    ],
  },
];

export const ILLUSTRATIVE_VOLUME_DATA = [
  { hour: '08:00', handled: 14, handover: 2 },
  { hour: '09:00', handled: 26, handover: 4 },
  { hour: '10:00', handled: 31, handover: 3 },
  { hour: '11:00', handled: 28, handover: 5 },
  { hour: '12:00', handled: 22, handover: 2 },
  { hour: '13:00', handled: 19, handover: 3 },
  { hour: '14:00', handled: 29, handover: 4 },
  { hour: '15:00', handled: 34, handover: 5 },
  { hour: '16:00', handled: 24, handover: 3 },
  { hour: '17:00', handled: 18, handover: 2 },
];

export interface IndustryItem {
  id: string;
  title: string;
  subtitle: string;
  image?: string;
  description: string;
  workflows: string[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'hospitality',
    title: 'Hospitality',
    subtitle: 'Hotels, serviced apartments & dining',
    image: HERO_MEDIA.hospitality,
    description: 'Let front-desk staff stay focused on guests standing in the lobby while routine calls about check-in times, parking, and dining requests are answered calmly.',
    workflows: [
      'Check-in, checkout, and late arrival notes',
      'Parking, directions, and accessibility guidance',
      'Amenity and dining enquiry handling',
      'Direct handover for guest-room issues',
    ],
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    subtitle: 'Clinics, dental & wellness practices',
    image: HERO_MEDIA.healthcare,
    description: 'Keep phone lines welcoming during busy clinic mornings. Answer practice hours and preparation FAQs while recording scheduling requests clearly.',
    workflows: [
      'Appointment and reschedule request capture',
      'Location, parking, and opening-hour questions',
      'Multilingual support for patients',
      'Structured handovers for urgent clinical calls',
    ],
  },
  {
    id: 'real-estate',
    title: 'Real Estate',
    subtitle: 'Agencies, leasing & property offices',
    image: HERO_MEDIA.realestate,
    description: 'Respond consistently when prospective buyers and tenants call between showings. Capture listing interest and viewing preferences cleanly.',
    workflows: [
      'Open-viewing times and listing FAQs',
      'Caller contact and preference capture',
      'Maintenance request intake notes',
      'Warm handovers to the relevant agent',
    ],
  },
  {
    id: 'education',
    title: 'Education',
    subtitle: 'Schools, academies & training centres',
    description: 'Answer everyday enquiries from parents, prospective students, and visitors about admissions calendars, campus access, and term schedules.',
    workflows: [
      'Term dates and admissions FAQs',
      'Campus visit inquiry coordination',
      'Multilingual parent communication',
      'Department call routing and summaries',
    ],
  },
  {
    id: 'professional-offices',
    title: 'Professional Offices',
    subtitle: 'Advisory, legal & consulting teams',
    description: 'Ensure clients hear a composed, attentive greeting even when consultants are in meetings, with structured call summaries ready afterwards.',
    workflows: [
      'Meeting scheduling preference capture',
      'Office directions and visitor check-in details',
      'Message taking with clear intent notes',
      'Direct escalation for existing client matters',
    ],
  },
  {
    id: 'customer-services',
    title: 'Customer-Facing Services',
    subtitle: 'Studios, repair & local businesses',
    description: 'Stop missing enquiries while hands are full serving customers on site. Keep service hours, locations, and booking requests organised in one place.',
    workflows: [
      'Service availability and hours guidance',
      'Booking request logging between appointments',
      'Consistent policy answers across every shift',
      'Quick review of missed-moment summaries',
    ],
  },
];

export interface BenefitItem {
  index: string;
  title: string;
  description: string;
}

export const BENEFITS: BenefitItem[] = [
  {
    index: '01',
    title: 'More consistent availability',
    description: 'Calls receive a calm, attentive response during busy desk windows, lunch hours, and after closing without relying on voicemail.',
  },
  {
    index: '02',
    title: 'Reduced repetitive workload',
    description: 'Routine questions about hours, parking, and policies are handled upfront so reception staff spend more time on complex guest needs.',
  },
  {
    index: '03',
    title: 'Faster customer responses',
    description: 'Callers get immediate clarity on everyday enquiries rather than waiting for a callback hours later.',
  },
  {
    index: '04',
    title: 'Organised communication',
    description: 'Every conversation produces a readable summary and transcript, replacing scattered sticky notes and incomplete voicemail clips.',
  },
  {
    index: '05',
    title: 'Better front-desk efficiency',
    description: 'When human judgement is genuinely needed, staff join the conversation already briefed on why the caller reached out.',
  },
];
