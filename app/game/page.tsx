import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ScopeBuilderGame } from "@/components/scope-builder/ScopeBuilderGame";

export default function GamePage() {
  return (
    <div className="relative min-h-screen bg-canvas">
      <div className="fixed top-4 left-4 z-50">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-surface-1/90 backdrop-blur-md border border-hairline px-4 py-2 text-sm font-medium text-ink hover:bg-surface-2 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
      </div>
      <ScopeBuilderGame />
    </div>
  );
}
