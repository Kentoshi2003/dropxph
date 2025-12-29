
import React, { Component, ErrorInfo, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCcw, AlertTriangle } from "lucide-react";

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background text-foreground text-center">
          <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-6 animate-bounce">
            <AlertTriangle className="h-8 w-8 text-destructive" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-3">Something went wrong</h1>
          <p className="text-muted-foreground mb-8 max-w-sm">
            We apologize for the inconvenience. The application encountered an unexpected error.
          </p>
          <div className="flex gap-4">
            <Button 
              onClick={() => window.location.reload()} 
              variant="default"
              size="lg"
            >
              <RefreshCcw className="mr-2 h-4 w-4" />
              Reload Page
            </Button>
            <Button 
              onClick={() => window.location.href = '/'} 
              variant="outline"
              size="lg"
            >
              Go Home
            </Button>
          </div>
          {process.env.NODE_ENV === 'development' && this.state.error && (
            <div className="mt-8 p-4 bg-muted rounded-lg max-w-2xl w-full text-left overflow-auto max-h-[300px]">
              <p className="font-mono text-xs text-destructive">{this.state.error.toString()}</p>
            </div>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}
