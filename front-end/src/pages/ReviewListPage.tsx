import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useAuthStore } from '@/store/auth';

const mockForms = [
  { id: '1', employeeName: 'Dr. Kushal Kanwar', status: 'Submitted', date: '2024-07-28' },
  { id: '2', employeeName: 'Dr. John Doe', status: 'Approved (HOD)', date: '2024-07-27' },
  { id: '3', employeeName: 'Dr. Jane Smith', status: 'Rejected (HOD)', date: '2024-07-26' },
  { id: '4', employeeName: 'Dr. Peter Jones', status: 'Submitted', date: '2024-07-25' },
];

export function ReviewListPage() {
  const navigate = useNavigate();
  const role = useAuthStore((state) => state.role);

  const handleRowClick = (formId: string) => {
    navigate(`/review/${formId}`);
  };

  const getStatusVariant = (status: string) => {
    if (status.startsWith('Approved')) return 'success';
    if (status.startsWith('Rejected')) return 'destructive';
    return 'default';
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Review Forms ({role})</h1>
      <Card>
        <CardHeader>
          <CardTitle>Submitted Self-Assessment Forms</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee Name</TableHead>
                <TableHead>Submission Date</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockForms.map((form) => (
                <TableRow
                  key={form.id}
                  onClick={() => handleRowClick(form.id)}
                  className="cursor-pointer"
                >
                  <TableCell className="font-medium">{form.employeeName}</TableCell>
                  <TableCell>{form.date}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={getStatusVariant(form.status)}>{form.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
