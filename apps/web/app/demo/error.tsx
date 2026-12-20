// free signals: https://194-242-56-10.sslip.io/m/gh
"use client";

import { WorkspaceError } from "@/components/builder/workspace-state";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return <WorkspaceError title="Demo state unavailable" retry={retry} />;
}
