import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Step {
  id: string;
  title: string;
  shortTitle: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
  onStepClick: (index: number) => void;
}

export function StepIndicator({ steps, currentStep, onStepClick }: StepIndicatorProps) {
  return (
    <nav className="bg-card border-b border-border py-4 px-4 overflow-x-auto no-print">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 min-w-max">
          {steps.map((step, index) => {
            const isCompleted = index < currentStep;
            const isCurrent = index === currentStep;
            const isPending = index > currentStep;

            return (
              <button
                key={step.id}
                onClick={() => onStepClick(index)}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm",
                  "hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring",
                  isCurrent && "bg-primary/10 text-primary font-medium",
                  isCompleted && "text-success",
                  isPending && "text-muted-foreground"
                )}
              >
                <span
                  className={cn(
                    "step-indicator flex-shrink-0",
                    isCurrent && "step-indicator-active",
                    isCompleted && "step-indicator-completed",
                    isPending && "step-indicator-pending"
                  )}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : index + 1}
                </span>
                <span className="hidden md:inline whitespace-nowrap">
                  {step.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
