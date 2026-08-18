import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@shared/auth';
import { Badge, Button, Card } from './ui';

const Counter = () => {
  const { t } = useTranslation('common');
  const { jwtToken } = useAuth();
  const [count, setCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [incrementing, setIncrementing] = useState(false);
  const [decrementing, setDecrementing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastChangedBy, setLastChangedBy] = useState<string | null>(null);

  const authHeaders = useCallback((): HeadersInit => {
    if (!jwtToken) return {};
    return { Authorization: `Bearer ${jwtToken}` };
  }, [jwtToken]);

  const fetchCount = useCallback(async () => {
    if (!jwtToken) {
      setError(t('components.counter.errors.noJwt'));
      setLoading(false);
      return;
    }
    setError(null);
    try {
      const res = await fetch('/api/counter', { headers: authHeaders() });
      if (res.status === 401) {
        setError(t('components.counter.errors.unauthorized'));
        return;
      }
      if (res.status === 403) {
        setError(t('components.counter.errors.forbidden'));
        return;
      }
      if (!res.ok) throw new Error(t('components.counter.errors.fetchFailed'));
      const data = await res.json() as { count: number };
      setCount(data.count);
    } catch (err) {
      setError((err as Error).message ?? t('components.counter.errors.fetchFailed'));
    } finally {
      setLoading(false);
    }
  }, [jwtToken, authHeaders, t]);

  useEffect(() => {
    fetchCount();
  }, [fetchCount]);

  const handleIncrement = async () => {
    if (!jwtToken) {
      setError(t('components.counter.errors.noJwtShort'));
      return;
    }
    setIncrementing(true);
    setError(null);
    try {
      const res = await fetch('/api/counter/increment', {
        method: 'POST',
        headers: authHeaders(),
      });
      if (res.status === 401) {
        setError(t('components.counter.errors.unauthorized'));
        return;
      }
      if (res.status === 403) {
        setError(t('components.counter.errors.forbidden'));
        return;
      }
      if (!res.ok) throw new Error(t('components.counter.errors.incrementFailed'));
      const data = await res.json() as { count: number; changedBy: string };
      setCount(data.count);
      setLastChangedBy(data.changedBy);
    } catch (err) {
      setError((err as Error).message ?? t('components.counter.errors.incrementFailed'));
    } finally {
      setIncrementing(false);
    }
  };

  const handleDecrement = async () => {
    if (!jwtToken) {
      setError(t('components.counter.errors.noJwtShort'));
      return;
    }
    setDecrementing(true);
    setError(null);
    try {
      const res = await fetch('/api/counter/decrement', {
        method: 'POST',
        headers: authHeaders(),
      });
      if (res.status === 401) {
        setError(t('components.counter.errors.unauthorized'));
        return;
      }
      if (res.status === 403) {
        setError(t('components.counter.errors.forbidden'));
        return;
      }
      if (!res.ok) throw new Error(t('components.counter.errors.decrementFailed'));
      const data = await res.json() as { count: number; changedBy: string };
      setCount(data.count);
      setLastChangedBy(data.changedBy);
    } catch (err) {
      setError((err as Error).message ?? t('components.counter.errors.decrementFailed'));
    } finally {
      setDecrementing(false);
    }
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-lg text-textPrimary dark:text-textPrimary-dark">
            {t('components.counter.title')}
          </h3>
          <p className="text-sm text-textSecondary dark:text-textSecondary-dark mt-0.5">
            {t('components.counter.subtitle')}
          </p>
        </div>
        <Badge tone={jwtToken ? 'success' : 'error'}>
          {jwtToken ? t('components.counter.jwtActive') : t('components.counter.noJwt')}
        </Badge>
      </div>

      {error && (
        <p className="mb-4 text-sm text-status-error dark:text-status-error-dark">{error}</p>
      )}

      <div className="flex items-center gap-6">
        <div className="flex-1 text-center">
          {loading ? (
            <span className="text-textSecondary dark:text-textSecondary-dark text-base">
              {t('components.counter.loading')}
            </span>
          ) : (
            <span className="text-6xl font-bold text-primary dark:text-primary-dark tabular-nums">
              {count ?? '—'}
            </span>
          )}
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={handleDecrement}
            disabled={decrementing || incrementing || loading || !jwtToken}
          >
            {decrementing ? t('components.counter.decrementing') : t('components.counter.decrement')}
          </Button>
          <Button
            onClick={handleIncrement}
            disabled={incrementing || decrementing || loading || !jwtToken}
          >
            {incrementing ? t('components.counter.incrementing') : t('components.counter.increment')}
          </Button>
        </div>
      </div>

      {lastChangedBy && (
        <p className="mt-3 text-sm text-textSecondary dark:text-textSecondary-dark text-center">
          {t('components.counter.lastChangedBy', { name: lastChangedBy })}
        </p>
      )}

      <div className="mt-4 rounded-lg bg-primary-muted dark:bg-primary-muted-dark px-3 py-2 text-sm text-textPrimary dark:text-textPrimary-dark">
        <span className="font-semibold">{t('components.counter.middlewareProofTitle')}</span>{' '}
        {t('components.counter.middlewareProofBody')}
      </div>
    </Card>
  );
};

export default Counter;
