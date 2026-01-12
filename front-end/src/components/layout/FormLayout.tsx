import { useFormData } from '@/hooks/useFormData';
import { FORM_STEPS } from '@/data/form-steps';
import { PersonalInfoSection } from '@/components/form/sections/PersonalInfoSection';
import { CoursesSection } from '@/components/form/sections/CoursesSection';
import { TeachingSection } from '@/components/form/sections/TeachingSection';
import { ContributionsSection } from '@/components/form/sections/ContributionsSection';
import { ResearchPapersSection } from '@/components/form/sections/ResearchPapersSection';
import { ResearchGuidanceSection } from '@/components/form/sections/ResearchGuidanceSection';
import { MembershipsSection } from '@/components/form/sections/MembershipsSection';
import { SummarySection } from '@/components/form/sections/SummarySection';
import '@/App.css';

export default function FormLayout() {
  const {
    formData,
    updateFormData,
    currentStep,
    setCurrentStep,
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

  return (
    <div className="app-container">
      <div className="header">
        <div className="header-content">
          <div className="profile-header">
            <img src="https://via.placeholder.com/100" alt="Avatar" className="avatar" />
            <div className="profile-info">
              <h1>{formData.personalInfo.name || 'Faculty Name'}</h1>
              <p>{formData.personalInfo.department || 'Department'} • {formData.personalInfo.presentDesignation || 'Designation'}</p>
            </div>
          </div>
          <div className="university-info">
            <h2>JAYPEE UNIVERSITY OF INFORMATION TECHNOLOGY</h2>
            <h3>Annual Self Assessment - Faculty</h3>
            <p>For Academic Year {formData.academicYear.from} - {formData.academicYear.to}</p>
          </div>
        </div>
      </div>

      <div className="main-wrapper">
        <div className="main-content">
          <div className="sidebar">
            <div className="sidebar-container">
              <ul>
                {FORM_STEPS.map((tab, index) => (
                  <li key={tab.id}>
                    <button
                      onClick={() => setCurrentStep(index)}
                      className={currentStep === index ? 'tab-button active' : 'tab-button'}
                    >
                      <span className="tab-icon">{tab.icon}</span>
                      <span>{tab.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="content-area">
            <div className="content-card">
              {renderCurrentSection()}
            </div>
            <div className="submit-container">
              <button type="submit" className="submit-button">
                Submit Assessment Form
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}