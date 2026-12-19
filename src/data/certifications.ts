import { EDUCATION } from './experience';

export interface CertificationEntry {
  name: string;
  issuer: string;
  year?: string;
  verifyUrl?: string;
}

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    name: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
  },
  {
    name: 'MongoDB Certified Developer',
    issuer: 'MongoDB',
  },
  {
    name: 'Cisco Certification',
    issuer: 'Cisco',
  },
  {
    name: 'ISO 27001 Certification',
    issuer: 'ISO',
  },
  {
    name: 'Azure Certification',
    issuer: 'Microsoft',
  },
];

export const CERTIFICATIONS_NOTE = {
  title: 'Certifications',
  description:
    'Credentials listed per Wassim Nasr’s current curriculum vitae.',
  entries: CERTIFICATIONS,
};

export { EDUCATION };
