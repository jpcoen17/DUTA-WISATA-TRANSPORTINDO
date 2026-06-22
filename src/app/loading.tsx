import { LogoMark } from "@/components/shared/logo";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950">
      <div className="animate-pulse">
        <LogoMark className="h-16 w-16" />
      </div>
    </div>
  );
}
