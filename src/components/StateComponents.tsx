import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  variant?: 'spinner' | 'skeleton' | 'dots';
  className?: string;
  text?: string;
}

export function LoadingState({ variant = 'spinner', className, text }: LoadingStateProps) {
  if (variant === 'spinner') {
    return (
      <div className={cn("flex flex-col items-center justify-center py-12", className)}>
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        {text && <p className="mt-4 text-muted-foreground">{text}</p>}
      </div>
    );
  }

  if (variant === 'dots') {
    return (
      <div className={cn("flex items-center justify-center gap-1 py-12", className)}>
        <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
        <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
        <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
      </div>
    );
  }

  if (variant === 'skeleton') {
    return (
      <div className={cn("w-full space-y-3", className)}>
         <div className="h-[200px] w-full bg-muted/20 animate-pulse rounded-xl" />
         <div className="space-y-2">
           <div className="h-4 w-[250px] bg-muted/20 animate-pulse rounded" />
           <div className="h-4 w-[200px] bg-muted/20 animate-pulse rounded" />
         </div>
      </div>
    );
  }

  return null;
}

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-12 text-center", className)}>
      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      {description && (
        <p className="text-muted-foreground mb-6 max-w-sm">{description}</p>
      )}
      {action}
    </div>
  );
}

interface ErrorStateProps {
  title?: string;
  description?: string;
  retry?: () => void;
  className?: string;
}

export function ErrorState({
  title = "Something went wrong",
  description = "We encountered an error. Please try again.",
  retry,
  className,
}: ErrorStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-12 text-center", className)}>
      <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
        <span className="text-3xl">⚠️</span>
      </div>
      <h3 className="text-lg font-semibold mb-2 text-destructive">{title}</h3>
      <p className="text-muted-foreground mb-6 max-w-sm">{description}</p>
      {retry && (
        <button
          onClick={retry}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
