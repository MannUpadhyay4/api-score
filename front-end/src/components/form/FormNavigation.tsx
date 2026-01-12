import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Printer } from 'lucide-react';

interface FormNavigationProps {
  currentStep: number;
  totalSteps: number;
  onPrevious: () => void;
  onNext: () => void;
  onPrint: () => void;
  onReset: () => void;
  isReadOnly?: boolean;
}

export function FormNavigation({
  currentStep,
  totalSteps,
  onPrevious,
  onNext,
  onPrint,
  onReset,
  isReadOnly = false,
}: FormNavigationProps) {
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  return (
    <div className="mt-8 pt-6 border-t border-border flex justify-between items-center no-print">
      <div>
        {!isReadOnly && (
          <Button variant="ghost" onClick={onReset} className="text-destructive hover:text-destructive">
            Reset
          </Button>
        )}
      </div>
      <div className="flex gap-2">
        <Button variant="outline" onClick={onPrevious} disabled={isFirstStep}>
          <ChevronLeft className="w-4 h-4 mr-2" />
          Previous
        </Button>
        
        {isLastStep ? (
          <Button onClick={onPrint}>
            <Printer className="w-4 h-4 mr-2" />
            Print/Submit
          </Button>
        ) : (
          <Button onClick={onNext}>
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
}
