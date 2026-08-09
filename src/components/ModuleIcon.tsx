import * as Icons from "lucide-react";
import type { LucideProps } from "lucide-react";

export function ModuleIcon({ name, ...props }: { name: string } & LucideProps) {
  const registry = Icons as unknown as Record<string, React.ComponentType<LucideProps>>;
  const Cmp = registry[name] ?? Icons.Circle;
  return <Cmp {...props} />;
}
