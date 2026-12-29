import { PublicReelView } from "@/components/PublicReelView";

export default async function PublicReelPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  return <PublicReelView routeHandle={handle} />;
}
