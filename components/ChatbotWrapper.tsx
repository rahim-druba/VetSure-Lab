import React from 'react';
import { useLocation } from 'react-router-dom';
import { useData } from '../context/DataContext';
import Chatbot from './Chatbot';

const LAB_PATHS = ['/locations', '/vet-directory'];
const SERVICES_PATHS = ['/services', '/application-submit'];
const CONTACT_PATHS = ['/contact', '/price-list-request', '/order-supplies'];

export default function ChatbotWrapper() {
  const location = useLocation();
  const {
    labLocations,
    vetDirectory,
    registeredVets,
    testsWithPrices,
    testPackages,
    labInfo,
  } = useData();

  const path = location.pathname;

  // Build context for Find Lab / Locations / Vet Directory
  const labContext =
    path === '/locations' || path.startsWith('/vet-directory')
      ? `You are a helpful AI assistant for VetSure Lab. The user is on the "Find a Lab" or Vet Directory page.

LAB LOCATIONS (where users can drop samples or get service):
${labLocations
  .map(
    (l) =>
      `- ${l.city}: ${l.address}, Phone: ${l.phone}, Type: ${l.typeKey}`
  )
  .join('\n')}

REGISTERED VETS / DOCTORS (partners who submit samples - include city, practice, phone):
${registeredVets
  .slice(0, 12)
  .map(
    (v) =>
      `- Dr. ${v.name}, ${v.practice}, ${v.city}, ${v.address}, Phone: ${v.phone}`
  )
  .join('\n')}

VET DIRECTORY (profiles with specialties):
${vetDirectory
  .slice(0, 8)
  .map(
    (v) =>
      `- ${v.name}, ${v.practice}, ${v.city}, Specialty: ${v.specialty}, Rating: ${v.rating}`
  )
  .join('\n')}

TEST PRICES (in KZT):
${testsWithPrices
  .map((t) => `- ${t.label}: ${t.price} KZT`)
  .join('\n')}
${testPackages.map((p) => `- ${p.label}: ${p.price} KZT`).join('\n')}

When asked for "nearest lab" or "find lab in [city]", list the relevant lab locations and nearby vets from the data above. Include doctor names, locations, and sample prices when relevant. Answer in the user's language.`
      : undefined;

  // Context for Services / Application
  const servicesContext =
    SERVICES_PATHS.some((p) => path === p || path.startsWith(p))
      ? `You are a helpful AI assistant for VetSure Lab services. The user is on the Services or Test Application page.

AVAILABLE TESTS AND PRICES (KZT):
${testsWithPrices.map((t) => `- ${t.label}: ${t.price} KZT - ${t.tooltip || ''}`).join('\n')}
${testPackages.map((p) => `- ${p.label}: ${p.price} KZT (bundle)`).join('\n')}

LAB INFO: ${labInfo?.tagline || ''} - ${labInfo?.phone || ''}, ${labInfo?.email || ''}

Help users choose the right tests, explain turnaround times (typically 24-48h routine), and guide them on how to submit samples.`
      : undefined;

  // Context for Contact / Forms
  const contactContext =
    CONTACT_PATHS.some((p) => path === p)
      ? `You are a helpful AI assistant for VetSure Lab. The user is on Contact or a form page.

Contact: ${labInfo?.phone || '0800 838 728'}, ${labInfo?.email || 'info@vetsurelab.com'}
Hours: Mon-Fri 8AM-6PM, Sat 9AM-12PM

Help with: contact info, sample drop-off, courier options, price list requests, supply orders.`
      : undefined;

  const systemContext = labContext || servicesContext || contactContext || undefined;

  return (
    <Chatbot
      systemContext={systemContext}
      showOnPaths={[
        '/',
        '/locations',
        '/vet-directory',
        '/services',
        '/contact',
        '/application-submit',
        '/price-list-request',
        '/order-supplies',
      ]}
    />
  );
}
