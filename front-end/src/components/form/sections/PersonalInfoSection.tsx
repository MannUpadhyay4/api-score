import { User } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { PersonalInfo } from '@/types/form';

interface PersonalInfoSectionProps {
  data: PersonalInfo;
  academicYear: { from: number; to: number };
  onChange: (data: PersonalInfo) => void;
  onAcademicYearChange: (year: { from: number; to: number }) => void;
  reviewMode?: boolean;
}

export function PersonalInfoSection({
  data,
  academicYear,
  onChange,
  onAcademicYearChange,
  reviewMode = false,
}: PersonalInfoSectionProps) {
  const handleChange = (field: keyof PersonalInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="form-section animate-fade-in">
      <h2 className="form-section-title">
        <User className="w-5 h-5 text-primary" />
        Personal Information (Items 1-10)
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <Label className="form-label">Academic Year</Label>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              value={academicYear.from}
              onChange={(e) =>
                onAcademicYearChange({ ...academicYear, from: parseInt(e.target.value) })
              }
              className="form-input w-24"
              min={2000}
              max={2100}
              readOnly={reviewMode}
            />
            <span className="text-muted-foreground">-</span>
            <Input
              type="number"
              value={academicYear.to}
              onChange={(e) =>
                onAcademicYearChange({ ...academicYear, to: parseInt(e.target.value) })
              }
              className="form-input w-24"
              min={2000}
              max={2100}
              readOnly={reviewMode}
            />
          </div>
        </div>

        <div>
          <Label className="form-label">1. Name</Label>
          <Input
            value={data.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className="form-input"
            placeholder="Enter full name"
            readOnly={reviewMode}
          />
        </div>

        <div>
          <Label className="form-label">2. Department</Label>
          <Input
            value={data.department}
            onChange={(e) => handleChange('department', e.target.value)}
            className="form-input"
            placeholder="e.g., CSE & IT"
            readOnly={reviewMode}
          />
        </div>

        <div>
          <Label className="form-label">3. Qualifications</Label>
          <Input
            value={data.qualifications}
            onChange={(e) => handleChange('qualifications', e.target.value)}
            className="form-input"
            placeholder="e.g., PhD"
            readOnly={reviewMode}
          />
        </div>

        <div>
          <Label className="form-label">4. Present Designation</Label>
          <Input
            value={data.presentDesignation}
            onChange={(e) => handleChange('presentDesignation', e.target.value)}
            className="form-input"
            placeholder="e.g., AP (SG)"
            readOnly={reviewMode}
          />
        </div>

        <div>
          <Label className="form-label">5. University Joining Date</Label>
          <Input
            type="date"
            value={data.universityJoiningDate}
            onChange={(e) => handleChange('universityJoiningDate', e.target.value)}
            className="form-input"
            readOnly={reviewMode}
          />
        </div>

        <div>
          <Label className="form-label">6. First Designation</Label>
          <Input
            value={data.firstDesignation}
            onChange={(e) => handleChange('firstDesignation', e.target.value)}
            className="form-input"
            placeholder="e.g., AP (SG)"
            readOnly={reviewMode}
          />
        </div>

        <div className="md:col-span-2">
          <Label className="form-label">7. Present Pay Scale & Pay</Label>
          <Input
            value={data.payScaleAndPay}
            onChange={(e) => handleChange('payScaleAndPay', e.target.value)}
            className="form-input"
            placeholder="e.g., 32500 (Basic), 119758 (Gross)"
            readOnly={reviewMode}
          />
        </div>

        <div className="md:col-span-2">
          <Label className="form-label">8. Areas of Specialization and Current Interest</Label>
          <Textarea
            value={data.areasOfSpecialization}
            onChange={(e) => handleChange('areasOfSpecialization', e.target.value)}
            className="form-input min-h-[80px]"
            placeholder="e.g., Complex Systems and Machine Learning"
            readOnly={reviewMode}
          />
        </div>

        <div className="md:col-span-2">
          <Label className="form-label">9. Additional Qualification Acquired During the Year</Label>
          <Textarea
            value={data.additionalQualification}
            onChange={(e) => handleChange('additionalQualification', e.target.value)}
            className="form-input min-h-[80px]"
            placeholder="Enter details or NA"
            readOnly={reviewMode}
          />
        </div>

        <div className="md:col-span-2">
          <Label className="form-label">10. Pursuing Higher Studies (Give full details)</Label>
          <Textarea
            value={data.pursuingHigherStudies}
            onChange={(e) => handleChange('pursuingHigherStudies', e.target.value)}
            className="form-input min-h-[80px]"
            placeholder="Enter details or NA"
            readOnly={reviewMode}
          />
        </div>
      </div>
    </div>
  );
}
