import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award } from 'lucide-react';
import type { APIScores } from '@/types/form';

interface APIScoreCardProps {
  scores: APIScores;
}

export function APIScoreCard({ scores }: APIScoreCardProps) {
  const scoreItems = [
    { label: 'Courses/Programs', value: scores.courses.toFixed(1) },
    { label: 'Teaching (Odd Sem)', value: scores.teachingOdd.toFixed(1), max: 30 },
    { label: 'Teaching (Even Sem)', value: scores.teachingEven.toFixed(1), max: 30 },
    { label: 'Knowledge Resources', value: scores.knowledgeResources.toFixed(1), max: 35 },
    { label: 'Guidance & Examination', value: (scores.projectGuidance + scores.examinationDuties).toFixed(1), max: 30 },
    { label: 'Student Activities', value: scores.studentActivities.toFixed(1), max: 20 },
    { label: 'Departmental Activities', value: scores.departmentalActivities.toFixed(1), max: 20 },
    { label: 'Institute Activities', value: scores.instituteActivities.toFixed(1), max: 20 },
    { label: 'Research Papers', value: scores.researchPapers.toFixed(1), max: 60 },
    { label: 'Research Guidance', value: scores.researchGuidance.toFixed(1) },
    { label: 'Memberships', value: scores.professionalMemberships.toFixed(1), max: 20 },
  ];

  return (
    <Card className="sticky top-4">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">Total API Score</CardTitle>
        <Award className="w-5 h-5 text-accent" />
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold text-primary mb-4">{scores.total.toFixed(1)}</div>
        <div className="space-y-2">
          {scoreItems.map((item) => (
            <div key={item.label} className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">{item.label}</span>
              <div className="font-medium text-foreground">
                {item.value}
                {item.max && <span className="text-xs text-muted-foreground">/{item.max}</span>}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
