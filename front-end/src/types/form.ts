export interface PersonalInfo {
  name: string;
  department: string;
  qualifications: string;
  presentDesignation: string;
  universityJoiningDate: string;
  firstDesignation: string;
  payScaleAndPay: string;
  areasOfSpecialization: string;
  additionalQualification: string;
  pursuingHigherStudies: string;
}

export interface Course {
  id: string;
  title: string;
  dates: string;
  sponsoringAgency: string;
  attendedOrOrganized: 'attended' | 'organized';
  organizerRole?: 'chief' | 'member';
  programDuration: 'less_than_week' | 'one_week' | 'two_plus_weeks';
  programType: 'orientation' | 'refresher' | 'summer_winter_school' | 'fdp' | 'seminar_conference_workshop';
  withPresentation?: boolean;
  selfAssessedScore: number;
  hodRemarks?: string;
  hodScore?: number;
}

export interface TeachingClass {
  id: string;
  courseCode: string;
  courseTitle: string;
  contactHoursPerWeek: number;
  scheduledHours: number;
  engagedHours: number;
  selfAssessedScore: number;
  hodRemarks?: string;
  hodScore?: number;
}

export interface KnowledgeResource {
  id: string;
  courseCode: string;
  consulted: string;
  prescribed: string;
  additionalResources: string;
  selfAssessedScore: number;
  hodRemarks?: string;
  hodScore?: number;
}

export interface ProjectGuidance {
  numberOfProjects: number;
  numberOfStudents: number;
  selfAssessedScore: number;
  hodRemarks?: string;
  hodScore?: number;
}

export interface ExaminationDuty {
  questionPapersSetUG: { t1: number; t2: number; t3: number };
  questionPapersSetPG: { t1: number; t2: number; t3: number };
  answersEvaluatedUG: { t1: number; t2: number; t3: number };
  answersEvaluatedPG: { t1: number; t2: number; t3: number };
  studentsExaminedUG: number;
  studentsExaminedPG: number;
  invigilationAllotted: { t1: number; t2: number; t3: number };
  invigilationPerformed: { t1: number; t2: number; t3: number };
  selfAssessedScore: number;
  hodRemarks?: string;
  hodScore?: number;
}

export interface ContributionActivity {
  id: string;
  activity: string;
  isLeadRole?: boolean;
  capacity?: 'incharge_chairman' | 'member';
  selfAssessedScore: number;
  hodRemarks?: string;
  hodScore?: number;
}

export type PublicationCode = 'IJ' | 'NJ' | 'OJ' | 'IC' | 'NC' | 'LC' | 'PN' | 'OA';

export interface ResearchPaper {
  id: string;
  authors: string;
  title: string;
  publicationCode: PublicationCode;
  isIndexed?: boolean;
  impactFactor?: number;
  authorPosition: 'first_principal' | 'corresponding' | 'other';
  totalAuthors: number;
  selfAssessedScore: number;
  hodRemarks?: string;
  hodScore?: number;
}

export interface Book {
  id: string;
  title: string;
  publisherType: 'international' | 'national' | 'local';
  isChapter: boolean;
  authorPosition: 'first_principal' | 'other';
  totalAuthors: number;
  selfAssessedScore: number;
  hodRemarks?: string;
  hodScore?: number;
}

export interface ResearchProject {
  id: string;
  title: string;
  sponsoringAgency: string;
  duration: string;
  sanctionDate: string;
  status: 'ongoing' | 'completed';
  amountSanctioned: number;
  isConsultancy: boolean;
  isHSSManagement: boolean;
  investigatorRole: 'chief' | 'co';
  totalInvestigators: number;
  selfAssessedScore: number;
  hodRemarks?: string;
  hodScore?: number;
}

export interface ResearchGuidance {
  id: string;
  enrollmentNo: string;
  studentName: string;
  thesisTitle: string;
  jointSupervisors: string;
  level: 'phd' | 'dd' | 'mtech' | 'mphil' | 'ms';
  status: 'completed' | 'ongoing' | 'submitted';
  ongoingDuration?: number; // in months
  selfAssessedScore: number;
  hodRemarks?: string;
  hodScore?: number;
}

export interface ProfessionalMembership {
  id: string;
  body: string;
  membershipId: string;
  role: 'member' | 'chairman';
  selfAssessedScore: number;
  hodRemarks?: string;
  hodScore?: number;
}

export interface FormData {
  academicYear: {
    from: number;
    to: number;
  };
  personalInfo: PersonalInfo;
  courses: Course[];
  teachingOddSemester: TeachingClass[];
  teachingEvenSemester: TeachingClass[];
  knowledgeResources: KnowledgeResource[];
  teachingMethodologies: string;
  syllabusModification: string;
  coverageBeyondSyllabus: string;
  projectGuidance: ProjectGuidance;
  examinationDuties: ExaminationDuty;
  studentActivities: ContributionActivity[];
  departmentalActivities: ContributionActivity[];
  instituteActivities: ContributionActivity[];
  specialLectures: string;
  articlesWritten: string;
  researchPapers: ResearchPaper[];
  books: Book[];
  researchProjects: ResearchProject[];
  researchGuidance: ResearchGuidance[];
  professionalMemberships: ProfessionalMembership[];
  otherInformation: OtherAchievement[];
  enclosures: string;

  status: 'draft' | 'submitted' | 'dean_approved' | 'registrar_approved' | 'vc_approved' | 'rejected';
}

export interface APIScores {
  courses: number;
  teachingOdd: number;
  teachingEven: number;
  knowledgeResources: number;
  projectGuidance: number;
  examinationDuties: number;
  studentActivities: number;
  departmentalActivities: number;
  instituteActivities: number;
  specialLectures: number;
  articlesWritten: number;
  researchPapers: number;
  books: number;
  researchProjects: number;
  researchGuidance: number;
  professionalMemberships: number;
  otherInformation: number;
  total: number;
}

export interface OtherAchievement {
  id: string;
  type: 'patent' | 'technology_transfer' | 'product' | 'process' | 'other';
  level?: 'national' | 'international'; // Only for non-'other'
  description: string;
  selfAssessedScore: number;}

approvals: [{ approver: 'dean' | 'registrar' | 'vc', date: string, comments: string, status: 'approved' | 'rejected' }];