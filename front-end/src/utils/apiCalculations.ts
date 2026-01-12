import type {
  Course,
  TeachingClass,
  ContributionActivity,
  ResearchPaper,
  Book,
  ResearchProject,
  ResearchGuidance,
  ProfessionalMembership,
  PublicationCode,
  OtherAchievement,
} from '@/types/form';

// Item 11: Orientation/Refresher Courses calculations
export function calculateCourseAPIScore(course: Course): number {
  let score = 0;

  if (course.attendedOrOrganized === 'attended') {
    if (course.programType === 'seminar_conference_workshop' && !course.withPresentation) {
      // Seminars/Conferences/Workshops attended without presentation: 2 API points each, max 5
      return 2;
    }
    // Orientation/Refresher/FDP attended
    switch (course.programDuration) {
      case 'less_than_week': score = 1; break;
      case 'one_week': score = 3; break;
      case 'two_plus_weeks': score = 5; break;
    }
  } else {
    // Organized
    if (course.programType === 'seminar_conference_workshop') {
      switch (course.programDuration) {
        case 'less_than_week': score = 5; break; // one day
        case 'one_week': score = 10; break; // two/three days
        case 'two_plus_weeks': score = 20; break; // more than three days
      }
    } else {
      switch (course.programDuration) {
        case 'less_than_week': score = 5; break;
        case 'one_week': score = 10; break;
        case 'two_plus_weeks': score = 20; break;
      }
    }
    // Add 5 for Chief/Principal Organizer
    if (course.organizerRole === 'chief') {
      score += 5;
    }
  }

  return score;
}

// Item 12.1: Teaching API Score calculation
export function calculateTeachingAPIScore(
  scheduledHours: number,
  engagedHours: number,
  excessClasses: boolean = false
): number {
  if (scheduledHours === 0) return 0;
  
  const percentage = (engagedHours / scheduledHours) * 100;
  let score = 0;

  if (percentage >= 95) {
    score = 25;
  } else if (percentage >= 80) {
    // Linear interpolation between 15 and 25 for 80-95%
    score = 15 + ((percentage - 80) / 15) * 10;
  } else {
    score = 0;
  }

  // Add 5 if excess classes engaged
  if (excessClasses) {
    score += 5;
  }

  return Math.round(score);
}

// Item 13(A): Student Extra & Co-Curricular activities
export function calculateStudentActivityScore(activities: ContributionActivity[]): number {
  let total = 0;
  for (const activity of activities) {
    total += activity.isLeadRole ? 10 : 5;
  }
  return Math.min(total, 20); // Max 20
}

// Item 13(B): Departmental Activities
export function calculateDepartmentalActivityScore(activities: ContributionActivity[]): number {
  let total = 0;
  for (const activity of activities) {
    total += activity.capacity === 'incharge_chairman' ? 5 : 3;
  }
  return Math.min(total, 20); // Max 20
}

// Item 13(C): Institute Activities
export function calculateInstituteActivityScore(activities: ContributionActivity[]): number {
  let total = 0;
  for (const activity of activities) {
    // Director, Dean, HOD level positions = 10
    // Committee membership = 5
    total += activity.isLeadRole ? 10 : 5;
  }
  return Math.min(total, 20); // Max 20
}

// Item 14: Research Papers Publication API Points
const PUBLICATION_BASE_SCORES: Record<PublicationCode, number> = {
  'IJ': 15,
  'NJ': 10,
  'OJ': 7, // 7 if ISBN/ISSN, otherwise lower
  'IC': 10,
  'NC': 8,
  'LC': 6,
  'PN': 4,
  'OA': 2,
};

export function calculateResearchPaperScore(paper: ResearchPaper): number {
  let baseScore = PUBLICATION_BASE_SCORES[paper.publicationCode];

  // Augment for indexed journals and impact factor
  if (paper.isIndexed) {
    baseScore += 5;
  }
  if (paper.impactFactor) {
    if (paper.impactFactor > 5) {
      baseScore += 25;
    } else if (paper.impactFactor >= 2) {
      baseScore += 15;
    } else if (paper.impactFactor >= 1) {
      baseScore += 10;
    }
  }

  // Joint publication distribution
  if (paper.totalAuthors === 1) {
    return baseScore;
  }

  const sixtyPercent = baseScore * 0.6;
  const fortyPercent = baseScore * 0.4;
  
  // First/Principal and Corresponding share 60%
  const authorIn60Category = paper.authorPosition === 'first_principal' || paper.authorPosition === 'corresponding';
  // Count authors in 60% category (assume 1-2)
  const authorsIn60 = 2; // First/Principal + Corresponding/Supervisor
  const authorsIn40 = Math.max(1, paper.totalAuthors - authorsIn60);

  const scoreFor60Author = sixtyPercent / authorsIn60;
  const scoreFor40Author = fortyPercent / authorsIn40;

  // If 60% category authors get less than 40% category authors, distribute equally
  if (scoreFor60Author < scoreFor40Author) {
    return baseScore / paper.totalAuthors;
  }

  return authorIn60Category ? scoreFor60Author : scoreFor40Author;
}

// Item 15: Books/Chapters
export function calculateBookScore(book: Book): number {
  let baseScore = 0;

  switch (book.publisherType) {
    case 'international': baseScore = 50; break;
    case 'national': baseScore = 25; break;
    case 'local': baseScore = 15; break;
  }

  if (book.isChapter) {
    baseScore = baseScore * 0.2; // 20% of category
  }

  // Joint authorship
  if (book.totalAuthors === 1) {
    return baseScore;
  } else if (book.totalAuthors === 2) {
    return book.authorPosition === 'first_principal' ? baseScore * 0.6 : baseScore * 0.4;
  } else {
    const firstAuthorShare = baseScore * 0.4;
    const otherShare = (baseScore * 0.6) / (book.totalAuthors - 1);
    return book.authorPosition === 'first_principal' ? firstAuthorShare : otherShare;
  }
}

// Item 16: Research Projects
export function calculateResearchProjectScore(project: ResearchProject): number {
  const amount = project.isConsultancy ? project.amountSanctioned * 2 : project.amountSanctioned;
  const isHSS = project.isHSSManagement;
  let score = 0;

  if (isHSS) {
    if (amount >= 300000) score = 20;
    else if (amount >= 100000) score = 15;
    else if (amount >= 25000) score = 10;
  } else {
    if (amount >= 1000000) score = 20;
    else if (amount >= 400000) score = 15;
    else if (amount >= 50000) score = 10;
  }

  if (project.isConsultancy) {
    score = score * 0.5;
  }

  // Joint projects distribution
  if (project.totalInvestigators === 1) {
    return score;
  } else if (project.totalInvestigators === 2) {
    return project.investigatorRole === 'chief' ? score * 0.6 : score * 0.4;
  } else {
    const chiefShare = score * 0.4;
    const otherShare = (score * 0.6) / (project.totalInvestigators - 1);
    return project.investigatorRole === 'chief' ? chiefShare : otherShare;
  }
}

// Item 17: Research Guidance
export function calculateResearchGuidanceScore(guidance: ResearchGuidance): number {
  let score = 0;

  switch (guidance.level) {
    case 'phd':
      if (guidance.status === 'completed') score = 10;
      else if (guidance.status === 'submitted') score = 7;
      else if (guidance.ongoingDuration && guidance.ongoingDuration > 6) score = 3;
      break;
    case 'mtech':
    case 'mphil':
    case 'dd':
    case 'ms':
      if (guidance.status === 'completed') score = 5;
      break;
  }

  // Joint supervision - same as books
  const jointSupervisors = guidance.jointSupervisors.split(',').filter(s => s.trim()).length;
  const totalSupervisors = jointSupervisors + 1;

  if (totalSupervisors === 1) {
    return score;
  } else if (totalSupervisors === 2) {
    return score * 0.6; // Primary supervisor
  } else {
    return (score * 0.4) + ((score * 0.6) / totalSupervisors);
  }
}

// Item 18: Professional Memberships
export function calculateMembershipScore(memberships: ProfessionalMembership[]): number {
  let total = 0;
  for (const m of memberships) {
    total += m.role === 'chairman' ? 10 : 7;
  }
  return Math.min(total, 20); // Max 20
}

function calculateOtherAchievementScore(achievement: OtherAchievement): number {
  if (achievement.type === 'other') {
    return Math.min(achievement.selfAssessedScore || 0, 30);
  }
  return achievement.level === 'international' ? 50 : 30;
}

export function calculateOtherInformationScore(achievements: OtherAchievement[]): number {
  if (!Array.isArray(achievements)) {
    return 0;
  }
  
  let total = 0;
  let otherTotal = 0;
  achievements.forEach((ach) => {
    if (ach.type === 'other') {
      otherTotal += calculateOtherAchievementScore(ach);
    } else {
      total += calculateOtherAchievementScore(ach);
    }
  });
  return total + Math.min(otherTotal, 30);
}
