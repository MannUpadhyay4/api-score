import { Check, GraduationCap, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from '@/components/ui/sidebar';

interface Step {
  id: string;
  title: string;
  shortTitle: string;
}

interface FormSidebarProps {
  steps: Step[];
  currentStep: number;
  onStepClick: (index: number) => void;
  academicYearFrom: number;
  academicYearTo: number;
}

export function FormSidebar({
  steps,
  currentStep,
  onStepClick,
  academicYearFrom,
  academicYearTo,
}: FormSidebarProps) {
  return (
    <Sidebar className="border-r border-border">
      <SidebarHeader className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-sm font-serif font-bold text-foreground truncate">
              Self Assessment
            </h1>
            <p className="text-xs text-muted-foreground truncate">
              JUIT Faculty
            </p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
          <FileText className="w-3 h-3" />
          <span>AY: {academicYearFrom} - {academicYearTo}</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground px-4 py-2">
            Form Sections
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {steps.map((step, index) => {
                const isCompleted = index < currentStep;
                const isCurrent = index === currentStep;
                const isPending = index > currentStep;

                return (
                  <SidebarMenuItem key={step.id}>
                    <SidebarMenuButton
                      onClick={() => onStepClick(index)}
                      className={cn(
                        "w-full justify-start gap-3 px-4 py-2.5 transition-all",
                        isCurrent && "bg-primary/10 text-primary font-medium",
                        isCompleted && "text-success",
                        isPending && "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <span
                        className={cn(
                          "flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold flex-shrink-0 transition-all",
                          isCurrent && "bg-primary text-primary-foreground",
                          isCompleted && "bg-success text-success-foreground",
                          isPending && "bg-muted text-muted-foreground"
                        )}
                      >
                        {isCompleted ? <Check className="w-3.5 h-3.5" /> : index + 1}
                      </span>
                      <span className="truncate text-sm">{step.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-border">
        <div className="text-xs text-muted-foreground text-center">
          <p className="font-medium">JUIT Waknaghat</p>
          <p className="mt-0.5">Annual Assessment</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
