import { useState } from 'react';
import { FormSection } from './components/FormSection';
import { ResultsHub } from './components/ResultsHub';

export default function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionId, setSubmissionId] = useState('');

  const handleSubmitSuccess = (id: string) => {
    setSubmissionId(id);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-[960px] mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">Data Submission Form</h1>
          <p className="text-gray-600">Submit your information and files for processing</p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <FormSection 
            onSubmitSuccess={handleSubmitSuccess}
            isSubmitted={isSubmitted}
            submissionId={submissionId}
          />

          {isSubmitted && (
            <>
              <div className="h-px bg-gray-200 my-8" />
              <ResultsHub submissionId={submissionId} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
