import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  override componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Application ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#09090B] text-[#E4E4E7] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-[#111216] border border-[#0E5A6A]/70 p-7 text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#0E5A6A]/35 border border-[#7DD3FC]/45 flex items-center justify-center mx-auto text-[#7DD3FC]">
              <AlertTriangle className="w-6 h-6" aria-hidden="true" />
            </div>
            <h1 className="font-display text-xl font-bold text-white">
              Something went wrong
            </h1>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              We hit an unexpected issue while loading this section. Reload to continue browsing Chapel Hill Art Cyber Cafe &amp; Gaming.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0E5A6A] hover:bg-[#137A8C] text-white border border-[#7DD3FC]/45 text-sm font-semibold min-h-[44px]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reload Page</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
