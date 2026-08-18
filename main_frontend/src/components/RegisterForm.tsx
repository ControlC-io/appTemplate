import { useState, FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@shared/auth';
import { Button, Input } from './ui';

interface RegisterFormProps {
  onSuccess?: () => void;
}

const RegisterForm = ({ onSuccess }: RegisterFormProps) => {
  const { t } = useTranslation('common');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError(t('auth.form.passwordsDoNotMatch'));
      return;
    }

    if (password.length < 8) {
      setError(t('auth.form.passwordTooShort'));
      return;
    }

    setLoading(true);

    try {
      await register(name, email, password);
      onSuccess?.();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : t('auth.form.registerFailed');
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        autoComplete="name"
        label={t('auth.form.fullNameLabel')}
        placeholder={t('auth.form.fullNamePlaceholder')}
      />
      <Input
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        autoComplete="email"
        label={t('auth.form.emailLabel')}
        placeholder={t('auth.form.emailPlaceholder')}
      />
      <Input
        id="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        minLength={8}
        autoComplete="new-password"
        label={t('auth.form.passwordLabel')}
        placeholder={t('auth.form.passwordMinPlaceholder')}
      />
      <Input
        id="confirmPassword"
        type="password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        required
        minLength={8}
        autoComplete="new-password"
        label={t('auth.form.confirmPasswordLabel')}
        placeholder={t('auth.form.passwordConfirmPlaceholder')}
      />

      {error && (
        <p className="text-sm text-status-error dark:text-status-error-dark">{error}</p>
      )}

      <Button type="submit" fullWidth disabled={loading}>
        {loading ? t('auth.form.registerButtonLoading') : t('auth.form.registerButton')}
      </Button>
    </form>
  );
};

export default RegisterForm;
