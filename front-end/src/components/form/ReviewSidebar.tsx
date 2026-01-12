import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { APIScoreCard } from './APIScoreCard';
import { APIScores } from '@/types/form';

interface ReviewSidebarProps {
  scores: APIScores;
  onApprove: () => void;
  onReject: () => void;
  onFinalCommentsChange: (comments: string) => void;
  finalComments: string;
}

export function ReviewSidebar({
  scores,
  onApprove,
  onReject,
  onFinalCommentsChange,
  finalComments,
}: ReviewSidebarProps) {
  return (
    <div className="space-y-6">
      <APIScoreCard scores={scores} title="Verified API Scores" />
      <Card>
        <CardHeader>
          <CardTitle>Final Review</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="final-comments">Overall Remarks</Label>
            <Textarea
              id="final-comments"
              value={finalComments}
              onChange={(e) => onFinalCommentsChange(e.target.value)}
              placeholder="Provide overall remarks on the self-assessment..."
              className="min-h-[120px]"
            />
          </div>
          <div className="flex gap-2">
            <Button onClick={onApprove} className="flex-1">
              Approve
            </Button>
            <Button onClick={onReject} variant="destructive" className="flex-1">
              Reject
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
