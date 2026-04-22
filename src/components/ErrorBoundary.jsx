import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('Scene error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback" role="alert">
          <div className="error-card">
            <span className="eyebrow">503 / SCENE</span>
            <h2>The bar is closed for a minute.</h2>
            <p>A render error took the lights out. Reloading usually brings them back up.</p>
            <button className="btn btn-primary" onClick={() => window.location.reload()}>
              Reload the bar
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}