import { useState, FormEvent } from 'react';
import { Check } from 'lucide-react';
import { FileUpload } from './FileUpload';

interface FormSectionProps {
  onSubmitSuccess: (id: string) => void;
  isSubmitted: boolean;
  submissionId: string;
}

export function FormSection({ onSubmitSuccess, isSubmitted, submissionId }: FormSectionProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    longText: '',
    date: '',
    category: '',
    agreedToTerms: false,
    priority: 'medium'
  });
  const [files, setFiles] = useState<File[]>([]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const id = `SUB-${Date.now().toString().slice(-8)}`;
    onSubmitSuccess(id);
    setIsLoading(false);
  };

  const isFormValid = 
    formData.name.trim() !== '' &&
    formData.longText.trim() !== '' &&
    formData.date !== '' &&
    formData.category !== '' &&
    formData.agreedToTerms;

  return (
    <div>
      {isSubmitted && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
          <Check className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-green-900 mb-2">Submission received</p>
            <div className="flex items-center gap-2">
              <span className="text-green-800">Submission ID:</span>
              <code className="px-2 py-1 bg-green-100 rounded text-green-900">{submissionId}</code>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-gray-700 mb-2">
            Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            disabled={isSubmitted}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
          />
        </div>

        {/* Long Text */}
        <div>
          <label htmlFor="longText" className="block text-gray-700 mb-2">
            Long Text
          </label>
          <textarea
            id="longText"
            placeholder="Enter detailed text…"
            value={formData.longText}
            onChange={(e) => setFormData({ ...formData, longText: e.target.value })}
            disabled={isSubmitted}
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none disabled:bg-gray-50 disabled:text-gray-500"
          />
        </div>

        {/* Date */}
        <div>
          <label htmlFor="date" className="block text-gray-700 mb-2">
            Date
          </label>
          <input
            id="date"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            disabled={isSubmitted}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
          />
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category" className="block text-gray-700 mb-2">
            Category
          </label>
          <select
            id="category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            disabled={isSubmitted}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
          >
            <option value="">Select a category</option>
            <option value="analytics">Analytics</option>
            <option value="reports">Reports</option>
            <option value="data-processing">Data Processing</option>
            <option value="integration">Integration</option>
          </select>
        </div>

        {/* File Upload */}
        <FileUpload 
          files={files} 
          setFiles={setFiles}
          disabled={isSubmitted}
        />

        {/* Checkbox */}
        <div className="flex items-start gap-3">
          <input
            id="terms"
            type="checkbox"
            checked={formData.agreedToTerms}
            onChange={(e) => setFormData({ ...formData, agreedToTerms: e.target.checked })}
            disabled={isSubmitted}
            className="mt-1 size-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          />
          <label htmlFor="terms" className="text-gray-700">
            I agree to the terms and conditions
          </label>
        </div>

        {/* Radio Group */}
        <div>
          <label className="block text-gray-700 mb-3">
            Priority
          </label>
          <div className="flex gap-6">
            {['low', 'medium', 'high'].map((priority) => (
              <label key={priority} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="priority"
                  value={priority}
                  checked={formData.priority === priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  disabled={isSubmitted}
                  className="size-4 text-blue-600 border-gray-300 focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                />
                <span className="text-gray-700 capitalize">{priority}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        {!isSubmitted && (
          <button
            type="submit"
            disabled={!isFormValid || isLoading}
            className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="size-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Submitting…</span>
              </>
            ) : (
              'Submit'
            )}
          </button>
        )}
      </form>
    </div>
  );
}
