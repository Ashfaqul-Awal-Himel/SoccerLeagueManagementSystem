export default function GlassPanel({ title, value }) {
return (
<div className="glass-card text-white">
<h2 className="text-lg font-semibold">{title}</h2>
<p className="text-3xl font-bold">{value}</p>
</div>
);
}