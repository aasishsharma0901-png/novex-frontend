import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error("Unhandled UI error:", error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <main className="grid min-h-svh place-items-center bg-ink px-6 text-center text-paper">
        <div>
          <h1 className="font-display text-4xl font-bold uppercase md:text-6xl">
            Something went <span className="text-lime">wrong</span>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-mute">
            The page hit an unexpected problem. Reloading usually fixes it.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-10 inline-flex bg-lime px-8 py-4 text-sm font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-paper"
          >
            Reload page
          </button>
        </div>
      </main>
    );
  }
}