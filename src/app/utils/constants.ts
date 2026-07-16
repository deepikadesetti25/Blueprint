export interface ViolationCoordinates {
  x: number;
  y: number;
  r: number;
}

export interface Violation {
  id: string;
  codeSection: string;
  title: string;
  description: string;
  severity: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'Resolved' | 'Disputed';
  location: string;
  recommendation: string;
  coordinates: ViolationCoordinates;
}

export interface Report {
  id: string;
  name: string;
  uploadDate: string;
  status: 'Completed' | 'Auditing';
  complianceScore: number;
  fileSize: string;
  totalViolations: number;
  codeStandard: string;
  violations: Violation[];
}

export const SEVERITY_COLORS = {
  High: {
    bg: 'bg-red-100',
    text: 'text-red-800',
    border: 'border-red-200',
    hex: '#EF4444',
  },
  Medium: {
    bg: 'bg-amber-100',
    text: 'text-amber-800',
    border: 'border-amber-200',
    hex: '#F59E0B',
  },
  Low: {
    bg: 'bg-blue-100',
    text: 'text-blue-800',
    border: 'border-blue-200',
    hex: '#3B82F6',
  },
};

export const CODE_STANDARDS = [
  { value: 'IBC-2024', label: 'International Building Code (IBC 2024)' },
  { value: 'NFPA-101', label: 'Life Safety Code (NFPA 101)' },
  { value: 'ADA-2010', label: 'ADA Standards for Accessible Design' },
  { value: 'NEC-2023', label: 'National Electrical Code (NEC 2023)' },
];

export const MOCK_REPORTS: Report[] = [
  {
    id: 'rep-101',
    name: 'Apex Commercial Plaza - Floor Plan Level 2.pdf',
    uploadDate: '2026-07-14T10:15:30Z',
    status: 'Completed',
    complianceScore: 82,
    fileSize: '4.8 MB',
    totalViolations: 6,
    codeStandard: 'IBC-2024',
    violations: [
      {
        id: 'viol-1',
        codeSection: 'IBC Section 1011.5.2',
        title: 'Stair riser height exceeds maximum limit',
        description: 'The riser height for Stairway B exceeds the maximum allowed height of 7 inches. Recorded riser height is 7.25 inches.',
        severity: 'High',
        status: 'Open',
        location: 'Stairwell B, Grid B-4',
        recommendation: 'Reconstruct risers to not exceed 7 inches, or provide code-compliant variance documentation.',
        coordinates: { x: 380, y: 150, r: 25 },
      },
      {
        id: 'viol-2',
        codeSection: 'IBC Section 1008.1.1.1',
        title: 'Emergency exit corridor width below minimum',
        description: 'The width of the egress corridor leading to Exit A is 40 inches. Minimum required egress width for this occupancy load is 44 inches.',
        severity: 'High',
        status: 'Open',
        location: 'East Corridor, Grid C-2',
        recommendation: 'Increase width of the corridor by relocating the partition wall to achieve at least 44 inches clear width.',
        coordinates: { x: 620, y: 220, r: 35 },
      },
      {
        id: 'viol-3',
        codeSection: 'ADA Section 404.2.4',
        title: 'Door maneuvering clearance violation',
        description: 'Restroom door D-204 fails to meet the 18-inch pull side latch clearance requirement. Clear space measured is 12 inches.',
        severity: 'Medium',
        status: 'Open',
        location: 'Executive Suite Toilet, Grid A-3',
        recommendation: 'Adjust door position or frame alignment to allow minimum 18 inches of clearance on the pull side.',
        coordinates: { x: 220, y: 310, r: 20 },
      },
      {
        id: 'viol-4',
        codeSection: 'IBC Section 1015.3',
        title: 'Guardrail height insufficient',
        description: 'Balcony guardrail height measures 38 inches. Minimum guardrail height for occupancy group B is 42 inches.',
        severity: 'Medium',
        status: 'Resolved',
        location: 'Mezzanine Balcony, Grid D-6',
        recommendation: 'Increase the height of guardrail posts and railing to meet the 42-inch minimum requirement.',
        coordinates: { x: 740, y: 410, r: 30 },
      },
      {
        id: 'viol-5',
        codeSection: 'IBC Section 1006.3',
        title: 'Emergency illumination levels insufficient',
        description: 'Emergency egress lighting calculations show less than 1 foot-candle average along floor path near room 208.',
        severity: 'Low',
        status: 'Open',
        location: 'North Hallway, Grid B-1',
        recommendation: 'Relocate or add emergency backup lighting fixtures to satisfy 1 foot-candle minimum path illumination.',
        coordinates: { x: 180, y: 110, r: 18 },
      },
      {
        id: 'viol-6',
        codeSection: 'IBC Section 907.5.2.3.1',
        title: 'Strobe light visibility conflict',
        description: 'Visual alarm strobe in Conference Room A is located 75 inches above finish floor. Code requires range between 80 to 96 inches.',
        severity: 'Low',
        status: 'Resolved',
        location: 'Conference Room 2A, Grid C-5',
        recommendation: 'Relocate visual notification appliance to mounting height of 80 inches above finished floor.',
        coordinates: { x: 510, y: 360, r: 22 },
      },
    ],
  },
  {
    id: 'rep-102',
    name: 'Metropolitan Hospital Tower - Mechanical Plan.pdf',
    uploadDate: '2026-07-12T14:40:00Z',
    status: 'Completed',
    complianceScore: 91,
    fileSize: '12.4 MB',
    totalViolations: 3,
    codeStandard: 'NFPA-101',
    violations: [
      {
        id: 'viol-201',
        codeSection: 'NFPA 101 Section 8.3.3.1',
        title: 'Incorrect fire door rating in 2hr shaft',
        description: 'The fire rating of door opening D-04 in the elevator shaft wall is indicated as 60-minutes. A 2-hour shaft requires a 90-minute fire door rating.',
        severity: 'High',
        status: 'Open',
        location: 'Elevator Shaft Core, Grid C-3',
        recommendation: 'Specify a UL listed door and frame assembly with minimum 90-minute fire protection rating.',
        coordinates: { x: 450, y: 250, r: 25 },
      },
      {
        id: 'viol-202',
        codeSection: 'NFPA 101 Section 9.6.2.10.1',
        title: 'Smoke detector spacing exceeds layout limit',
        description: 'Smoke detectors SD-14 and SD-15 are spaced 36 feet apart. Maximum allowed coverage spacing under smooth ceiling is 30 feet.',
        severity: 'Medium',
        status: 'Open',
        location: 'West Wing Corridor, Grid A-4',
        recommendation: 'Install an additional smoke detector along the hallway to reduce interval spacing below 30 feet.',
        coordinates: { x: 300, y: 190, r: 20 },
      },
      {
        id: 'viol-203',
        codeSection: 'NFPA 101 Section 7.2.1.5',
        title: 'Exit access hardware not latching',
        description: 'Keypad lock specified for double egress door D-109 restricts free egress. Locks must allow direct passage without key or tool.',
        severity: 'High',
        status: 'Open',
        location: 'ICU Egress Doors, Grid B-2',
        recommendation: 'Ensure panic hardware or fail-safe electromagnetic locks with motion sensor release are used.',
        coordinates: { x: 550, y: 120, r: 30 },
      },
    ],
  },
  {
    id: 'rep-103',
    name: 'Southwest Logistics Center - Site Layout.pdf',
    uploadDate: '2026-07-10T08:30:15Z',
    status: 'Completed',
    complianceScore: 78,
    fileSize: '8.1 MB',
    totalViolations: 8,
    codeStandard: 'ADA-2010',
    violations: [
      {
        id: 'viol-301',
        codeSection: 'ADA Section 502.2',
        title: 'Accessible parking aisle width too narrow',
        description: 'The access aisle for the accessible van space measures 4.5 feet. Van spaces require minimum 5-foot access aisle.',
        severity: 'High',
        status: 'Open',
        location: 'Parking Area East, Grid A-1',
        recommendation: 'Repaint layout stripes to extend access aisle width to meet the minimum 5-foot (or 8-foot for shared) requirement.',
        coordinates: { x: 150, y: 420, r: 35 },
      },
      {
        id: 'viol-302',
        codeSection: 'ADA Section 405.2',
        title: 'Ramp slope exceeds 1:12 maximum ratio',
        description: 'The entrance access ramp shows a slope of 1:10 (10%). ADA limits running slope of ramp runs to a maximum of 1:12 (8.33%).',
        severity: 'High',
        status: 'Open',
        location: 'Main Entry Plaza, Grid B-2',
        recommendation: 'Redesign entry ramp run to increase length and decrease slope to maximum 1:12.',
        coordinates: { x: 340, y: 390, r: 40 },
      },
    ],
  },
  {
    id: 'rep-104',
    name: 'Downtown Mixed-Use Residence - Level 4.pdf',
    uploadDate: '2026-07-14T14:10:00Z',
    status: 'Auditing',
    complianceScore: 0,
    fileSize: '6.2 MB',
    totalViolations: 0,
    codeStandard: 'IBC-2024',
    violations: [],
  },
];

export const MOCK_CHAT_HISTORY = [
  { sender: 'ai', text: 'Hello! I am your AI Building Code Assistant. I have audited your blueprint "Apex Commercial Plaza - Floor Plan Level 2.pdf". Ask me any questions about the 6 violations identified or building code compliance guidelines.' },
  { sender: 'user', text: 'Why did Stairway B fail Section 1011.5.2?' },
  { sender: 'ai', text: 'Stairway B failed Section 1011.5.2 because the measured riser height was 7.25 inches. According to IBC 2024 Section 1011.5.2, riser heights must be a minimum of 4 inches and a maximum of 7 inches. The 7.25-inch risers represent a tripping hazard and must be reduced.' },
];
