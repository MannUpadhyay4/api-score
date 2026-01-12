import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';
import type { FormData } from '@/types/form';

// Register a font
Font.register({
  family: 'Times-Roman',
  src: 'https://cdn.jsdelivr.net/npm/pdfkit/js/data/Times-Roman.afm',
});

// Create styles
const styles = StyleSheet.create({
  page: {
    fontFamily: 'Times-Roman',
    fontSize: 10,
    paddingTop: 30,
    paddingBottom: 30,
    paddingHorizontal: 40,
    backgroundColor: '#FFFFFF',
  },
  header: {
    textAlign: 'center',
    marginBottom: 20,
  },
  university: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  formTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    textDecoration: 'underline',
  },
  academicYear: {
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    textDecoration: 'underline',
    marginBottom: 10,
  },
  subSectionTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  tableTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 5,
    marginTop: 10,
  },
  inlineItem: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 5,
  },
  label: {
    fontWeight: 'bold',
  },
  value: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    paddingHorizontal: 4,
    textAlign: 'left',
  },
  fullWidthValue: {
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    minHeight: 12,
    marginTop: 2,
    marginBottom: 5,
  },
  table: {
    display: "flex",
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    marginBottom: 10,
  },
  tableRow: {
    margin: "auto",
    flexDirection: "row",
  },
  tableColHeader: {
    backgroundColor: '#f0f0f0',
    fontWeight: 'bold',
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 5,
  },
  tableCol: {
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 5,
  },
});

const FormItem = ({ label, value, fullWidth = false }) => {
  const displayValue = value || 'N/A';
  if (fullWidth) {
    return (
      <View style={styles.inlineItem}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.fullWidthValue}>
          <Text>{displayValue}</Text>
        </View>
      </View>
    );
  }
  return (
    <View style={styles.inlineItem}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{displayValue}</Text>
    </View>
  );
};

const Table = ({ headers, children }) => (
  <View style={styles.table}>
    <View style={styles.tableRow}>
      {headers.map((header, i) => (
        <Text key={i} style={{...styles.tableColHeader, width: header.width}}>{header.label}</Text>
      ))}
    </View>
    {children}
  </View>
);

const TableRow = ({ items, widths }) => (
  <View style={styles.tableRow}>
    {items.map((item, i) => (
      <Text key={i} style={{...styles.tableCol, width: widths[i]}}>{item || 'N/A'}</Text>
    ))}
  </View>
);


interface PdfDocumentProps {
  formData: FormData;
}

export function PdfDocument({ formData }: PdfDocumentProps) {
  const { personalInfo, academicYear } = formData;
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.university}>JAYPEE UNIVERSITY OF INFORMATION TECHNOLOGY, WAKNAGHAT</Text>
          <Text style={styles.formTitle}>Annual Self Assessment - Faculty</Text>
          <Text style={styles.academicYear}>For Academic Year {academicYear.from || '20__'} - {academicYear.to || '20__'}</Text>
        </View>

        {/* Personal Information */}
        <View style={styles.section}>
          <FormItem label="1. Name: " value={personalInfo.name} />
          <FormItem label="2. Department: " value={personalInfo.department} />
          <FormItem label="3. Qualifications: " value={personalInfo.qualifications} />
          <FormItem label="4. Present Designation: " value={personalInfo.presentDesignation} />
          <FormItem label="5. University Joining Date: " value={personalInfo.universityJoiningDate} />
          <FormItem label="6. First Designation: " value={personalInfo.firstDesignation} />
          <FormItem label="7. Present Pay Scale & Pay: " value={personalInfo.payScaleAndPay} />
          <FormItem label="8. Areas of Specialization and Current Interest: " value={personalInfo.areasOfSpecialization} fullWidth />
          <View style={styles.fullWidthValue}><Text> </Text></View>
          <FormItem label="9. Additional Qualification acquired during the year (Give full details): " value={personalInfo.additionalQualification} fullWidth/>
          <View style={styles.fullWidthValue}><Text> </Text></View>
          <FormItem label="10. Pursuing Higher Studies (Give full details): " value={personalInfo.pursuingHigherStudies} fullWidth/>
          <View style={styles.fullWidthValue}><Text> </Text></View>
        </View>

        {/* Teaching Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>12. Teaching, Learning and Evaluation Activities:</Text>
          <Text style={styles.subSectionTitle}>12.1 Lectures/Tutorials/Practical’s/Projects/Seminars Conducted:</Text>
          
          <Text style={styles.tableTitle}>(A) ODD SEMESTER</Text>
          <Table headers={[
            { label: 'S. No.', width: '10%' },
            { label: 'Course Code', width: '15%' },
            { label: 'Course Title', width: '30%' },
            { label: 'Contact Hours/Week', width: '15%' },
            { label: 'Scheduled', width: '15%' },
            { label: 'Engaged', width: '15%' },
          ]}>
            {formData.teachingOddSemester.length > 0 ? formData.teachingOddSemester.map((item, i) => (
              <TableRow key={i} widths={['10%', '15%', '30%', '15%', '15%', '15%']} items={[i + 1, item.courseCode, item.courseTitle, item.contactHours, item.scheduledHours, item.engagedHours]} />
            )) : <TableRow widths={['10%', '15%', '30%', '15%', '15%', '15%']} items={['N/A', 'N/A', 'N/A', 'N/A', 'N/A', 'N/A']} />}
          </Table>

          <Text style={styles.tableTitle}>(B) EVEN SEMESTER</Text>
          <Table headers={[
            { label: 'S. No.', width: '10%' },
            { label: 'Course Code', width: '15%' },
            { label: 'Course Title', width: '30%' },
            { label: 'Contact Hours/Week', width: '15%' },
            { label: 'Scheduled', width: '15%' },
            { label: 'Engaged', width: '15%' },
          ]}>
            {formData.teachingEvenSemester.length > 0 ? formData.teachingEvenSemester.map((item, i) => (
              <TableRow key={i} widths={['10%', '15%', '30%', '15%', '15%', '15%']} items={[i + 1, item.courseCode, item.courseTitle, item.contactHours, item.scheduledHours, item.engagedHours]} />
            )) : <TableRow widths={['10%', '15%', '30%', '15%', '15%', '15%']} items={['N/A', 'N/A', 'N/A', 'N/A', 'N/A', 'N/A']} />}
          </Table>
        </View>

        <View style={styles.section}>
          <Text style={styles.subSectionTitle}>12.2 Reading / Instructional Material Consulted and additional Knowledge Resources provided to Students:</Text>
          <Table headers={[
            { label: 'S. No.', width: '10%' },
            { label: 'Course Code', width: '15%' },
            { label: 'Consulted', width: '25%' },
            { label: 'Prescribed', width: '25%' },
            { label: 'Additional', width: '25%' },
          ]}>
             {formData.knowledgeResources.length > 0 ? formData.knowledgeResources.map((item, i) => (
              <TableRow key={i} widths={['10%', '15%', '25%', '25%', '25%']} items={[i + 1, item.courseCode, item.consulted, item.prescribed, item.additional]} />
            )) : <TableRow widths={['10%', '15%', '25%', '25%', '25%']} items={['N/A', 'N/A', 'N/A', 'N/A', 'N/A']} />}
          </Table>
          <FormItem label="Participatory/Innovative Teaching Learning Methodologies used: " value={formData.teachingMethodologies} fullWidth />
          <FormItem label="Any Modification/ Addition to syllabus: " value={formData.syllabusModification} fullWidth />
          <FormItem label="Any Coverage/ Introduction beyond syllabus: " value={formData.coverageBeyondSyllabus} fullWidth />
        </View>

        <View style={styles.section}>
          <Text style={styles.subSectionTitle}>12.3 Project Guidance at UG level:</Text>
          <FormItem label="Number of Projects Guided: " value={formData.projectGuidance.numberOfProjects} />
          <FormItem label="Number of Students Guided: " value={formData.projectGuidance.numberOfStudents} />
        </View>

        <View style={styles.section}>
          <Text style={styles.subSectionTitle}>13. (A) Contribution/ Participation in Students Extra & Co- Curricular activities:</Text>
          <Table headers={[{ label: 'Activity', width: '80%' }, { label: 'Self-Assessed API Score', width: '20%' }]}>
            {formData.studentActivities.length > 0 ? formData.studentActivities.map((item, i) => (
              <TableRow key={i} widths={['80%', '20%']} items={[item.activity, item.selfAssessedScore]} />
            )) : <TableRow widths={['80%', '20%']} items={['N/A', 'N/A']} />}
          </Table>
        </View>

        <View style={styles.section}>
          <Text style={styles.subSectionTitle}>(B) Contribution/ Participation in Departmental Activities & Development:</Text>
          <Table headers={[{ label: 'Activity', width: '80%' }, { label: 'Self-Assessed API Score', width: '20%' }]}>
            {formData.departmentalActivities.length > 0 ? formData.departmentalActivities.map((item, i) => (
              <TableRow key={i} widths={['80%', '20%']} items={[item.activity, item.selfAssessedScore]} />
            )) : <TableRow widths={['80%', '20%']} items={['N/A', 'N/A']} />}
          </Table>
        </View>

        <View style={styles.section}>
          <Text style={styles.subSectionTitle}>(C) Contribution/ Participation in Institute Activities & Development:</Text>
          <Table headers={[{ label: 'Activity', width: '80%' }, { label: 'Self-Assessed API Score', width: '20%' }]}>
            {formData.instituteActivities.length > 0 ? formData.instituteActivities.map((item, i) => (
              <TableRow key={i} widths={['80%', '20%']} items={[item.activity, item.selfAssessedScore]} />
            )) : <TableRow widths={['80%', '20%']} items={['N/A', 'N/A']} />}
          </Table>
          <FormItem label="(D) Special/ Extension/ Expert/Invited Lectures Delivered, Give Details: " value={formData.specialLectures} fullWidth />
          <FormItem label="(E) Articles, Monographs, Technical Reports, Reviews Written, Give Details: " value={formData.articlesWritten} fullWidth />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>14. Research Papers Published/ Presented:</Text>
          <Table headers={[
            { label: 'S.No', width: '8%'},
            { label: 'Authors', width: '20%'},
            { label: 'Title and Reference', width: '42%'},
            { label: 'Type', width: '10%'},
            { label: 'Score', width: '10%'},
          ]}>
            {formData.researchPapers.length > 0 ? formData.researchPapers.map((item, i) => (
              <TableRow key={i} widths={['8%', '20%', '42%', '10%', '10%']} items={[i+1, item.authors, item.title, item.publicationType, item.score]} />
            )) : <TableRow widths={['8%', '20%', '42%', '10%', '10%']} items={['N/A', 'N/A', 'N/A', 'N/A', 'N/A']} />}
          </Table>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>15. Books, Chapters in Books Written:</Text>
          <Table headers={[
            { label: 'S.No', width: '8%'},
            { label: 'Title', width: '32%'},
            { label: 'Publisher', width: '20%'},
            { label: 'Type', width: '20%'},
            { label: 'Score', width: '20%'},
          ]}>
            {formData.books.length > 0 ? formData.books.map((item, i) => (
              <TableRow key={i} widths={['8%', '32%', '20%', '20%', '20%']} items={[i+1, item.title, item.publisher, item.type, item.score]} />
            )) : <TableRow widths={['8%', '32%', '20%', '20%', '20%']} items={['N/A', 'N/A', 'N/A', 'N/A', 'N/A']} />}
          </Table>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>16. Research Projects and Consultancy Works:</Text>
          <Table headers={[
            { label: 'S.No', width: '8%'},
            { label: 'Title', width: '27%'},
            { label: 'Agency', width: '20%'},
            { label: 'Duration & Status', width: '15%'},
            { label: 'Amount', width: '15%'},
            { label: 'Role', width: '15%'},
          ]}>
            {formData.researchProjects.length > 0 ? formData.researchProjects.map((item, i) => (
              <TableRow key={i} widths={['8%', '27%', '20%', '15%', '15%', '15%']} items={[i+1, item.title, item.agency, item.durationAndStatus, item.amount, item.role]} />
            )) : <TableRow widths={['8%', '27%', '20%', '15%', '15%', '15%']} items={['N/A', 'N/A', 'N/A', 'N/A', 'N/A', 'N/A']} />}
          </Table>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>17. Research Guidance:</Text>
          <Table headers={[
            { label: 'S.No', width: '8%'},
            { label: 'Student Name', width: '22%'},
            { label: 'Thesis Title', width: '25%'},
            { label: 'Joint Supervisors', width: '20%'},
            { label: 'Level', width: '10%'},
            { label: 'Status', width: '15%'},
          ]}>
            {formData.researchGuidance.length > 0 ? formData.researchGuidance.map((item, i) => (
              <TableRow key={i} widths={['8%', '22%', '25%', '20%', '10%', '15%']} items={[i+1, item.studentName, item.thesisTitle, item.jointSupervisors, item.level, item.status]} />
            )) : <TableRow widths={['8%', '22%', '25%', '20%', '10%', '15%']} items={['N/A', 'N/A', 'N/A', 'N/A', 'N/A', 'N/A']} />}
          </Table>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>18. Membership of Professional Bodies/ National/ International Committees:</Text>
          <Table headers={[
            { label: 'S.No', width: '10%'},
            { label: 'Body', width: '50%'},
            { label: 'Membership ID', width: '40%'},
          ]}>
            {formData.professionalMemberships.length > 0 ? formData.professionalMemberships.map((item, i) => (
              <TableRow key={i} widths={['10%', '50%', '40%']} items={[i+1, item.body, item.membershipId]} />
            )) : <TableRow widths={['10%', '50%', '40%']} items={['N/A', 'N/A', 'N/A']} />}
          </Table>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>19. Any Other Information:</Text>
          <Table headers={[
            { label: 'S.No', width: '8%'},
            { label: 'Type', width: '20%'},
            { label: 'Description', width: '52%'},
            { label: 'Score', width: '20%'},
          ]}>
            {formData.otherInformation && formData.otherInformation.length > 0 ? formData.otherInformation.map((item, i) => (
              <TableRow key={i} widths={['8%', '20%', '52%', '20%']} items={[i+1, item.type, item.description, item.selfAssessedScore]} />
            )) : <TableRow widths={['8%', '20%', '52%', '20%']} items={['N/A', 'N/A', 'N/A', 'N/A']} />}
          </Table>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>20. List of Enclosures:</Text>
          <Text style={styles.fullWidthValue}>{formData.enclosures || 'N/A'}</Text>
        </View>

        <View style={styles.section} break>
          <Text style={styles.subSectionTitle}>Certification:</Text>
          <Text>Certified that the above data is correct and I shall be responsible for any inaccurate/incorrect data and shall be liable for suitable action for the same, as decided by the authorities.</Text>
          <View style={{...styles.fullWidthValue, marginTop: 40}}><Text>Signature of Faculty with Date</Text></View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>For Official Use</Text>
          <Text>Overall Remarks of HoD: Total API Score as verified by me is ___________________.</Text>
          <View style={{...styles.fullWidthValue, marginTop: 40}}><Text>(Signature of HoD with Date)</Text></View>
          <Text>Overall Remarks of Dean (Academic & Research), including students Feedback:</Text>
          <View style={{...styles.fullWidthValue, marginTop: 40}}><Text>(Signature of Dean (A & R))</Text></View>
          <Text>Remarks of Vice Chancellor:</Text>
          <View style={{...styles.fullWidthValue, marginTop: 40}}><Text>(Signature of VC)</Text></View>
        </View>
      </Page>
    </Document>
  );
}
