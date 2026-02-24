import { Button } from "@/components/ui/button";

export function App() {
  return (
    <div className="flex h-dvh flex-col items-center justify-center gap-y-4">
      <h1 className="text-3xl font-bold">Senovate UI</h1>
      <p className="text-lg">
        A component library built with React, TypeScript, and Tailwind CSS
      </p>
      <Button>Click me</Button>
    </div>
  );
}
