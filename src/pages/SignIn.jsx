import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { AuthCard, Field, PasswordField, ProviderButtons } from '../components/AuthForm';
import { useAuth } from '../context/contexts';
import { authErrorMessage } from '../lib/authErrors';
import { usePageTitle } from '../lib/hooks';

const SignIn = () => {
    usePageTitle('Sign in');
    const { signIn, resendVerification, resetPassword } = useAuth();
    const { state } = useLocation();
    const [email, setEmail] = useState(state?.email ?? '');
    const [password, setPassword] = useState('');
    const [busy, setBusy] = useState(false);
    const [unverified, setUnverified] = useState(false);

    const attempt = async (task, success) => {
        setBusy(true);
        try {
            await task();
            if (success) toast.success(success);
        } catch (error) {
            setUnverified(error.code === 'app/email-unverified');
            toast.error(authErrorMessage(error));
        } finally {
            setBusy(false);
        }
    };

    const handleReset = () => {
        if (!email.trim()) {
            toast.info('Enter your email above first, then choose "Forgot password?" again.');
            return;
        }
        // Deliberately does not reveal whether the address has an account.
        attempt(() => resetPassword(email.trim()), 'If that email has an account, a reset link is on its way.');
    };

    return (
        <AuthCard title="Sign in">
            <form
                className="space-y-4"
                onSubmit={(event) => {
                    event.preventDefault();
                    attempt(() => signIn(email.trim(), password));
                }}
            >
                <Field label="Email" name="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                <PasswordField autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="button" onClick={handleReset} disabled={busy} className="link text-sm">Forgot password?</button>
                {unverified && (
                    <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100">
                        <p>Your email is not verified yet. Open the link we sent you, then sign in.</p>
                        <button
                            type="button"
                            disabled={busy}
                            onClick={() => attempt(() => resendVerification(email.trim(), password), 'Verification email sent. Check your inbox.')}
                            className="link mt-2"
                        >
                            Resend verification email
                        </button>
                    </div>
                )}
                <button type="submit" disabled={busy} className="btn btn-primary w-full">{busy ? 'Please wait…' : 'Sign in'}</button>
            </form>
            <ProviderButtons />
            <p className="mt-6 text-center text-slate-400">
                New here? <Link to="/sign_up" state={state} className="link">Create an account</Link>
            </p>
        </AuthCard>
    );
};

export default SignIn;
