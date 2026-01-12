import { GraduationCap, FileText } from 'lucide-react';

interface FormHeaderProps {
  academicYearFrom: number;
  academicYearTo: number;
}

export function FormHeader({ academicYearFrom, academicYearTo }: FormHeaderProps) {
  return (
    <header className="bg-primary text-primary-foreground py-6 px-4 md:px-8 no-print">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-serif font-bold">
              Annual Self Assessment - Faculty
            </h1>
            <p className="text-primary-foreground/80 text-sm md:text-base mt-1">
              Jaypee University of Information Technology, Waknaghat
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-primary-foreground/90">
          <FileText className="w-4 h-4" />
          <span className="text-sm">
            Academic Year: {academicYearFrom} - {academicYearTo}
          </span>
        </div>
      </div>
    </header>
  );
}
