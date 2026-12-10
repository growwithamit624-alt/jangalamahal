import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F8FA] flex items-center justify-center px-6 py-16">
          <div className="max-w-lg w-full bg-white border border-neutral-200 rounded-xl p-8 text-center">
            <div className="w-12 h-12 rounded-lg bg-[#F59E0B]/15 text-[#17191D] flex items-center justify-center mx-auto mb-5">
              <AlertTriangle className="w-6 h-6 text-[#D97706]" aria-hidden="true" />
            </div>
            <h1 className="text-xl font-semibold text-[#17191D] mb-2">
              Something went wrong
            </h1>
            <p className="text-sm text-[#6B7280] leading-relaxed mb-6">
              We encountered an unexpected error while loading this view. You can safely return
              to the homepage and try again.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#17191D] bg-[#F59E0B] hover:bg-[#D97706] rounded-lg transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Return to Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
