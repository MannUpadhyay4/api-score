import { Plus, Trash2, Users, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { ContributionActivity } from '@/types/form';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Textarea } from '@/components/ui/textarea';

type ContributionType = 'student' | 'departmental' | 'institute';

interface ContributionsSectionProps {
  type: ContributionType;
  activities: ContributionActivity[];
  onChange: (activities: ContributionActivity[]) => void;
  reviewMode?: boolean;
}

const typeConfig = {
  student: {
    title: 'Item 13(A): Student Extra & Co-Curricular Activities',
    icon: Users,
    tooltip: '5 API per activity, 10 API for lead role. Max 20 API.',
    showLeadRole: true,
    showCapacity: false,
  },
  departmental: {
    title: 'Item 13(B): Departmental Activities & Development',
    icon: Users,
    tooltip: '5 API as In-charge/Chairman, 3 API as Member. Max 20 API.',
    showLeadRole: false,
    showCapacity: true,
  },
  institute: {
    title: 'Item 13(C): Institute Activities & Development',
    icon: Users,
    tooltip: '10 API for Director/Dean/HoD positions, 5 API for committee membership. Max 20 API.',
    showLeadRole: true,
    showCapacity: false,
  },
};

export function ContributionsSection({ type, activities, onChange, reviewMode = false }: ContributionsSectionProps) {
  const config = typeConfig[type];
  const IconComponent = config.icon;

  const addActivity = () => {
    const newActivity: ContributionActivity = {
      id: crypto.randomUUID(),
      activity: '',
      selfAssessedScore: type === 'departmental' ? 3 : 5,
    };
    onChange([...activities, newActivity]);
  };

  const updateActivity = (id: string, updates: Partial<ContributionActivity>) => {
    onChange(
      activities.map((a) => {
        if (a.id === id) {
          const updated = { ...a, ...updates };
          if (!reviewMode) {
            // Auto-calculate score
            if (type === 'student' || type === 'institute') {
              updated.selfAssessedScore = updated.isLeadRole ? 10 : 5;
            } else if (type === 'departmental') {
              updated.selfAssessedScore = updated.capacity === 'incharge_chairman' ? 5 : 3;
            }
          }
          return updated;
        }
        return a;
      })
    );
  };

  const removeActivity = (id: string) => {
    onChange(activities.filter((a) => a.id !== id));
  };

  const totalScore = Math.min(
    activities.reduce((sum, a) => sum + a.selfAssessedScore, 0),
    20
  );

  return (
    <div className="form-section animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h2 className="form-section-title mb-0">
          <IconComponent className="w-5 h-5 text-primary" />
          {config.title}
        </h2>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon">
              <Info className="w-4 h-4 text-muted-foreground" />
            </Button>
          </TooltipTrigger>
          <TooltipContent className="max-w-sm">
            <p className="text-xs">{config.tooltip}</p>
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="mb-4 p-3 rounded-lg bg-accent/10 border border-accent/20">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">Total API Score</span>
          <span className="api-score-badge">{totalScore}/20</span>
        </div>
      </div>

      <div className="space-y-3">
        {activities.map((activity, index) => (
          <div
            key={activity.id}
            className="flex flex-col gap-3 p-3 rounded-lg border border-border bg-muted/30"
          >
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-muted-foreground w-6">
                {index + 1}.
              </span>
              <div className="flex-1">
                <Input
                  value={activity.activity}
                  onChange={(e) => updateActivity(activity.id, { activity: e.target.value })}
                  className="form-input"
                  placeholder="Describe the activity..."
                  readOnly={reviewMode}
                />
              </div>

              {config.showLeadRole && (
                <div className="flex items-center gap-2">
                  <Checkbox
                    id={`lead-${activity.id}`}
                    checked={activity.isLeadRole}
                    onCheckedChange={(checked) =>
                      updateActivity(activity.id, { isLeadRole: !!checked })
                    }
                    disabled={reviewMode}
                  />
                  <Label htmlFor={`lead-${activity.id}`} className="text-sm whitespace-nowrap cursor-pointer">
                    Lead Role
                  </Label>
                </div>
              )}

              {config.showCapacity && (
                <Select
                  value={activity.capacity || 'member'}
                  onValueChange={(v) =>
                    updateActivity(activity.id, { capacity: v as 'incharge_chairman' | 'member' })
                  }
                  disabled={reviewMode}
                >
                  <SelectTrigger className="form-input w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="incharge_chairman">In-charge/Chairman</SelectItem>
                    <SelectItem value="member">Member</SelectItem>
                  </SelectContent>
                </Select>
              )}

                                        <span className="text-sm font-semibold text-primary w-16 text-right">

                                          API: {activity.selfAssessedScore}

                                        </span>

                          

                                        {reviewMode && (

                                          <div className="flex items-center gap-2">

                                              <Label className="form-label">HoD Score</Label>

                                              <Input

                                                  type="number"

                                                  value={activity.hodScore || ''}

                                                  onChange={(e) => updateActivity(activity.id, { hodScore: parseInt(e.target.value) || 0 })}

                                                  className="form-input w-20"

                                              />

                                          </div>

                                        )}

                          

                                        {!reviewMode && (

                                          <Button

                                            variant="ghost"

                                            size="icon"

                                            onClick={() => removeActivity(activity.id)}

                                            className="text-destructive hover:text-destructive"

                                          >

                                            <Trash2 className="w-4 h-4" />

                                          </Button>

                                        )}

                                      </div>

                                      {reviewMode && (

                                        <div className="pl-9">

                                          <Label className="form-label">Remarks by HoD</Label>

                                          <Textarea

                                            value={activity.hodRemarks || ''}

                                            onChange={(e) => updateActivity(activity.id, { hodRemarks: e.target.value })}

                                            className="form-input"

                                            placeholder="Enter remarks..."

                                          />

                                        </div>

                                      )}

                                    </div>
        ))}
      </div>

      {!reviewMode && (
      <Button onClick={addActivity} variant="outline" className="mt-4 w-full">
        <Plus className="w-4 h-4 mr-2" />
        Add Activity
      </Button>
      )}
    </div>
  );
}
