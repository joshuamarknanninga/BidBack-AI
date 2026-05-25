export default function StatCard({ label, value, accent = 'blue' }) {
  return <article className={`card stat ${accent}`}><h4>{label}</h4><p>{value}</p></article>;
}
