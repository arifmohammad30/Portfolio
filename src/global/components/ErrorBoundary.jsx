import { Component } from 'react';

/**
 * Catches runtime and lazy-chunk loading errors so a failed section or
 * transient network hiccup degrades gracefully instead of blanking the app.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught an error:', error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback !== undefined) {
        return this.props.fallback;
      }

      return (
        <div className="error-fallback" role="alert">
          <h1>Something went wrong</h1>
          <p>Please reload the page to restore the portfolio experience.</p>
          <button
            type="button"
            className="error-reload-btn"
            onClick={() => window.location.reload()}
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
