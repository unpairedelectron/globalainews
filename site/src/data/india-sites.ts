// Cities on the India AI map. A cloud is listed only where the provider itself puts GPUs in that
// city or region; a lab only where the lab (or the government) states its base. Positions are the
// city, never a building. Not a complete list: add a row only with an official source.
export type Site = { kind: 'cloud' | 'lab'; name: string; note: string; url: string };
export const SITES_CHECKED = '2026-12-22';
const AWS = 'https://aws.amazon.com/ec2/pricing/on-demand/';
const AZURE = 'https://azure.microsoft.com/en-in/pricing/details/virtual-machines/linux/';
const E2E = 'https://www.e2enetworks.com/gpu-cloud';
export const INDIA_CITIES: { city: string; lon: number; lat: number; label: [number, number, 'start' | 'middle' | 'end']; sites: Site[] }[] = [
  { city: 'Delhi NCR', lon: 77.2, lat: 28.6, label: [0, 17, 'middle'], sites: [
    { kind: 'cloud', name: 'E2E Networks', note: 'GPU cloud region', url: E2E },
  ] },
  { city: 'Mumbai', lon: 72.88, lat: 19.08, label: [-10, 4, 'end'], sites: [
    { kind: 'cloud', name: 'Yotta Shakti Cloud', note: 'H100 cluster at Panvel, Navi Mumbai', url: 'https://yotta.com/press-releases/yotta-receives-indias-first-ever-consignment-of-nvidia-h100-the-fastest-gpus-in-the-world-at-its-nm1-data-center-park/' },
    { kind: 'cloud', name: 'AWS', note: 'Mumbai region: H100, H200 and B200 listed', url: AWS },
    { kind: 'lab', name: 'BharatGen', note: 'Hosted at IIT Bombay', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2153187' },
  ] },
  { city: 'Pune', lon: 73.86, lat: 18.52, label: [10, 4, 'start'], sites: [
    { kind: 'cloud', name: 'Microsoft Azure', note: 'Central India region: H100 and A100 listed', url: AZURE },
    { kind: 'lab', name: 'C-DAC', note: 'Government research centre: AIRAWAT and PARAM Siddhi-AI supercomputers', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1926942' },
  ] },
  { city: 'Hyderabad', lon: 78.48, lat: 17.4, label: [-2, -9, 'start'], sites: [
    { kind: 'cloud', name: 'AWS', note: 'Hyderabad region: B200, B300 and L40S listed', url: AWS },
  ] },
  { city: 'Bengaluru', lon: 77.59, lat: 12.97, label: [-2.4, -10, 'middle'], sites: [
    { kind: 'lab', name: 'Sarvam AI', note: 'Head office', url: 'https://www.sarvam.ai/careers' },
    { kind: 'lab', name: 'Gnani.ai', note: 'Head office', url: 'https://www.gnani.ai/about-us' },
    { kind: 'lab', name: 'Soket AI', note: 'Head office', url: 'https://soket.ai/about' },
  ] },
  { city: 'Chennai', lon: 80.27, lat: 13.08, label: [10, 4, 'start'], sites: [
    { kind: 'cloud', name: 'E2E Networks', note: 'GPU cloud region', url: E2E },
    { kind: 'cloud', name: 'Microsoft Azure', note: 'South India region: A100 and GB200 listed', url: AZURE },
    { kind: 'lab', name: 'AI4Bharat', note: 'IIT Madras', url: 'https://ai4bharat.iitm.ac.in' },
  ] },
];
// The outline is equirectangular; this scale matches its known extremes (68.16°E, 37.08°N).
export const project = (lon: number, lat: number) => ({ x: (lon - 68.16) * 10.26, y: (37.08 - lat) * 11.065 });
