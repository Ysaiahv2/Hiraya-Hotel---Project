import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Hiraya UI crashed:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-cream px-6 text-center">
          <div>
            <p className="eyebrow mb-4">Unexpected error</p>
            <h1 className="font-display text-5xl text-burgundy mb-4">Something interrupted your stay</h1>
            <button className="btn-primary" onClick={() => window.location.assign("/")}>
              Reload Hiraya
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
