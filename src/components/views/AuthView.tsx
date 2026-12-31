import { FormEvent, useState } from 'react';
import { Eye, EyeOff, LogIn, UserPlus } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/FormField';
import { Alert } from '../ui/Alert';
import { Logo } from '../ui/Logo';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

interface StoredAccount extends AuthUser {
  password: string;
}

const USERS_STORAGE_KEY = 'plainora_auth_users_v1';

interface AuthViewProps {
  mode: 'login' | 'signup';
  onSwitchMode: (mode: 'login' | 'signup') => void;
  onAuthSuccess: (user: AuthUser) => void;
}

export function AuthView({ mode, onSwitchMode, onAuthSuccess }: AuthViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadAccounts = (): StoredAccount[] => {
    try {
      const raw = localStorage.getItem(USERS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'signup' && name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      try {
        const accounts = loadAccounts();

        if (mode === 'signup') {
          if (accounts.some((a) => a.email === trimmedEmail)) {
            setError('An account with this email already exists. Please sign in.');
            setIsSubmitting(false);
            return;
          }

          const newAccount: StoredAccount = {
            id: `user-${Date.now()}`,
            name: name.trim(),
            email: trimmedEmail,
            password,
          };

          localStorage.setItem(
            USERS_STORAGE_KEY,
            JSON.stringify([newAccount, ...accounts])
          );
          onAuthSuccess({
            id: newAccount.id,
            name: newAccount.name,
            email: newAccount.email,
          });
        } else {
          const found = accounts.find(
            (a) => a.email === trimmedEmail && a.password === password
          );
          if (!found) {
            setError('Invalid email or password. Please try again or create an account.');
            setIsSubmitting(false);
            return;
          }
          onAuthSuccess({
            id: found.id,
            name: found.name,
            email: found.email,
          });
        }
      } catch {
        setError('Could not complete authentication in this browser.');
      } finally {
        setIsSubmitting(false);
      }
    }, 250);
  };

  return (
    <div className="max-w-md mx-auto py-4 sm:py-8">
      <Card padding="lg" className="space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-2">
            <Logo size="md" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            {mode === 'login' ? 'Sign In to Plainora' : 'Create Your Account'}
          </h1>
          <p className="text-sm text-slate-600">
            {mode === 'login'
              ? 'Access your saved notices and checklist preferences on this device.'
              : 'Sign up in seconds to personalize your Plainora workspace.'}
          </p>
        </div>

        {error && (
          <Alert variant="error" title="Authentication Error" onDismiss={() => setError(null)}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {mode === 'signup' && (
            <Input
              label="Full Name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Priya Sharma"
              autoComplete="name"
            />
          )}

          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
          />

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-9 text-slate-400 hover:text-blue-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Eye className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            isLoading={isSubmitting}
            leftIcon={
              mode === 'login' ? (
                <LogIn className="w-4 h-4" />
              ) : (
                <UserPlus className="w-4 h-4" />
              )
            }
          >
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </Button>
        </form>

        <div className="text-center text-sm text-slate-600 pt-2 border-t border-blue-50">
          {mode === 'login' ? (
            <>
              Don&apos;t have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  onSwitchMode('signup');
                }}
                className="text-blue-700 font-semibold hover:underline cursor-pointer"
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  onSwitchMode('login');
                }}
                className="text-blue-700 font-semibold hover:underline cursor-pointer"
              >
                Sign In
              </button>
            </>
          )}
        </div>
      </Card>
    </div>
  );
}
