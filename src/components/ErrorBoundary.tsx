import { Component, type ErrorInfo, type ReactNode } from 'react';

interface State {
  error: Error | null;
}

/** A page that fails to load (e.g. a lost connection, or an old page after an update) shows a way to recover. */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Kept in the browser console for anyone investigating a problem. Nothing is sent anywhere.
    // eslint-disable-next-line no-console
    console.error(error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="container narrow page" role="alert">
        <header className="page-head">
          <p className="eyebrow">Something went wrong</p>
          <h1>This page could not be shown</h1>
          <p className="lead-small">
            Please check your internet connection and reload the page. Your answers are saved in this browser, so you
            will not lose them.
          </p>
        </header>
        <div className="actions-row">
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
            Reload the page
          </button>
          <a className="btn btn-ghost" href="./">
            Go to the home page
          </a>
        </div>
      </div>
    );
  }
}
