import { DATASETS, toCsv, toJson } from '../../lib/datasets';

export function getStaticPaths() {
  return DATASETS.flatMap((d) => [{ params: { file: `${d.id}.json` } }, { params: { file: `${d.id}.csv` } }]);
}

export function GET({ params }: { params: { file: string } }) {
  const [id, ext] = [params.file.replace(/\.(json|csv)$/, ''), params.file.split('.').pop()];
  const d = DATASETS.find((x) => x.id === id)!;
  return ext === 'csv'
    ? new Response(toCsv(d), { headers: { 'Content-Type': 'text/csv; charset=utf-8' } })
    : new Response(JSON.stringify(toJson(d), null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
