import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

const RELOAD_FLAG = "mmtravel-chunk-reloaded";

function isChunkError(error: unknown): boolean {
  const msg = error instanceof Error ? error.message : String(error ?? "");
  return (
    /Failed to fetch dynamically imported module/i.test(msg) ||
    /Importing a module script failed/i.test(msg) ||
    /ChunkLoadError/i.test(msg) ||
    /Loading chunk .* failed/i.test(msg)
  );
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    if (typeof window !== "undefined" && isChunkError(error)) {
      const alreadyReloaded = sessionStorage.getItem(RELOAD_FLAG);
      if (!alreadyReloaded) {
        sessionStorage.setItem(RELOAD_FLAG, "1");
        window.location.reload();
        return;
      }
    }
  }

  handleReload = () => {
    try {
      sessionStorage.removeItem(RELOAD_FLAG);
    } catch {
      /* ignore */
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      const isKa =
        typeof document !== "undefined" &&
        document.documentElement.lang === "ka";
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-24 text-center">
          <p className="eyebrow mb-2">MM Travel Georgia</p>
          <h1 className="font-serif text-2xl text-foreground sm:text-3xl">
            {isKa ? "გვერდი განახლდა" : "Page update needed"}
          </h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            {isKa
              ? "საიტზე ახალი ვერსია აიტვირთა. გასახსნელად დააჭირეთ განახლებას."
              : "A newer version of the site was just published. Tap reload to continue."}
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-gold px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-gold/90"
          >
            {isKa ? "გვერდის განახლება" : "Reload page"}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
