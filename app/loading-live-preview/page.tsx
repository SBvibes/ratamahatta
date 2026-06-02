import RatamahattaLiveLoadingScene from "@/components/three/RatamahattaLiveLoadingScene";

export default async function LoadingLivePreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ debugDelay?: string | string[] }>;
}) {
  const resolvedSearchParams = await searchParams;
  const debugDelayValue = Array.isArray(resolvedSearchParams.debugDelay)
    ? resolvedSearchParams.debugDelay[0]
    : resolvedSearchParams.debugDelay;

  return <RatamahattaLiveLoadingScene debugDelay={debugDelayValue === "1"} />;
}
