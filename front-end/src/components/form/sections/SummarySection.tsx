import { Award, User, BookOpen, GraduationCap, FileText, Users, Printer, Download, Plus, Trash2, Info } from 'lucide-react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import type { FormData, APIScores, OtherAchievement } from '@/types/form';
import { PdfDocument } from '@/components/pdf/PdfDocument';
import { calculateOtherInformationScore } from '@/utils/apiCalculations';

interface SummarySectionProps {
  formData: FormData;
  scores: APIScores;
  onOtherInfoChange: (achievements: OtherAchievement[]) => void;
  onEnclosuresChange: (value: string) => void;
  onPrint: () => void;
  onJsonDownload: () => void;
}

function OtherAchievementsSection({
  achievements,
  onChange,
}: {
  achievements: OtherAchievement[];
  onChange: (achievements: OtherAchievement[]) => void;
}) {
  const addAchievement = () => {
    const newAch: OtherAchievement = {
      id: crypto.randomUUID(),
      type: 'other',
      description: '',
      selfAssessedScore: 0,
    };
    onChange([...(achievements || []), newAch]);
  };

  const updateAchievement = (id: string, updates: Partial<OtherAchievement>) => {
    onChange(
      (achievements || []).map((a) => {
        if (a.id === id) {
          const updated = { ...a, ...updates };
          return updated;
        }
        return a;
      })
    );
  };

  const removeAchievement = (id: string) => {
    onChange((achievements || []).filter((a) => a.id !== id));
  };

  const totalScore = calculateOtherInformationScore(achievements);

  return (
    <div className="form-section animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="form-section-title mb-0">
          <FileText className="w-5 h-5 text-primary" />
          Item 19: Any Other Information
        </h3>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon">
              <Info className="w-4 h-4 text-muted-foreground" />
            </Button>
          </TooltipTrigger>
          <TooltipContent className="max-w-sm">
            <p className="text-xs">
              30 API for National patents/tech transfers/etc., 50 for International. Up to 30 for other achievements.
            </p>
          </TooltipContent>
        </Tooltip>
      </div>
      <div className="mb-4 p-3 rounded-lg bg-accent/10 border border-accent/20">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">Total API Score for Item 19</span>
          <span className="api-score-badge">{totalScore}</span>
        </div>
      </div>
      <div className="space-y-3">
        {(achievements || []).map((ach, index) => (
          <div
            key={ach.id}
            className="flex items-start gap-3 p-3 rounded-lg border border-border bg-muted/30"
          >
            <span className="text-sm font-medium text-muted-foreground w-6 mt-2">
              {index + 1}.
            </span>
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <Label className="form-label text-xs">Type</Label>
                <Select
                  value={ach.type}
                  onValueChange={(v) => updateAchievement(ach.id, { type: v as OtherAchievement['type'], level: undefined })}
                >
                  <SelectTrigger className="form-input h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="patent">Patent</SelectItem>
                    <SelectItem value="technology_transfer">Technology Transfer</SelectItem>
                    <SelectItem value="product">Product</SelectItem>
                    <SelectItem value="process">Process</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {ach.type !== 'other' && (
                <div>
                  <Label className="form-label text-xs">Level</Label>
                  <Select
                    value={ach.level}
                    onValueChange={(v) => updateAchievement(ach.id, { level: v as 'national' | 'international' })}
                  >
                    <SelectTrigger className="form-input h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="national">National (30 API)</SelectItem>
                      <SelectItem value="international">International (50 API)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
              <div className={ach.type === 'other' ? 'md:col-span-2' : 'md:col-span-1'}>
                <Label className="form-label text-xs">Description</Label>
                <Textarea
                  value={ach.description}
                  onChange={(e) => updateAchievement(ach.id, { description: e.target.value })}
                  className="form-input min-h-[60px]"
                  placeholder="Details of the achievement..."
                />
              </div>
              {ach.type === 'other' && (
                <div>
                  <Label className="form-label text-xs">Self-Assessed Score (max 30 total)</Label>
                  <Input
                    type="number"
                    value={ach.selfAssessedScore}
                    onChange={(e) => updateAchievement(ach.id, { selfAssessedScore: parseFloat(e.target.value) || 0 })}
                    className="form-input h-9"
                    min={0}
                    max={30}
                  />
                </div>
              )}
            </div>
            <span className="text-sm font-semibold text-primary w-16 text-right mt-2">
              API: {ach.selfAssessedScore}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => removeAchievement(ach.id)}
              className="text-destructive hover:text-destructive mt-2"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>
      <Button onClick={addAchievement} variant="outline" className="mt-4 w-full">
        <Plus className="w-4 h-4 mr-2" />
        Add Achievement
      </Button>
    </div>
  );
}

export function SummarySection({
  formData,
  scores,
  onOtherInfoChange,
  onEnclosuresChange,
  onPrint,
  onJsonDownload,
}: SummarySectionProps) {
  const { personalInfo, academicYear } = formData;
  const scoreCategories = [
    { icon: BookOpen, label: 'Courses & Programs', score: scores.courses },
    { icon: GraduationCap, label: 'Teaching (Odd Semester)', score: scores.teachingOdd, max: 30 },
    { icon: GraduationCap, label: 'Teaching (Even Semester)', score: scores.teachingEven, max: 30 },
    { icon: BookOpen, label: 'Knowledge Resources', score: scores.knowledgeResources, max: 35 },
    { icon: Users, label: 'Project Guidance & Examination', score: scores.projectGuidance + scores.examinationDuties, max: 30 },
    { icon: Users, label: 'Student Activities (13A)', score: scores.studentActivities, max: 20 },
    { icon: Users, label: 'Departmental Activities (13B)', score: scores.departmentalActivities, max: 20 },
    { icon: Users, label: 'Institute Activities (13C)', score: scores.instituteActivities, max: 20 },
    { icon: FileText, label: 'Research Papers', score: scores.researchPapers, max: 60 },
    { icon: FileText, label: 'Books & Chapters', score: scores.books },
    { icon: FileText, label: 'Research Projects', score: scores.researchProjects },
    { icon: Users, label: 'Research Guidance', score: scores.researchGuidance },
    { icon: Award, label: 'Professional Memberships', score: scores.professionalMemberships, max: 20 },
    { icon: FileText, label: 'Other Information (19)', score: scores.otherInformation },
  ];
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Summary Header */}
      <div className="form-section bg-primary text-primary-foreground">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
            <User className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-serif font-bold">{personalInfo.name || 'Faculty Name'}</h2>
            <p className="opacity-80">
              {personalInfo.department || 'Department'} • {personalInfo.presentDesignation || 'Designation'}
            </p>
            <p className="text-sm opacity-70">
              Academic Year: {academicYear.from} - {academicYear.to}
            </p>
          </div>
        </div>
      </div>
      {/* Total Score Card */}
      <div className="form-section">
        <div className="flex items-center justify-between mb-6">
          <h3 className="form-section-title mb-0">
            <Award className="w-5 h-5 text-accent" />
            Total API Score Summary
          </h3>
          <div className="text-right">
            <div className="text-4xl font-bold text-primary">{scores.total}</div>
            <div className="text-sm text-muted-foreground">Total Points</div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {scoreCategories.map((cat) => (
            <div
              key={cat.label}
              className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border"
            >
              <div className="flex items-center gap-2">
                <cat.icon className="w-4 h-4 text-primary" />
                <span className="text-sm text-foreground">{cat.label}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="font-semibold text-foreground">{cat.score.toFixed(1)}</span>
                {cat.max && (
                  <span className="text-xs text-muted-foreground">/{cat.max}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Additional Information */}
      <OtherAchievementsSection
        achievements={formData.otherInformation}
        onChange={onOtherInfoChange}
      />
      {/* Enclosures */}
      <div className="form-section">
        <h3 className="form-section-title">
          <FileText className="w-5 h-5 text-primary" />
          Item 20: List of Enclosures
        </h3>
        <Textarea
          value={formData.enclosures}
          onChange={(e) => onEnclosuresChange(e.target.value)}
          className="form-input min-h-[80px]"
          placeholder="List all supporting documents attached..."
        />
      </div>
      {/* Certification & Actions */}
      <div className="form-section">
        <div className="p-4 rounded-lg bg-muted/50 border border-border mb-6">
          <p className="text-sm text-foreground">
            <strong>Certification:</strong> I certify that the above data is correct and I shall be
            responsible for any inaccurate/incorrect data and shall be liable for suitable action
            for the same, as decided by the authorities.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <PDFDownloadLink
            document={<PdfDocument formData={formData} />}
            fileName={`self-assessment-${formData.personalInfo.name}-${formData.academicYear.from}-${formData.academicYear.to}.pdf`}
            className="flex-1"
          >
            {({ loading }) =>
              loading ? (
                <Button variant="outline" className="w-full" disabled>
                  <Download className="w-4 h-4 mr-2" />
                  Generating PDF...
                </Button>
              ) : (
                <Button variant="outline" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Export PDF
                </Button>
              )
            }
          </PDFDownloadLink>
        </div>
      </div>
      {/* HoD/Dean/VC Remarks Section (for print) */}
      <div className="form-section print-only">
        <h3 className="font-semibold mb-4">For Official Use</h3>
        <div className="space-y-6">
          <div>
            <Label className="form-label">Overall Remarks of HoD:</Label>
            <p className="mt-1">Total API Score as verified by me is ___________________.</p>
            <div className="mt-4 border-b border-dashed border-muted-foreground pb-8">
              <p className="text-right text-sm">(Signature of HoD with Date)</p>
            </div>
          </div>
          <div>
            <Label className="form-label">Overall Remarks of Dean (Academic & Research), including student Feedback:</Label>
            <div className="mt-4 border-b border-dashed border-muted-foreground pb-8">
              <p className="text-right text-sm">(Signature of Dean (A & R))</p>
            </div>
          </div>
          <div>
            <Label className="form-label">Remarks of Vice Chancellor:</Label>
            <div className="mt-4 border-b border-dashed border-muted-foreground pb-8">
              <p className="text-right text-sm">(Signature of VC)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}