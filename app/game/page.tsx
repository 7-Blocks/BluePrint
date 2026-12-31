import { ScopeBuilderGame } from "@/components/scope-builder/ScopeBuilderGame";

export default function GamePage() {
  return (
    <div className="min-h-screen bg-canvas">
      <ScopeBuilderGame isStandalone />
    </div>
  );
}
