import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { FormData } from '@/types/form';

declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: any) => jsPDF;
  }
}

export const generateHardCopyPdf = (formData: FormData, fileName: string) => {
  const doc = new jsPDF();
  let y = 15;

  // Header
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('JAYPEE UNIVERSITY OF INFORMATION TECHNOLOGY, WAKNAGHAT', doc.internal.pageSize.getWidth() / 2, y, { align: 'center' });
  y += 7;
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('Annual Self Assessment - Faculty', doc.internal.pageSize.getWidth() / 2, y, { align: 'center' });
  y += 7;
  doc.text(`For Academic Year ${formData.academicYear.from} - ${formData.academicYear.to}`, doc.internal.pageSize.getWidth() / 2, y, { align: 'center' });
  y += 10;

  // Personal Information
  doc.setFontSize(10);
  const personalInfo = formData.personalInfo;
  doc.text(`1. Name: ${personalInfo.name}`, 15, y);
  doc.text(`2. Department: ${personalInfo.department}`, 100, y);
  y += 7;
  doc.text(`3. Qualifications: ${personalInfo.qualifications}`, 15, y);
  doc.text(`4. Present Designation: ${personalInfo.presentDesignation}`, 100, y);
  y += 7;
  doc.text(`5. University Joining Date: ${personalInfo.universityJoiningDate}`, 15, y);
  doc.text(`6. First Designation: ${personalInfo.firstDesignation}`, 100, y);
  y += 7;
  doc.text(`7. Present Pay Scale & Pay: ${personalInfo.payScaleAndPay}`, 15, y);
  y += 7;
  doc.text(`8. Areas of Specialization and Current Interest: ${personalInfo.areasOfSpecialization}`, 15, y);
  y += 7;
  doc.text(`9. Additional Qualification acquired during the year (Give full details): ${personalInfo.additionalQualification}`, 15, y);
  y += 7;
  doc.text(`10. Pursuing Higher Studies (Give full details): ${personalInfo.pursuingHigherStudies}`, 15, y);
  y += 10;

  // Item 11
  doc.setFont('helvetica', 'bold');
  doc.text('11. Orientation/Refresher Courses, Summer/Winter Schools, Faculty Development Programmes,  Seminars/Conferences/Workshops Attended/ Organized:', 15, y);
  y += 5;
  (doc as any).autoTable({
    startY: y,
    head: [['S. No.', 'Title', 'Dates/Duration', 'Sponsoring\nAgency and\nOrganisation & Place held', 'Attended/Organized', 'Self Assessed\nAPI Score', 'Remarks by the HoD']],
    body: formData.courses.map((course, i) => [
      i + 1,
      course.title,
      course.dates,
      course.sponsoringAgency,
      course.attendedOrOrganized,
      course.selfAssessedScore,
      '',
    ]),
    theme: 'grid',
    styles: { fontSize: 8 },
    headStyles: { fillColor: [220, 220, 220], textColor: 0, fontStyle: 'bold' },
  });
  y = (doc as any).lastAutoTable.finalY + 10;

  // Item 12.1 (Odd)
  doc.setFont('helvetica', 'bold');
  doc.text('12.1 Lectures/Tutorials/Practicals/Projects/Seminars Conducted: (A) ODD SEMESTER', 15, y);
  y += 5;
  (doc as any).autoTable({
    startY: y,
    head: [['S. No.', 'Course Code', 'Course Title', 'Contact\nHours/\nWeek', 'Scheduled', 'Engaged', 'Self Assessed\nAPI Score', 'Remarks by the HoD']],
    body: formData.teachingOddSemester.map((cls, i) => [
      i + 1,
      cls.courseCode,
      cls.courseTitle,
      cls.contactHoursPerWeek,
      cls.scheduledHours,
      cls.engagedHours,
      cls.selfAssessedScore,
      '',
    ]),
    theme: 'grid',
    styles: { fontSize: 8 },
    headStyles: { fillColor: [220, 220, 220], textColor: 0, fontStyle: 'bold' },
  });
  y = (doc as any).lastAutoTable.finalY + 10;

  // Item 12.1 (Even)
  doc.setFont('helvetica', 'bold');
  doc.text('12.1 Lectures/Tutorials/Practicals/Projects/Seminars Conducted: (B) EVEN SEMESTER', 15, y);
  y += 5;
  (doc as any).autoTable({
    startY: y,
    head: [['S. No.', 'Course Code', 'Course Title', 'Contact\nHours/\nWeek', 'Scheduled', 'Engaged', 'Self Assessed\nAPI Score', 'Remarks by the HoD']],
    body: formData.teachingEvenSemester.map((cls, i) => [
      i + 1,
      cls.courseCode,
      cls.courseTitle,
      cls.contactHoursPerWeek,
      cls.scheduledHours,
      cls.engagedHours,
      cls.selfAssessedScore,
      '',
    ]),
    theme: 'grid',
    styles: { fontSize: 8 },
    headStyles: { fillColor: [220, 220, 220], textColor: 0, fontStyle: 'bold' },
  });
  y = (doc as any).lastAutoTable.finalY + 10;

  // Item 13
  doc.setFont('helvetica', 'bold');
  doc.text('13. (A) Contribution/ Participation in Students Extra & Co- Curricular activities:', 15, y);
  y += 5;
  (doc as any).autoTable({
    startY: y,
    head: [['S. No.', 'Activity', 'Self-Assessed API Score']],
    body: formData.studentActivities.map((act, i) => [
      i + 1,
      act.activity,
      act.selfAssessedScore
    ]),
    theme: 'grid',
    styles: { fontSize: 8 },
    headStyles: { fillColor: [220, 220, 220], textColor: 0, fontStyle: 'bold' },
  });
  y = (doc as any).lastAutoTable.finalY + 10;

  // Item 14
  doc.setFont('helvetica', 'bold');
  doc.text('14. Research Papers Published/ Presented:', 15, y);
  y += 5;
  (doc as any).autoTable({
    startY: y,
    head: [['S. No.', 'Names of All\nAuthors in Order as\nin Publication', 'Title and Complete Reference in IEEE\nStyle', 'Type of\nPublication/\nConference\netc.*', 'Self\nAssessed\nAPI Score']],
    body: formData.researchPapers.map((paper, i) => [
      i + 1,
      paper.authors,
      paper.title,
      paper.publicationCode,
      paper.selfAssessedScore,
    ]),
    theme: 'grid',
    styles: { fontSize: 8 },
    headStyles: { fillColor: [220, 220, 220], textColor: 0, fontStyle: 'bold' },
  });
  y = (doc as any).lastAutoTable.finalY + 10;
  
  // Item 17
  doc.setFont('helvetica', 'bold');
  doc.text('17. Research Guidance:', 15, y);
  y += 5;
  (doc as any).autoTable({
    startY: y,
    head: [['S. No.', 'Enrol. No. & Name of the Student', 'Title of Thesis/Dissertation/Project', 'Names of Joint Supervisors', 'Level (PhD/DD/ M Tech/ M Phil /MS)', 'Status (Completed/ Ongoing)']],
    body: formData.researchGuidance.map((guidance, i) => [
      i + 1,
      `${guidance.enrollmentNo} ${guidance.studentName}`,
      guidance.thesisTitle,
      guidance.jointSupervisors,
      guidance.level,
      guidance.status,
    ]),
    theme: 'grid',
    styles: { fontSize: 8 },
    headStyles: { fillColor: [220, 220, 220], textColor: 0, fontStyle: 'bold' },
  });
  y = (doc as any).lastAutoTable.finalY + 10;

  // Item 18
  doc.setFont('helvetica', 'bold');
  doc.text('18. Membership of Professional Bodies/ National/ International Committees:', 15, y);
  y += 5;
  (doc as any).autoTable({
    startY: y,
    head: [['S. No.', 'Body', 'Membership ID/Number', 'Role', 'Self-Assessed API Score']],
    body: formData.professionalMemberships.map((mem, i) => [
      i + 1,
      mem.body,
      mem.membershipId,
      mem.role,
      mem.selfAssessedScore,
    ]),
    theme: 'grid',
    styles: { fontSize: 8 },
    headStyles: { fillColor: [220, 220, 220], textColor: 0, fontStyle: 'bold' },
  });
  y = (doc as any).lastAutoTable.finalY + 10;

  // Save the PDF
  doc.save(fileName);
};
