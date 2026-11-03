import type { ReactNode } from "react";
import { PageHeader } from "./Blocks";

export function LegalPage({ title, crumb, children }: { title: string; crumb: string; children: ReactNode }) {
  return (
    <>
      <PageHeader crumbs={[{ label: "Home", to: "/" }, { label: crumb }]} eyebrow="Legal" title={title} />
      <div className="container-page max-w-3xl py-16">
        <div className="prose-clinic">{children}</div>
      </div>
    </>
  );
}
