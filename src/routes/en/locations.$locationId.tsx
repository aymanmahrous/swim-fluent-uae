import { createFileRoute } from "@tanstack/react-router";
import { branchHead, loadBranch } from "../../lib/branch-seo";
import { LocalLocationPage } from "../../components/local-location-page";

export const Route = createFileRoute("/en/locations/$locationId")({
  loader: ({ params }) => loadBranch(params.locationId, "en"),
  head: ({ loaderData }) => branchHead(loaderData),
  component: BranchPage,
});

function BranchPage() {
  return <LocalLocationPage {...Route.useLoaderData()} />;
}
