import { Plus, Trash2, Award, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { ProfessionalMembership } from '@/types/form';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Textarea } from '@/components/ui/textarea';

interface MembershipsSectionProps {
  memberships: ProfessionalMembership[];
  onChange: (memberships: ProfessionalMembership[]) => void;
  reviewMode?: boolean;
}

export function MembershipsSection({ memberships, onChange, reviewMode = false }: MembershipsSectionProps) {
  const addMembership = () => {
    const newMembership: ProfessionalMembership = {
      id: crypto.randomUUID(),
      body: '',
      membershipId: '',
      role: 'member',
      selfAssessedScore: 7,
    };
    onChange([...memberships, newMembership]);
  };

  const updateMembership = (id: string, updates: Partial<ProfessionalMembership>) => {
    onChange(
      memberships.map((m) => {
        if (m.id === id) {
          const updated = { ...m, ...updates };
          if (!reviewMode) {
            updated.selfAssessedScore = updated.role === 'chairman' ? 10 : 7;
          }
          return updated;
        }
        return m;
      })
    );
  };

  const removeMembership = (id: string) => {
    onChange(memberships.filter((m) => m.id !== id));
  };

  const totalScore = Math.min(
    memberships.reduce((sum, m) => sum + m.selfAssessedScore, 0),
    20
  );

  return (
    <div className="form-section animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h2 className="form-section-title mb-0">
          <Award className="w-5 h-5 text-primary" />
          Item 18: Professional Body Memberships
        </h2>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon">
              <Info className="w-4 h-4 text-muted-foreground" />
            </Button>
          </TooltipTrigger>
          <TooltipContent className="max-w-sm">
            <p className="text-xs">
              7 API per membership, 10 API per Chairmanship. Max 20 API.
            </p>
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
        {memberships.map((membership, index) => (
          <div
            key={membership.id}
            className="flex flex-col gap-3 p-3 rounded-lg border border-border bg-muted/30"
          >
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-muted-foreground w-6">
                {index + 1}.
              </span>

              <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <Label className="form-label text-xs">Professional Body</Label>
                  <Input
                    value={membership.body}
                    onChange={(e) => updateMembership(membership.id, { body: e.target.value })}
                    className="form-input h-9"
                    placeholder="e.g., ACM, IEEE, SIAM"
                    readOnly={reviewMode}
                  />
                </div>

                <div>
                  <Label className="form-label text-xs">Membership ID/Number</Label>
                  <Input
                    value={membership.membershipId}
                    onChange={(e) =>
                      updateMembership(membership.id, { membershipId: e.target.value })
                    }
                    className="form-input h-9"
                    placeholder="e.g., 7452111"
                    readOnly={reviewMode}
                  />
                </div>

                <div>
                  <Label className="form-label text-xs">Role</Label>
                  <Select
                    value={membership.role}
                    onValueChange={(v) =>
                      updateMembership(membership.id, { role: v as 'member' | 'chairman' })
                    }
                    disabled={reviewMode}
                  >
                    <SelectTrigger className="form-input h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="member">Member (7 API)</SelectItem>
                      <SelectItem value="chairman">Chairman (10 API)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

                          <span className="text-sm font-semibold text-primary w-16 text-right">
                            API: {membership.selfAssessedScore}
                          </span>
              
                          {reviewMode && (
                              <div className="flex items-center gap-2">
                                  <Label className="form-label">HoD Score</Label>
                                  <Input
                                      type="number"
                                      value={membership.hodScore || ''}
                                      onChange={(e) => updateMembership(membership.id, { hodScore: parseInt(e.target.value) || 0 })}
                                      className="form-input w-20"
                                  />
                              </div>
                          )}
              
                          {!reviewMode && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeMembership(membership.id)}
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
                                value={membership.hodRemarks || ''}
                                onChange={(e) => updateMembership(membership.id, { hodRemarks: e.target.value })}
                                className="form-input"
                                placeholder="Enter remarks..."
                              />
                            </div>
                        )}          </div>
        ))}
      </div>

      {!reviewMode && (
        <Button onClick={addMembership} variant="outline" className="mt-4 w-full">
          <Plus className="w-4 h-4 mr-2" />
          Add Professional Membership
        </Button>
      )}
    </div>
  );
}
