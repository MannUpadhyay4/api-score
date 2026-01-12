import { useFormData } from '@/hooks/useFormData';
import { PersonalInfoSection } from '@/components/form/sections/PersonalInfoSection';
import { CoursesSection } from '@/components/form/sections/CoursesSection';
import { TeachingSection } from '@/components/form/sections/TeachingSection';
import { ContributionsSection } from '@/components/form/sections/ContributionsSection';
import { ResearchPapersSection } from '@/components/form/sections/ResearchPapersSection';
import { ResearchGuidanceSection } from '@/components/form/sections/ResearchGuidanceSection';
import { MembershipsSection } from '@/components/form/sections/MembershipsSection';
import { SummarySection } from '@/components/form/sections/SummarySection';
import { FORM_STEPS } from '@/data/form-steps';

const Index = () => {
    const {
        formData,
        updateFormData,
        currentStep,
        calculateAPIScores,
    } = useFormData();

    const scores = calculateAPIScores();

    const renderCurrentSection = () => {
        switch (FORM_STEPS[currentStep].id) {
            case 'personal':
                return (
                    <PersonalInfoSection
                        data={formData.personalInfo}
                        academicYear={formData.academicYear}
                        onChange={(data) => updateFormData('personalInfo', data)}
                        onAcademicYearChange={(year) => updateFormData('academicYear', year)}
                    />
                );
            case 'courses':
                return (
                    <CoursesSection
                        courses={formData.courses}
                        onChange={(courses) => updateFormData('courses', courses)}
                    />
                );
            case 'teaching-odd':
                return (
                    <TeachingSection
                        title="Lectures/Tutorials/Practicals (Odd Semester: July - Dec)"
                        semester="odd"
                        classes={formData.teachingOddSemester}
                        onChange={(classes) => updateFormData('teachingOddSemester', classes)}
                    />
                );
            case 'teaching-even':
                return (
                    <TeachingSection
                        title="Lectures/Tutorials/Practicals (Even Semester: Jan - June)"
                        semester="even"
                        classes={formData.teachingEvenSemester}
                        onChange={(classes) => updateFormData('teachingEvenSemester', classes)}
                    />
                );
            case 'student-activities':
                return (
                    <ContributionsSection
                        type="student"
                        activities={formData.studentActivities}
                        onChange={(activities) => updateFormData('studentActivities', activities)}
                    />
                );
            case 'departmental':
                return (
                    <ContributionsSection
                        type="departmental"
                        activities={formData.departmentalActivities}
                        onChange={(activities) => updateFormData('departmentalActivities', activities)}
                    />
                );
            case 'institute':
                return (
                    <ContributionsSection
                        type="institute"
                        activities={formData.instituteActivities}
                        onChange={(activities) => updateFormData('instituteActivities', activities)}
                    />
                );
            case 'research-papers':
                return (
                    <ResearchPapersSection
                        papers={formData.researchPapers}
                        onChange={(papers) => updateFormData('researchPapers', papers)}
                    />
                );
            case 'research-guidance':
                return (
                    <ResearchGuidanceSection
                        guidance={formData.researchGuidance}
                        onChange={(guidance) => updateFormData('researchGuidance', guidance)}
                    />
                );
            case 'memberships':
                return (
                    <MembershipsSection
                        memberships={formData.professionalMemberships}
                        onChange={(memberships) => updateFormData('professionalMemberships', memberships)}
                    />
                );
            case 'summary':
                return (
                    <SummarySection
                        formData={formData}
                        scores={scores}
                        onOtherInfoChange={(value) => updateFormData('otherInformation', value)}
                        onEnclosuresChange={(value) => updateFormData('enclosures', value)}
                        onPrint={() => window.print()}
                    />
                );
            default:
                return null;
        }
    };

    return renderCurrentSection();
};

export default Index;
