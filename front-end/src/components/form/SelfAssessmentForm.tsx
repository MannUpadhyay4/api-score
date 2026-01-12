import { useCallback } from 'react';
import { useFormData } from '@/hooks/useFormData';
import { FormSidebar } from './FormSidebar';
import { APIScoreCard } from './APIScoreCard';
import { FormNavigation } from './FormNavigation';
import { PersonalInfoSection } from './sections/PersonalInfoSection';
import { CoursesSection } from './sections/CoursesSection';
import { TeachingSection } from './sections/TeachingSection';
import { ContributionsSection } from './sections/ContributionsSection';
import { ResearchPapersSection } from './sections/ResearchPapersSection';
import { ResearchGuidanceSection } from './sections/ResearchGuidanceSection';
import { MembershipsSection } from './sections/MembershipsSection';
import { SummarySection } from './sections/SummarySection';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { toast } from 'sonner';
import { Menu } from 'lucide-react';
import { ReviewSidebar } from './ReviewSidebar';
import { useAuthStore } from '@/store/auth';

const FORM_STEPS = [
  { id: 'personal', title: 'Personal Information', shortTitle: 'Personal' },
  { id: 'courses', title: 'Orientation/Refresher Courses', shortTitle: 'Courses' },
  { id: 'teaching-odd', title: 'Teaching (Odd Semester)', shortTitle: 'Teaching Odd' },
  { id: 'teaching-even', title: 'Teaching (Even Semester)', shortTitle: 'Teaching Even' },
  { id: 'student-activities', title: 'Student Activities', shortTitle: 'Students' },
  { id: 'departmental', title: 'Departmental Activities', shortTitle: 'Dept.' },
  { id: 'institute', title: 'Institute Activities', shortTitle: 'Institute' },
  { id: 'research-papers', title: 'Research Papers', shortTitle: 'Papers' },
  { id: 'research-guidance', title: 'Research Guidance', shortTitle: 'Guidance' },
  { id: 'memberships', title: 'Professional Memberships', shortTitle: 'Memberships' },
  { id: 'summary', title: 'Summary & Review', shortTitle: 'Summary' },
];

export function SelfAssessmentForm({ reviewMode = false }: { reviewMode?: boolean }) {
  const {
    formData,
    updateFormData,
    currentStep,
    setCurrentStep,
    calculateAPIScores,
    resetForm,
  } = useFormData({ reviewMode });
  
  const role = useAuthStore((state) => state.role);

  const scores = calculateAPIScores();

  const handleNext = useCallback(() => {
    if (currentStep < FORM_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentStep, setCurrentStep]);

  const handlePrevious = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentStep, setCurrentStep]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleJsonDownload = useCallback(() => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(formData, null, 2)
    )}`;
    const link = document.createElement("a");
    link.href = jsonString;
    const academicYear = formData.academicYear;
    const fileName = `self-assessment-${formData.personalInfo.name}-${academicYear.from}-${academicYear.to}.json`;
    link.download = fileName.replace(/ /g, '_');
    link.click();
    toast.success('Form data downloaded as JSON');
  }, [formData]);

  const handleReset = useCallback(() => {
    resetForm();
    toast.success('Form has been reset');
  }, [resetForm]);

  const renderCurrentSection = () => {
    switch (FORM_STEPS[currentStep].id) {
      case 'personal':
        return (
          <PersonalInfoSection
            data={formData.personalInfo}
            academicYear={formData.academicYear}
            onChange={(data) => updateFormData('personalInfo', data)}
            onAcademicYearChange={(year) => updateFormData('academicYear', year)}
            reviewMode={reviewMode}
          />
        );
      case 'courses':
        return (
          <CoursesSection
            courses={formData.courses}
            onChange={(courses) => updateFormData('courses', courses)}
            reviewMode={reviewMode}
          />
        );
      case 'teaching-odd':
        return (
          <TeachingSection
            title="Lectures/Tutorials/Practicals (Odd Semester: July - Dec)"
            semester="odd"
            classes={formData.teachingOddSemester}
            onChange={(classes) => updateFormData('teachingOddSemester', classes)}
            reviewMode={reviewMode}
          />
        );
      case 'teaching-even':
        return (
          <TeachingSection
            title="Lectures/Tutorials/Practicals (Even Semester: Jan - June)"
            semester="even"
            classes={formData.teachingEvenSemester}
            onChange={(classes) => updateFormData('teachingEvenSemester', classes)}
            reviewMode={reviewMode}
          />
        );
      case 'student-activities':
        return (
          <ContributionsSection
            type="student"
            activities={formData.studentActivities}
            onChange={(activities) => updateFormData('studentActivities', activities)}
            reviewMode={reviewMode}
          />
        );
      case 'departmental':
        return (
          <ContributionsSection
            type="departmental"
            activities={formData.departmentalActivities}
            onChange={(activities) => updateFormData('departmentalActivities', activities)}
            reviewMode={reviewMode}
          />
        );
      case 'institute':
        return (
          <ContributionsSection
            type="institute"
            activities={formData.instituteActivities}
            onChange={(activities) => updateFormData('instituteActivities', activities)}
            reviewMode={reviewMode}
          />
        );
      case 'research-papers':
        return (
          <ResearchPapersSection
            papers={formData.researchPapers}
            onChange={(papers) => updateFormData('researchPapers', papers)}
            reviewMode={reviewMode}
          />
        );
      case 'research-guidance':
        return (
          <ResearchGuidanceSection
            guidance={formData.researchGuidance}
            onChange={(guidance) => updateFormData('researchGuidance', guidance)}
            reviewMode={reviewMode}
          />
        );
      case 'memberships':
        return (
          <MembershipsSection
            memberships={formData.professionalMemberships}
            onChange={(memberships) => updateFormData('professionalMemberships', memberships)}
            reviewMode={reviewMode}
          />
        );
      case 'summary':
        return (
          <SummarySection
            formData={formData}
            scores={scores}
            onOtherInfoChange={(value) => updateFormData('otherInformation', value)}
            onEnclosuresChange={(value) => updateFormData('enclosures', value)}
            onPrint={handlePrint}
            onJsonDownload={handleJsonDownload}
            reviewMode={reviewMode}
          />
        );
      default:
        return null;
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <FormSidebar
          steps={FORM_STEPS}
          currentStep={currentStep}
          onStepClick={setCurrentStep}
          academicYearFrom={formData.academicYear.from}
          academicYearTo={formData.academicYear.to}
        />

        <div className="flex-1 flex flex-col min-h-screen">
          {/* Header with sidebar trigger */}
          <header className="h-14 flex items-center gap-4 border-b border-border px-4 bg-card no-print">
            <SidebarTrigger className="lg:hidden">
              <Menu className="w-5 h-5" />
            </SidebarTrigger>
            <div className="flex-1">
              <h2 className="font-serif font-semibold text-foreground">
                {FORM_STEPS[currentStep].title}
              </h2>
              <p className="text-xs text-muted-foreground">
                Step {currentStep + 1} of {FORM_STEPS.length}
              </p>
            </div>
          </header>

          <main className="flex-1 overflow-auto p-4 md:p-8">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Main Form Content */}
                <div className="xl:col-span-2">
                  {renderCurrentSection()}

                  <AlertDialog>
                    <FormNavigation
                      currentStep={currentStep}
                      totalSteps={FORM_STEPS.length}
                      onPrevious={handlePrevious}
                      onNext={handleNext}
                      onPrint={handlePrint}
                      onReset={() => {}}
                    />
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive no-print hidden"
                      >
                        Reset Form
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Reset Form?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will clear all entered data. This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleReset}>
                          Reset
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>

                {/* Sidebar with API Score Card */}
                <div className="xl:col-span-1 no-print">
                  {reviewMode ? (
                    <ReviewSidebar
                      scores={scores}
                      onApprove={() => console.log('Approved')}
                      onReject={() => console.log('Rejected')}
                      onFinalCommentsChange={(comments) => console.log(comments)}
                      finalComments=""
                    />
                  ) : (
                    <APIScoreCard scores={scores} />
                  )}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

