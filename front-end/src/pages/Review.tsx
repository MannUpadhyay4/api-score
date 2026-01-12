import { SelfAssessmentForm } from "@/components/form/SelfAssessmentForm";
import { useParams } from "react-router-dom";
import { useAuthStore } from "@/store/auth";

const ReviewPage = () => {
  const { formId } = useParams();
  const role = useAuthStore((state) => state.role);

  // In a real app, you would fetch the form data based on formId
  // For now, we are using the data from useFormData hook
  
  if (role === 'Faculty') {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4 text-destructive">Access Denied</h1>
        <p>You do not have permission to review this form.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Review Assessment Form</h1>
      <p className="mb-4 text-muted-foreground">Reviewing form as: <strong>{role}</strong></p>
      <p>Form ID: {formId}</p>
      <SelfAssessmentForm reviewMode />
    </div>
  );
};

export default ReviewPage;