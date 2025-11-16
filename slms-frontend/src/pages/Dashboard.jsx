import GlassPanel from "../components/GlassPanel";


export default function Dashboard() {
return (
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    <GlassPanel title="Total Clubs This Season" value={1170} />
    <GlassPanel title="Total Players" value={1520} />
    <GlassPanel title="Transfers This Season" value={2114} />
</div>
);
}