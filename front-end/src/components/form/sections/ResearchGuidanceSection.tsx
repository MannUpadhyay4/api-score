import { Plus, Trash2, Users, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { ResearchGuidance } from '@/types/form';
import { calculateResearchGuidanceScore } from '@/utils/apiCalculations';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Textarea } from '@/components/ui/textarea';

interface ResearchGuidanceSectionProps {
  guidance: ResearchGuidance[];
  onChange: (guidance: ResearchGuidance[]) => void;
  reviewMode?: boolean;
}

export function ResearchGuidanceSection({ guidance, onChange, reviewMode = false }: ResearchGuidanceSectionProps) {
  const addGuidance = () => {
    const newGuidance: ResearchGuidance = {
      id: crypto.randomUUID(),
      enrollmentNo: '',
      studentName: '',
      thesisTitle: '',
      jointSupervisors: '',
      level: 'phd',
      status: 'ongoing',
      selfAssessedScore: 0,
    };
    onChange([...guidance, newGuidance]);
  };

  const updateGuidance = (id: string, updates: Partial<ResearchGuidance>) => {
    onChange(
      guidance.map((g) => {
        if (g.id === id) {
          const updated = { ...g, ...updates };
          if (!reviewMode) {
            updated.selfAssessedScore = calculateResearchGuidanceScore(updated);
          }
          return updated;
        }
        return g;
      })
    );
  };

  const removeGuidance = (id: string) => {
    onChange(guidance.filter((g) => g.id !== id));
  };

  const totalScore = guidance.reduce((sum, g) => sum + g.selfAssessedScore, 0);

  return (
    <div className="form-section animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h2 className="form-section-title mb-0">
          <Users className="w-5 h-5 text-primary" />
          Item 17: Research Guidance
        </h2>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon">
              <Info className="w-4 h-4 text-muted-foreground" />
            </Button>
          </TooltipTrigger>
          <TooltipContent className="max-w-sm">
            <p className="text-xs">
              PhD awarded: 10 | PhD submitted: 7 | Ongoing PhD &gt;6 months: 3<br/>
              M.Tech/M.Phil/DD/MS awarded: 5
            </p>
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="mb-4 p-3 rounded-lg bg-accent/10 border border-accent/20">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">Total API Score</span>
          <span className="api-score-badge">{totalScore.toFixed(1)}</span>
        </div>
      </div>

      <div className="space-y-4">
        {guidance.map((g, index) => (
          <div
            key={g.id}
            className="p-4 rounded-lg border border-border bg-muted/30"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">
                Student #{index + 1}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-primary">
                  API: {g.selfAssessedScore.toFixed(1)}
                </span>
                {reviewMode && (
                    <div className="flex items-center gap-2">
                        <Label className="form-label">HoD Score</Label>
                        <Input
                            type="number"
                            value={g.hodScore || ''}
                            onChange={(e) => updateGuidance(g.id, { hodScore: parseInt(e.target.value) || 0 })}
                            className="form-input w-20"
                        />
                    </div>
                )}
                {!reviewMode && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeGuidance(g.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <Label className="form-label">Enrollment No.</Label>
                <Input
                  value={g.enrollmentNo}
                  onChange={(e) => updateGuidance(g.id, { enrollmentNo: e.target.value })}
                  className="form-input"
                  placeholder="e.g., 21PHD001"
                  readOnly={reviewMode}
                />
              </div>

              <div>
                <Label className="form-label">Student Name</Label>
                <Input
                  value={g.studentName}
                  onChange={(e) => updateGuidance(g.id, { studentName: e.target.value })}
                  className="form-input"
                  placeholder="Full name"
                  readOnly={reviewMode}
                />
              </div>

              <div>
                <Label className="form-label">Level</Label>
                <Select
                  value={g.level}
                  onValueChange={(v) =>
                    updateGuidance(g.id, { level: v as ResearchGuidance['level'] })
                  }
                  disabled={reviewMode}
                >
                  <SelectTrigger className="form-input">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="phd">PhD</SelectItem>
                    <SelectItem value="dd">D.D.</SelectItem>
                    <SelectItem value="mtech">M.Tech</SelectItem>
                    <SelectItem value="mphil">M.Phil</SelectItem>
                    <SelectItem value="ms">M.S.</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-2 lg:col-span-3">
                <Label className="form-label">Thesis/Dissertation Title</Label>
                <Input
                  value={g.thesisTitle}
                  onChange={(e) => updateGuidance(g.id, { thesisTitle: e.target.value })}
                  className="form-input"
                  placeholder="Research title"
                  readOnly={reviewMode}
                />
              </div>

              <div>
                <Label className="form-label">Joint Supervisors (comma-separated)</Label>
                <Input
                  value={g.jointSupervisors}
                  onChange={(e) =>
                    updateGuidance(g.id, { jointSupervisors: e.target.value })
                  }
                  className="form-input"
                  placeholder="e.g., Prof. Sakshi, Prof. Harish"
                  readOnly={reviewMode}
                />
              </div>

              <div>
                <Label className="form-label">Status</Label>
                <Select
                  value={g.status}
                  onValueChange={(v) =>
                    updateGuidance(g.id, { status: v as ResearchGuidance['status'] })
                  }
                  disabled={reviewMode}
                >
                  <SelectTrigger className="form-input">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="completed">Completed (Degree Awarded)</SelectItem>
                    <SelectItem value="submitted">Thesis Submitted</SelectItem>
                    <SelectItem value="ongoing">Ongoing</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {g.status === 'ongoing' && (
                <div>
                  <Label className="form-label">Duration (months)</Label>
                  <Input
                    type="number"
                    value={g.ongoingDuration || ''}
                    onChange={(e) =>
                      updateGuidance(g.id, { ongoingDuration: parseInt(e.target.value) || 0 })
                    }
                    className="form-input"
                    min={0}
                    placeholder="e.g., 12"
                    readOnly={reviewMode}
                  />
                </div>
              )}
            </div>
            {reviewMode && (
              <div className="mt-4">
                <Label className="form-label">Remarks by HoD</Label>
                <Textarea
                  value={g.hodRemarks || ''}
                  onChange={(e) => updateGuidance(g.id, { hodRemarks: e.target.value })}
                  className="form-input"
                  placeholder="Enter remarks..."
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {!reviewMode && (
        <Button onClick={addGuidance} variant="outline" className="mt-4 w-full">
          <Plus className="w-4 h-4 mr-2" />
          Add Research Guidance Entry
        </Button>
      )}
    </div>
  );
}
