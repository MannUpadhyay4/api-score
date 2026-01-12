import { Plus, Trash2, GraduationCap, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { TeachingClass } from '@/types/form';
import { calculateTeachingAPIScore } from '@/utils/apiCalculations';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Textarea } from '@/components/ui/textarea';

interface TeachingSectionProps {
  title: string;
  semester: 'odd' | 'even';
  classes: TeachingClass[];
  onChange: (classes: TeachingClass[]) => void;
  reviewMode?: boolean;
}

export function TeachingSection({ title, semester, classes, onChange, reviewMode = false }: TeachingSectionProps) {
  const addClass = () => {
    const newClass: TeachingClass = {
      id: crypto.randomUUID(),
      courseCode: '',
      courseTitle: '',
      contactHoursPerWeek: 0,
      scheduledHours: 0,
      engagedHours: 0,
      selfAssessedScore: 0,
    };
    onChange([...classes, newClass]);
  };

  const updateClass = (id: string, updates: Partial<TeachingClass>) => {
    onChange(
      classes.map((c) => {
        if (c.id === id) {
          const updated = { ...c, ...updates };
          if (!reviewMode) {
            updated.selfAssessedScore = calculateTeachingAPIScore(
              updated.scheduledHours,
              updated.engagedHours
            );
          }
          return updated;
        }
        return c;
      })
    );
  };

  const removeClass = (id: string) => {
    onChange(classes.filter((c) => c.id !== id));
  };

  const totalScore = Math.min(
    classes.reduce((sum, c) => sum + c.selfAssessedScore, 0),
    30
  );

  return (
    <div className="form-section animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h2 className="form-section-title mb-0">
          <GraduationCap className="w-5 h-5 text-primary" />
          Item 12.1: {title}
        </h2>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon">
              <Info className="w-4 h-4 text-muted-foreground" />
            </Button>
          </TooltipTrigger>
          <TooltipContent className="max-w-sm">
            <p className="text-xs">
              ≥95% engaged: 25 API | 80-95%: 15-25 API (linear) | &lt;80%: 0 API<br/>
              +5 API for excess classes. Max total: 30
            </p>
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="mb-4 p-3 rounded-lg bg-accent/10 border border-accent/20">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">
            Total API Score ({semester === 'odd' ? 'Odd' : 'Even'} Semester)
          </span>
          <span className="api-score-badge">{totalScore}/30</span>
        </div>
      </div>

      {classes.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="table-header">
                <th className="table-cell text-left">Course Code</th>
                <th className="table-cell text-left">Course Title</th>
                <th className="table-cell text-center">Hrs/Week</th>
                <th className="table-cell text-center">Scheduled</th>
                <th className="table-cell text-center">Engaged</th>
                <th className="table-cell text-center">%</th>
                <th className="table-cell text-center">API</th>
                {reviewMode && <th className="table-cell text-center">HoD Score</th>}
                {reviewMode && <th className="table-cell text-left">Remarks by HoD</th>}
                <th className="table-cell text-center w-10"></th>
              </tr>
            </thead>
            <tbody>
              {classes.map((cls) => {
                const percentage =
                  cls.scheduledHours > 0
                    ? Math.round((cls.engagedHours / cls.scheduledHours) * 100)
                    : 0;

                return (
                  <tr key={cls.id} className="hover:bg-muted/50">
                    <td className="table-cell">
                      <Input
                        value={cls.courseCode}
                        onChange={(e) =>
                          updateClass(cls.id, { courseCode: e.target.value })
                        }
                        className="form-input h-8 text-sm"
                        placeholder="e.g., 19B17CI111"
                        readOnly={reviewMode}
                      />
                    </td>
                    <td className="table-cell">
                      <Input
                        value={cls.courseTitle}
                        onChange={(e) =>
                          updateClass(cls.id, { courseTitle: e.target.value })
                        }
                        className="form-input h-8 text-sm"
                        placeholder="Course title"
                        readOnly={reviewMode}
                      />
                    </td>
                    <td className="table-cell">
                      <Input
                        type="number"
                        value={cls.contactHoursPerWeek || ''}
                        onChange={(e) =>
                          updateClass(cls.id, {
                            contactHoursPerWeek: parseInt(e.target.value) || 0,
                          })
                        }
                        className="form-input h-8 text-sm text-center w-16"
                        min={0}
                        readOnly={reviewMode}
                      />
                    </td>
                    <td className="table-cell">
                      <Input
                        type="number"
                        value={cls.scheduledHours || ''}
                        onChange={(e) =>
                          updateClass(cls.id, {
                            scheduledHours: parseInt(e.target.value) || 0,
                          })
                        }
                        className="form-input h-8 text-sm text-center w-20"
                        min={0}
                        readOnly={reviewMode}
                      />
                    </td>
                    <td className="table-cell">
                      <Input
                        type="number"
                        value={cls.engagedHours || ''}
                        onChange={(e) =>
                          updateClass(cls.id, {
                            engagedHours: parseInt(e.target.value) || 0,
                          })
                        }
                        className="form-input h-8 text-sm text-center w-20"
                        min={0}
                        readOnly={reviewMode}
                      />
                    </td>
                    <td className="table-cell text-center">
                      <span
                        className={`text-sm font-medium ${
                          percentage >= 95
                            ? 'text-success'
                            : percentage >= 80
                            ? 'text-accent'
                            : 'text-destructive'
                        }`}
                      >
                        {percentage}%
                      </span>
                    </td>
                    <td className="table-cell text-center">
                      <span className="font-semibold text-primary">
                        {cls.selfAssessedScore.toFixed(1)}
                      </span>
                    </td>
                    {reviewMode && (
                        <td className="table-cell">
                            <Input
                                type="number"
                                value={cls.hodScore || ''}
                                onChange={(e) => updateClass(cls.id, { hodScore: parseInt(e.target.value) || 0 })}
                                className="form-input w-20"
                            />
                        </td>
                    )}
                    {reviewMode && (
                      <td className="table-cell">
                        <Textarea
                          value={cls.hodRemarks || ''}
                          onChange={(e) => updateClass(cls.id, { hodRemarks: e.target.value })}
                          className="form-input"
                          placeholder="Remarks"
                        />
                      </td>
                    )}
                    <td className="table-cell text-center">
                      {!reviewMode && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeClass(cls.id)}
                          className="text-destructive hover:text-destructive h-8 w-8"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {!reviewMode && (
        <Button onClick={addClass} variant="outline" className="mt-4 w-full">
          <Plus className="w-4 h-4 mr-2" />
          Add Class
        </Button>
      )}
    </div>
  );
}
