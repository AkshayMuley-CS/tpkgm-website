import { createClient } from 'next-sanity';
import { siteContent } from './siteContent';

// Placeholder configuration for Sanity
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'placeholder_project_id';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2023-01-01';

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
});

// A placeholder dynamic fetcher that behaves like a real CMS fetch
export async function sanityFetch<QueryResponse>({
  query,
  qParams = {},
  tags,
}: {
  query: string;
  qParams?: any;
  tags?: string[];
}): Promise<QueryResponse> {
  // Mock catching Sanity queries and returning static data
  if (query.includes('home')) return siteContent.home as any;
  if (query.includes('about')) return siteContent.about as any;
  if (query.includes('services')) return siteContent.servicesPage as any;
  if (query.includes('infrastructure')) return siteContent.infrastructure as any;
  if (query.includes('contact')) return {
    address: 'T P Katruwar Ginning & Pressing Factory\nManwath, Maharashtra, India',
    phone: '+91 XXXXX XXXXX',
    email: 'info@tpkatruwar.com'
  } as any;
  if (query.includes('products')) {
    // Return sample products until Sanity has them
    return [
      { name: 'Cotton Bales', description: 'Premium quality processed cotton bales.', image: siteContent.servicesPage.pressing.image },
      { name: 'Cotton Seed (Binola)', description: 'High-quality cotton seeds for oil extraction.', image: siteContent.servicesPage.ginning.image },
      { name: 'Pulses', description: 'Locally procured premium quality pulses.', image: siteContent.servicesPage.procurement.image }
    ] as any;
  }
  
  return {} as QueryResponse;
}
