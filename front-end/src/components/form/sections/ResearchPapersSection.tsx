import { Plus, Trash2, FileText, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import type { ResearchPaper, PublicationCode } from '@/types/form';
import { calculateResearchPaperScore } from '@/utils/apiCalculations';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface ResearchPapersSectionProps {
  papers: ResearchPaper[];
  onChange: (papers: ResearchPaper[]) => void;
  reviewMode?: boolean;
}

const publicationCodes: { code: PublicationCode; label: string; baseScore: number }[] = [
  { code: 'IJ', label: 'International Journal', baseScore: 15 },
  { code: 'NJ', label: 'National Journal', baseScore: 10 },
  { code: 'OJ', label: 'Other Journal', baseScore: 7 },
  { code: 'IC', label: 'Int. Conference Proc.', baseScore: 10 },
  { code: 'NC', label: 'National Conference Proc.', baseScore: 8 },
  { code: 'LC', label: 'Local/Regional Conf.', baseScore: 6 },
  { code: 'PN', label: 'Presented Not Published', baseScore: 4 },
  { code: 'OA', label: 'Only Abstract Published', baseScore: 2 },
];

export function ResearchPapersSection({ papers, onChange, reviewMode = false }: ResearchPapersSectionProps) {
  const addPaper = () => {
    const newPaper: ResearchPaper = {
      id: crypto.randomUUID(),
      authors: '',
      title: '',
      publicationCode: 'IC',
      authorPosition: 'first_principal',
      totalAuthors: 1,
      selfAssessedScore: 0,
    };
    onChange([...papers, newPaper]);
  };

  const updatePaper = (id: string, updates: Partial<ResearchPaper>) => {
    onChange(
      papers.map((p) => {
        if (p.id === id) {
          const updated = { ...p, ...updates };
          if (!reviewMode) {
            updated.selfAssessedScore = calculateResearchPaperScore(updated);
          }
          return updated;
        }
        return p;
      })
    );
  };

  const removePaper = (id: string) => {
    onChange(papers.filter((p) => p.id !== id));
  };

  const totalScore = Math.min(
    papers.reduce((sum, p) => sum + p.selfAssessedScore, 0),
    60
  );

  return (
    <div className="form-section animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h2 className="form-section-title mb-0">
          <FileText className="w-5 h-5 text-primary" />
          Item 14: Research Papers Published/Presented
        </h2>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon">
              <Info className="w-4 h-4 text-muted-foreground" />
            </Button>
          </TooltipTrigger>
          <TooltipContent className="max-w-sm">
            <p className="text-xs">
              IJ: 15 | NJ: 10 | IC: 10 | NC: 8 | LC: 6<br/>
              +5 for indexed, +10/15/25 for impact factor 1-2/2-5/5+<br/>
              Max total: 60 API
            </p>
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="mb-4 p-3 rounded-lg bg-accent/10 border border-accent/20">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">Total API Score</span>
          <span className="api-score-badge">{totalScore.toFixed(1)}/60</span>
        </div>
      </div>

      <div className="space-y-4">
        {papers.map((paper, index) => (
          <div
            key={paper.id}
            className="p-4 rounded-lg border border-border bg-muted/30"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">
                Paper #{index + 1}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-primary">
                  API: {paper.selfAssessedScore.toFixed(1)}
                </span>
                {reviewMode && (
                    <div className="flex items-center gap-2">
                        <Label className="form-label">HoD Score</Label>
                        <Input
                            type="number"
                            value={paper.hodScore || ''}
                            onChange={(e) => updatePaper(paper.id, { hodScore: parseInt(e.target.value) || 0 })}
                            className="form-input w-20"
                        />
                    </div>
                )}
                {!reviewMode && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removePaper(paper.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="md:col-span-2 lg:col-span-3">
                <Label className="form-label">Authors (in order as in publication)</Label>
                <Input
                  value={paper.authors}
                  onChange={(e) => updatePaper(paper.id, { authors: e.target.value })}
                  className="form-input"
                  placeholder="e.g., Author1, Author2, Author3"
                  readOnly={reviewMode}
                />
              </div>

              <div className="md:col-span-2 lg:col-span-3">
                <Label className="form-label">Title and Complete Reference (IEEE Style)</Label>
                <Textarea
                  value={paper.title}
                  onChange={(e) => updatePaper(paper.id, { title: e.target.value })}
                  className="form-input min-h-[80px]"
                  placeholder="Full citation in IEEE format..."
                  readOnly={reviewMode}
                />
              </div>

              <div>
                <Label className="form-label">Publication Type</Label>
                <Select
                  value={paper.publicationCode}
                  onValueChange={(v) =>
                    updatePaper(paper.id, { publicationCode: v as PublicationCode })
                  }
                  disabled={reviewMode}
                >
                  <SelectTrigger className="form-input">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {publicationCodes.map((pc) => (
                      <SelectItem key={pc.code} value={pc.code}>
                        {pc.code} - {pc.label} ({pc.baseScore} pts)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="form-label">Your Author Position</Label>
                <Select
                  value={paper.authorPosition}
                  onValueChange={(v) =>
                    updatePaper(paper.id, { authorPosition: v as ResearchPaper['authorPosition'] })
                  }
                  disabled={reviewMode}
                >
                  <SelectTrigger className="form-input">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="first_principal">First/Principal Author</SelectItem>
                    <SelectItem value="corresponding">Corresponding/Supervisor/Mentor</SelectItem>
                    <SelectItem value="other">Other Author</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="form-label">Total Authors</Label>
                <Input
                  type="number"
                  value={paper.totalAuthors}
                  onChange={(e) =>
                    updatePaper(paper.id, { totalAuthors: parseInt(e.target.value) || 1 })
                  }
                  className="form-input"
                  min={1}
                  readOnly={reviewMode}
                />
              </div>

              <div className="flex items-center gap-4 pt-6">
                <div className="flex items-center gap-2">
                  <Checkbox
                    id={`indexed-${paper.id}`}
                    checked={paper.isIndexed}
                    onCheckedChange={(checked) =>
                      updatePaper(paper.id, { isIndexed: !!checked })
                    }
                    disabled={reviewMode}
                  />
                  <Label htmlFor={`indexed-${paper.id}`} className="text-sm cursor-pointer">
                    Indexed Journal (+5)
                  </Label>
                </div>
              </div>

              <div>
                <Label className="form-label">Impact Factor (if any)</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={paper.impactFactor || ''}
                  onChange={(e) =>
                    updatePaper(paper.id, { impactFactor: parseFloat(e.target.value) || undefined })
                  }
                  className="form-input"
                  placeholder="e.g., 8.171"
                  readOnly={reviewMode}
                />
              </div>
            </div>
            {reviewMode && (
              <div className="mt-4">
                <Label className="form-label">Remarks by HoD</Label>
                <Textarea
                  value={paper.hodRemarks || ''}
                  onChange={(e) => updatePaper(paper.id, { hodRemarks: e.target.value })}
                  className="form-input"
                  placeholder="Enter remarks..."
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {!reviewMode && (
        <Button onClick={addPaper} variant="outline" className="mt-4 w-full">
          <Plus className="w-4 h-4 mr-2" />
          Add Research Paper
        </Button>
      )}
    </div>
  );
}
