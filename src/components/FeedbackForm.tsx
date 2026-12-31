import { FormEvent, useState } from 'react';
import { Send, Star } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input, Select, Textarea } from './ui/FormField';
import { Alert } from './ui/Alert';

const FEEDBACK_STORAGE_KEY = 'plainora_feedback_v1';

interface FeedbackEntry {
  id: string;
  name: string;
  category: string;
  rating: number;
  message: string;
  submittedAt: string;
}

export function FeedbackForm() {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('General Feedback');
  const [rating, setRating] = useState<number>(0);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    const trimmedMessage = message.trim();
    if (rating < 1 || rating > 5) {
      setError('Please select a rating between 1 and 5 stars.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setError('Please enter at least 10 characters in your message.');
      return;
    }

    const entry: FeedbackEntry = {
      id: `fb-${Date.now()}`,
      name: name.trim() || 'Anonymous',
      category,
      rating,
      message: trimmedMessage,
      submittedAt: new Date().toISOString(),
    };

    setIsSubmitting(true);
    const apiUrl = import.meta.env.VITE_FEEDBACK_API_URL as string | undefined;

    try {
      if (apiUrl) {
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(entry),
        });
        if (!response.ok) {
          throw new Error('Server rejected feedback submission.');
        }
        setSuccessMessage('Thank you! Your feedback has been submitted.');
      } else {
        const existingRaw = localStorage.getItem(FEEDBACK_STORAGE_KEY);
        const existing: FeedbackEntry[] = existingRaw ? JSON.parse(existingRaw) : [];
        localStorage.setItem(
          FEEDBACK_STORAGE_KEY,
          JSON.stringify([entry, ...existing])
        );
        setSuccessMessage('Thank you! Your feedback has been saved locally (Demo Mode).');
      }

      setName('');
      setCategory('General Feedback');
      setRating(0);
      setMessage('');
    } catch {
      setError('Could not submit your feedback right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card padding="lg" className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-slate-900">Share Your Feedback</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Help us improve Plainora. Saved locally in demo mode unless a backend is configured.
        </p>
      </div>

      {error && (
        <Alert variant="error" title="Could Not Submit" onDismiss={() => setError(null)}>
          {error}
        </Alert>
      )}

      {successMessage && (
        <Alert
          variant="success"
          title="Feedback Received"
          onDismiss={() => setSuccessMessage(null)}
        >
          {successMessage}
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Your Name (optional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Alex"
          />

          <Select
            label="Feedback Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="General Feedback">General Feedback</option>
            <option value="Simplifier Accuracy">Simplifier Accuracy</option>
            <option value="Missing Notice">Missing Notice</option>
            <option value="Accessibility">Accessibility</option>
            <option value="Bug Report">Bug Report</option>
          </Select>
        </div>

        <div>
          <span className="block text-sm font-medium text-slate-800 mb-1.5">
            Rating (required)
          </span>
          <div className="flex items-center gap-1.5" role="group" aria-label="Select rating">
            {[1, 2, 3, 4, 5].map((star) => {
              const isSelected = star <= rating;
              return (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} out of 5 stars`}
                  aria-pressed={rating === star}
                  className={`p-1.5 rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isSelected
                      ? 'bg-amber-50 border-amber-300 text-amber-500'
                      : 'bg-white border-slate-200 text-slate-300 hover:text-amber-400'
                  }`}
                >
                  <Star
                    className="w-5 h-5"
                    fill={isSelected ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
            {rating > 0 && (
              <span className="ml-2 text-xs font-medium text-slate-600">
                {rating} / 5
              </span>
            )}
          </div>
        </div>

        <Textarea
          label="Message (required)"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what worked well or what could be clearer..."
          rows={4}
          helperText="Minimum 10 characters."
        />

        <Button
          type="submit"
          variant="primary"
          leftIcon={<Send className="w-4 h-4" />}
          isLoading={isSubmitting}
        >
          Submit Feedback
        </Button>
      </form>
    </Card>
  );
}
