import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@shared/auth';
import { setPending2FAEmail } from '../authStorage';
import { Button, Input } from './ui';

interface LoginFormProps {
  onSuccess?: () => void;
}

const LoginForm = ({ onSuccess }: LoginFormProps) => {
  const { t } = useTranslation('common');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(email, password);

      if (result.twoFactorRedirect) {
        setPending2FAEmail(email);
        navigate('/auth/2fa-challenge');
        return;
      }

      if (result.emailOtpRequired) {
        navigate('/auth/email-otp');
        return;
      }

      onSuccess?.();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : t('auth.form.loginFailed');
      if (message.match(/two-factor|2FA|TOTP/i)) {
        setPending2FAEmail(email);
        navigate('/auth/2fa-challenge');
      } else {
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-4">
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
            autoComplete="current-password"
            label={t('auth.form.passwordLabel')}
            placeholder={t('auth.form.passwordPlaceholder')}
          />
        </div>

        <div className="flex items-center gap-3 pt-2">
          <div className="flex-1 border-t border-border dark:border-border-dark" />
          <span className="text-sm font-semibold tracking-widest uppercase text-textSecondary dark:text-textSecondary-dark">
            {t('auth.twoFactor.title')}
          </span>
          <div className="flex-1 border-t border-border dark:border-border-dark" />
        </div>

        <Input
          id="code"
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
          label={t('auth.twoFactor.codeLabel')}
          placeholder={t('auth.twoFactor.codePlaceholder')}
          className="text-center tracking-[0.4em]"
        />
      </div>

      <div className="flex flex-col gap-3 text-base text-textSecondary dark:text-textSecondary-dark">
        <p>{t('auth.twoFactor.description')}</p>
        <p>
          <Button variant="ghost" className="min-h-0 px-0 py-0 h-auto font-medium">
            {t('auth.twoFactor.sendEmailCode')}
          </Button>
        </p>
      </div>

      {error && (
        <p className="text-sm text-status-error dark:text-status-error-dark">{error}</p>
      )}

      <div className="flex flex-col gap-3 mt-2">
        <Button type="submit" fullWidth disabled={loading}>
          {loading ? t('auth.form.loginButtonLoading') : t('auth.form.loginButton')}
        </Button>

        <p className="text-sm text-textSecondary dark:text-textSecondary-dark text-center">
          {t('auth.login.noAccount')}{' '}
          <Link to="/register" className="font-semibold text-primary dark:text-primary-dark hover:underline">
            {t('auth.login.createOne')}
          </Link>
        </p>
      </div>
    </form>
  );
};

export default LoginForm;
