import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@shared/auth';
import { Button, Card, Input } from './ui';

interface TwoFactorSetupProps {
  onComplete?: () => void;
  onCancel?: () => void;
}

const TwoFactorSetup = ({ onComplete, onCancel }: TwoFactorSetupProps) => {
  const { t } = useTranslation('common');
  const [step, setStep] = useState<'password' | 'qrcode' | 'verify' | 'backup'>('password');
  const [password, setPassword] = useState('');
  const [totpUri, setTotpUri] = useState('');
  const [backupCodes, setBackupCodes] = useState<string[]>([]);
  const [verificationCode, setVerificationCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { enable2FA, verify2FASetup } = useAuth();

  const handleEnableTwoFactor = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await enable2FA(password);
      setTotpUri(data.totpURI);
      setBackupCodes(data.backupCodes);
      setStep('qrcode');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : t('auth.setup2fa.enableFailed');
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await verify2FASetup(verificationCode);
      setStep('backup');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : t('auth.twoFactor.errorInvalidCode');
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = () => {
    onComplete?.();
  };

  const handleCopyBackupCodes = () => {
    navigator.clipboard.writeText(backupCodes.join('\n'));
  };

  const secret = totpUri.split('secret=')[1]?.split('&')[0];

  return (
    <div className="max-w-2xl mx-auto">
      {step === 'password' && (
        <Card className="p-8">
          <h2 className="text-2xl font-bold text-textPrimary dark:text-textPrimary-dark mb-4">
            {t('auth.setup2fa.enableTitle')}
          </h2>
          <p className="text-textSecondary dark:text-textSecondary-dark mb-6">
            {t('auth.setup2fa.enableDescription')}
          </p>

          <form onSubmit={handleEnableTwoFactor} className="space-y-4">
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              label={t('auth.setup2fa.confirmPassword')}
              placeholder={t('auth.form.passwordPlaceholder')}
            />

            {error && (
              <p className="text-sm text-status-error dark:text-status-error-dark">{error}</p>
            )}

            <div className="flex gap-3">
              <Button type="submit" fullWidth disabled={loading}>
                {loading ? t('auth.setup2fa.processing') : t('auth.setup2fa.continue')}
              </Button>
              {onCancel && (
                <Button type="button" variant="outline" onClick={onCancel}>
                  {t('auth.setup2fa.cancel')}
                </Button>
              )}
            </div>
          </form>
        </Card>
      )}

      {step === 'qrcode' && (
        <Card className="p-8">
          <h2 className="text-2xl font-bold text-textPrimary dark:text-textPrimary-dark mb-4">
            {t('auth.setup2fa.scanTitle')}
          </h2>
          <p className="text-textSecondary dark:text-textSecondary-dark mb-6">
            {t('auth.setup2fa.scanDescription')}
          </p>

          <div className="flex flex-col items-center space-y-6">
            <div className="bg-surface dark:bg-surface-dark p-4 rounded-lg border-2 border-border dark:border-border-dark">
              <QRCodeSVG value={totpUri} size={256} />
            </div>

            <div className="w-full bg-background dark:bg-background-dark p-4 rounded-lg">
              <p className="text-sm text-textSecondary dark:text-textSecondary-dark mb-2">
                {t('auth.setup2fa.manualCode')}
              </p>
              <code className="text-sm bg-surface dark:bg-surface-dark px-3 py-2 rounded border border-border dark:border-border-dark block break-all">
                {secret}
              </code>
            </div>

            <Button fullWidth onClick={() => setStep('verify')}>
              {t('auth.setup2fa.nextVerify')}
            </Button>
          </div>
        </Card>
      )}

      {step === 'verify' && (
        <Card className="p-8">
          <h2 className="text-2xl font-bold text-textPrimary dark:text-textPrimary-dark mb-4">
            {t('auth.setup2fa.verifyTitle')}
          </h2>
          <p className="text-textSecondary dark:text-textSecondary-dark mb-6">
            {t('auth.setup2fa.verifyDescription')}
          </p>

          <form onSubmit={handleVerifyCode} className="space-y-4">
            <Input
              id="code"
              type="text"
              inputMode="numeric"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              required
              maxLength={6}
              label={t('auth.twoFactor.codeLabel')}
              placeholder={t('auth.twoFactor.codePlaceholder')}
              className="text-center text-2xl tracking-widest"
            />

            {error && (
              <p className="text-sm text-status-error dark:text-status-error-dark">{error}</p>
            )}

            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep('qrcode')}>
                {t('auth.setup2fa.back')}
              </Button>
              <Button type="submit" fullWidth disabled={loading || verificationCode.length !== 6}>
                {loading ? t('auth.twoFactor.verifyLoading') : t('auth.setup2fa.verifyEnable')}
              </Button>
            </div>
          </form>
        </Card>
      )}

      {step === 'backup' && (
        <Card className="p-8">
          <h2 className="text-2xl font-bold text-status-success dark:text-status-success-dark mb-4">
            {t('auth.setup2fa.successTitle')}
          </h2>
          <p className="text-textSecondary dark:text-textSecondary-dark mb-6">
            {t('auth.setup2fa.successDescription')}
          </p>

          <div className="bg-status-warning-bg dark:bg-status-warning-bg-dark rounded-lg p-4 mb-6">
            <p className="text-sm text-status-warning dark:text-status-warning-dark font-semibold mb-2">
              {t('auth.setup2fa.important')}
            </p>
            <p className="text-sm text-textSecondary dark:text-textSecondary-dark">
              {t('auth.setup2fa.backupOnce')}
            </p>
          </div>

          <div className="bg-background dark:bg-background-dark p-4 rounded-lg mb-6">
            <div className="grid grid-cols-2 gap-2 mb-4">
              {backupCodes.map((code) => (
                <code
                  key={code}
                  className="text-sm bg-surface dark:bg-surface-dark px-3 py-2 rounded border border-border dark:border-border-dark text-center font-mono"
                >
                  {code}
                </code>
              ))}
            </div>
            <Button variant="outline" fullWidth onClick={handleCopyBackupCodes}>
              {t('auth.setup2fa.copyCodes')}
            </Button>
          </div>

          <Button fullWidth onClick={handleComplete}>
            {t('auth.setup2fa.done')}
          </Button>
        </Card>
      )}
    </div>
  );
};

export default TwoFactorSetup;
