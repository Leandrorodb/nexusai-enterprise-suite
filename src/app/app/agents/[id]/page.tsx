import AgentBuilder from "@/pages/app/AgentBuilder";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return <AgentBuilder agentId={resolvedParams.id} />;
}
