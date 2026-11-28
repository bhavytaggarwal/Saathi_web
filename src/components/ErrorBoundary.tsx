import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FFF8EF] text-[#1F1A14] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#E7D9C6] rounded-2xl p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E8730C] mb-2">
              Recovery Notice
            </p>
            <h1 className="text-2xl font-bold mb-3">Saathi hit a temporary issue</h1>
            <p className="text-sm text-[#5A5046] mb-6 leading-relaxed">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-lg bg-[#0F5E5C] text-white font-semibold text-sm hover:bg-[#0A4644] transition-colors cursor-pointer"
            >
              Reload Saathi Platform
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
