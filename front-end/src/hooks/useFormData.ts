import { useState, useCallback, useEffect } from 'react';
import type { FormData, APIScores } from '@/types/form';
import {
  calculateCourseAPIScore,
  calculateTeachingAPIScore,
  calculateStudentActivityScore,
  calculateDepartmentalActivityScore,
  calculateInstituteActivityScore,
  calculateResearchPaperScore,
  calculateBookScore,
  calculateResearchProjectScore,
  calculateResearchGuidanceScore,
  calculateMembershipScore,
  calculateOtherInformationScore,
} from '@/utils/apiCalculations';

const STORAGE_KEY = 'faculty-self-assessment-form';

const currentYear = new Date().getFullYear();
const defaultFormData: FormData = {
  academicYear: {
    from: currentYear - 1,
    to: currentYear,
  },
  personalInfo: {
    name: '',
    department: '',
    qualifications: '',
    presentDesignation: '',
    universityJoiningDate: '',
    firstDesignation: '',
    payScaleAndPay: '',
    areasOfSpecialization: '',
    additionalQualification: '',
    pursuingHigherStudies: '',
  },
  courses: [],
  teachingOddSemester: [],
  teachingEvenSemester: [],
  knowledgeResources: [],
  teachingMethodologies: '',
  syllabusModification: '',
  coverageBeyondSyllabus: '',
  projectGuidance: {
    numberOfProjects: 0,
    numberOfStudents: 0,
    selfAssessedScore: 0,
  },
  examinationDuties: {
    questionPapersSetUG: { t1: 0, t2: 0, t3: 0 },
    questionPapersSetPG: { t1: 0, t2: 0, t3: 0 },
    answersEvaluatedUG: { t1: 0, t2: 0, t3: 0 },
    answersEvaluatedPG: { t1: 0, t2: 0, t3: 0 },
    studentsExaminedUG: 0,
    studentsExaminedPG: 0,
    invigilationAllotted: { t1: 0, t2: 0, t3: 0 },
    invigilationPerformed: { t1: 0, t2: 0, t3: 0 },
    selfAssessedScore: 0,
  },
  studentActivities: [],
  departmentalActivities: [],
  instituteActivities: [],
  specialLectures: '',
  articlesWritten: '',
  researchPapers: [],
  books: [],
  researchProjects: [],
  researchGuidance: [],
  professionalMemberships: [],
  otherInformation: [],
  enclosures: '',
};

export function useFormData({ reviewMode = false }: { reviewMode?: boolean } = {}) {
  const [formData, setFormData] = useState<FormData>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return defaultFormData;
        }
      }
    }
    return defaultFormData;
  });

  const [currentStep, setCurrentStep] = useState(0);

  // Save to localStorage whenever formData changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

  const updateFormData = useCallback(<K extends keyof FormData>(
    key: K,
    value: FormData[K]
  ) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  }, []);

  const calculateAPIScores = useCallback((): APIScores => {
    const getScore = (item: any) => {
      if (reviewMode && typeof item.hodScore === 'number') {
        return item.hodScore;
      }
      return item.selfAssessedScore;
    };
    
    // Courses (Item 11)
    const coursesScore = formData.courses.reduce(
      (sum, c) => sum + getScore(c),
      0
    );

    // Teaching (Item 12.1)
    const teachingOddTotal = formData.teachingOddSemester.reduce(
      (sum, t) => sum + getScore(t),
      0
    );
    const teachingEvenTotal = formData.teachingEvenSemester.reduce(
      (sum, t) => sum + getScore(t),
      0
    );
    const teachingOddScore = Math.min(teachingOddTotal, 30);
    const teachingEvenScore = Math.min(teachingEvenTotal, 30);

    // Knowledge Resources (Item 12.2) - max 35
    const knowledgeResourcesScore = Math.min(
      formData.knowledgeResources.reduce((sum, k) => sum + getScore(k), 0),
      35
    );

    // Project Guidance (Item 12.3) & Examination (12.4) - combined max 30
    const projectGuidanceScore = getScore(formData.projectGuidance);
    const examinationScore = getScore(formData.examinationDuties);
    const combinedProjExam = Math.min(projectGuidanceScore + examinationScore, 30);

    // Item 13 - Total max 60
    const studentActivitiesScore = Math.min(formData.studentActivities.reduce((sum, a) => sum + getScore(a), 0), 20);
    const departmentalScore = Math.min(formData.departmentalActivities.reduce((sum, a) => sum + getScore(a), 0), 20);
    const instituteScore = Math.min(formData.instituteActivities.reduce((sum, a) => sum + getScore(a), 0), 20);
    const item13Total = studentActivitiesScore + departmentalScore + instituteScore;


    // Item 14 - Research Papers (max 60)
    const researchPapersScore = Math.min(
      formData.researchPapers.reduce((sum, p) => sum + getScore(p), 0),
      60
    );

    // Item 15 - Books
    const booksScore = formData.books.reduce(
      (sum, b) => sum + getScore(b),
      0
    );

    // Item 16 - Research Projects
    const researchProjectsScore = formData.researchProjects.reduce(
      (sum, p) => sum + getScore(p),
      0
    );

    // Item 17 - Research Guidance
    const researchGuidanceScore = formData.researchGuidance.reduce(
      (sum, g) => sum + getScore(g),
      0
    );

    // Item 18 - Professional Memberships (max 20)
    const membershipScore = Math.min(formData.professionalMemberships.reduce((sum, m) => sum + getScore(m), 0), 20);

    // Item 19 - Other Information
    const otherInformationScore = calculateOtherInformationScore(formData.otherInformation);

    const total =
      coursesScore +
      teachingOddScore +
      teachingEvenScore +
      knowledgeResourcesScore +
      combinedProjExam +
      item13Total +
      researchPapersScore +
      booksScore +
      researchProjectsScore +
      researchGuidanceScore +
      membershipScore +
      otherInformationScore;

    return {
      courses: coursesScore,
      teachingOdd: teachingOddScore,
      teachingEven: teachingEvenScore,
      knowledgeResources: knowledgeResourcesScore,
      projectGuidance: projectGuidanceScore,
      examinationDuties: examinationScore,
      studentActivities: studentActivitiesScore,
      departmentalActivities: departmentalScore,
      instituteActivities: instituteScore,
      specialLectures: 0,
      articlesWritten: 0,
      researchPapers: researchPapersScore,
      books: booksScore,
      researchProjects: researchProjectsScore,
      researchGuidance: researchGuidanceScore,
      professionalMemberships: membershipScore,
      otherInformation: otherInformationScore,
      total: Math.round(total),
    };
  }, [formData, reviewMode]);

  const resetForm = useCallback(() => {
    setFormData(defaultFormData);
    setCurrentStep(0);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    formData,
    updateFormData,
    currentStep,
    setCurrentStep,
    calculateAPIScores,
    resetForm,
  };
}
