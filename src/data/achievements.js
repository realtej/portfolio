export const ACHIEVEMENT_CATEGORIES = ['All', 'Certificate', 'Academic', 'Competition', 'Open Source'];

/**
 * Add your certificates and achievements here.
 * Place certificate images or PDFs in `public/images/certificates/` and reference them via `fileUrl`.
 */
export const ACHIEVEMENTS = [
  {
    id: 'cert-placeholder-1',
    title: 'Certificate Slot — Backend / Full-Stack',
    issuer: 'Issuer Name (e.g. Coursera / Udemy / NPTEL)',
    date: 'Pending Upload',
    category: 'Certificate',
    credentialId: 'Add Credential ID',
    summary:
      'Ready-to-fill slot for your next verified technical certificate. Drop the certificate image or PDF into public/images/certificates/ and update this entry in src/data/achievements.js.',
    fileUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'cert-placeholder-2',
    title: 'Certificate Slot — AI / Python / Cloud',
    issuer: 'Issuer Name',
    date: 'Pending Upload',
    category: 'Certificate',
    credentialId: 'Add Credential ID',
    summary:
      'Reserved slot for AI, Machine Learning, or Python coursework certifications.',
    fileUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'academic-polytechnic',
    title: 'Diploma in Computer Engineering (2024–2027)',
    issuer: "JSPM's Jayawantrao Sawant Polytechnic, Pune",
    date: 'In Progress',
    category: 'Academic',
    credentialId: 'Computer Engineering',
    summary:
      'Pursuing formal computer engineering education while building real-world software and hardware systems alongside coursework.',
    fileUrl: null,
    isPlaceholder: false,
  },
];
