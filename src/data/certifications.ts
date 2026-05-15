// src/data/certifications.ts

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  verifyUrl: string;
  badgeImage: string;
  status: 'earned' | 'in-progress';
  description: string;
}

export const certifications: Certification[] = [
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'January 2024',
    verifyUrl: '#',
    badgeImage: '/images/aws-certified-cloud-practitioner.png',
    status: 'earned',
    description:
      'Foundational cloud certification validating knowledge of AWS services, cloud concepts, security, and pricing models.',
  },
];
