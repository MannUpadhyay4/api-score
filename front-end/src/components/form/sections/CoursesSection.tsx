import { Plus, Trash2, BookOpen, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import type { Course } from '@/types/form';
import { calculateCourseAPIScore } from '@/utils/apiCalculations';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Textarea } from '@/components/ui/textarea';

interface CoursesSectionProps {
  courses: Course[];
  onChange: (courses: Course[]) => void;
  reviewMode?: boolean;
}

export function CoursesSection({ courses, onChange, reviewMode = false }: CoursesSectionProps) {
  const addCourse = () => {
    const newCourse: Course = {
      id: crypto.randomUUID(),
      title: '',
      dates: '',
      sponsoringAgency: '',
      attendedOrOrganized: 'attended',
      programDuration: 'less_than_week',
      programType: 'fdp',
      selfAssessedScore: 0,
    };
    onChange([...courses, newCourse]);
  };

  const updateCourse = (id: string, updates: Partial<Course>) => {
    onChange(
      courses.map((c) => {
        if (c.id === id) {
          const updated = { ...c, ...updates };
          if (!reviewMode) {
            updated.selfAssessedScore = calculateCourseAPIScore(updated);
          }
          return updated;
        }
        return c;
      })
    );
  };

  const removeCourse = (id: string) => {
    onChange(courses.filter((c) => c.id !== id));
  };

  const totalScore = courses.reduce((sum, c) => sum + c.selfAssessedScore, 0);

  return (
    <div className="form-section animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h2 className="form-section-title mb-0">
          <BookOpen className="w-5 h-5 text-primary" />
          Item 11: Orientation/Refresher Courses, FDPs, Seminars, etc.
        </h2>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon">
              <Info className="w-4 h-4 text-muted-foreground" />
            </Button>
          </TooltipTrigger>
          <TooltipContent className="max-w-sm">
            <p className="text-xs">
              <strong>Attended:</strong> 1/3/5 API for &lt;1 week/1 week/2+ weeks.<br/>
              <strong>Organized:</strong> 5/10/20 API + 5 for Chief Organizer.
            </p>
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="mb-4 p-3 rounded-lg bg-accent/10 border border-accent/20">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">
            Total API Score for Courses
          </span>
          <span className="api-score-badge">{totalScore}</span>
        </div>
      </div>

      <div className="space-y-4">
        {courses.map((course, index) => (
          <div
            key={course.id}
            className="p-4 rounded-lg border border-border bg-muted/30"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">
                Course #{index + 1}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-primary">
                  API: {course.selfAssessedScore}
                </span>
                {reviewMode && (
                    <div className="flex items-center gap-2">
                        <Label className="form-label">HoD Score</Label>
                        <Input
                            type="number"
                            value={course.hodScore || ''}
                            onChange={(e) => updateCourse(course.id, { hodScore: parseInt(e.target.value) || 0 })}
                            className="form-input w-20"
                        />
                    </div>
                )}
                {!reviewMode && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeCourse(course.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="md:col-span-2 lg:col-span-3">
                <Label className="form-label">Title</Label>
                <Input
                  value={course.title}
                  onChange={(e) => updateCourse(course.id, { title: e.target.value })}
                  className="form-input"
                  placeholder="e.g., FDP on AI/ML/DL"
                  readOnly={reviewMode}
                />
              </div>

              <div>
                <Label className="form-label">Dates/Duration</Label>
                <Input
                  value={course.dates}
                  onChange={(e) => updateCourse(course.id, { dates: e.target.value })}
                  className="form-input"
                  placeholder="e.g., 20-02-23 to 24-02-23"
                  readOnly={reviewMode}
                />
              </div>

              <div>
                <Label className="form-label">Sponsoring Agency & Place</Label>
                <Input
                  value={course.sponsoringAgency}
                  onChange={(e) =>
                    updateCourse(course.id, { sponsoringAgency: e.target.value })
                  }
                  className="form-input"
                  placeholder="e.g., NIT, Jalandhar"
                  readOnly={reviewMode}
                />
              </div>

              <div>
                <Label className="form-label">Program Type</Label>
                <Select
                  value={course.programType}
                  onValueChange={(v) => updateCourse(course.id, { programType: v as Course['programType'] })}
                  disabled={reviewMode}
                >
                  <SelectTrigger className="form-input">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="orientation">Orientation</SelectItem>
                    <SelectItem value="refresher">Refresher Course</SelectItem>
                    <SelectItem value="summer_winter_school">Summer/Winter School</SelectItem>
                    <SelectItem value="fdp">Faculty Development Programme</SelectItem>
                    <SelectItem value="seminar_conference_workshop">Seminar/Conference/Workshop</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="form-label">Attended / Organized</Label>
                <Select
                  value={course.attendedOrOrganized}
                  onValueChange={(v) =>
                    updateCourse(course.id, { attendedOrOrganized: v as 'attended' | 'organized' })
                  }
                  disabled={reviewMode}
                >
                  <SelectTrigger className="form-input">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="attended">Attended</SelectItem>
                    <SelectItem value="organized">Organized</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="form-label">Program Duration</Label>
                <Select
                  value={course.programDuration}
                  onValueChange={(v) =>
                    updateCourse(course.id, { programDuration: v as Course['programDuration'] })
                  }
                  disabled={reviewMode}
                >
                  <SelectTrigger className="form-input">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="less_than_week">Less than 1 week</SelectItem>
                    <SelectItem value="one_week">1 week</SelectItem>
                    <SelectItem value="two_plus_weeks">2+ weeks</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {course.attendedOrOrganized === 'organized' && (
                <div>
                  <Label className="form-label">Organizer Role</Label>
                  <Select
                    value={course.organizerRole || 'member'}
                    onValueChange={(v) =>
                      updateCourse(course.id, { organizerRole: v as 'chief' | 'member' })
                    }
                    disabled={reviewMode}
                  >
                    <SelectTrigger className="form-input">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="chief">Chief/Principal Organizer</SelectItem>
                      <SelectItem value="member">Member</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {course.programType === 'seminar_conference_workshop' && course.attendedOrOrganized === 'attended' && (
                <div className="flex items-center gap-2 pt-6">
                  <Checkbox
                    id={`presentation-${course.id}`}
                    checked={course.withPresentation}
                    onCheckedChange={(checked) =>
                      updateCourse(course.id, { withPresentation: !!checked })
                    }
                    disabled={reviewMode}
                  />
                  <Label htmlFor={`presentation-${course.id}`} className="text-sm cursor-pointer">
                    With Presentation
                  </Label>
                </div>
              )}
            </div>
            {reviewMode && (
              <div className="mt-4">
                <Label className="form-label">Remarks by HoD</Label>
                <Textarea
                  value={course.hodRemarks || ''}
                  onChange={(e) => updateCourse(course.id, { hodRemarks: e.target.value })}
                  className="form-input"
                  placeholder="Enter remarks..."
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {!reviewMode && (
        <Button onClick={addCourse} variant="outline" className="mt-4 w-full">
          <Plus className="w-4 h-4 mr-2" />
          Add Course/Program
        </Button>
      )}
    </div>
  );
}
