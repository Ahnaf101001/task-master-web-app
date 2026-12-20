import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { AuthCard, Field, PasswordField, ProviderButtons } from '../components/AuthForm';
import { useAuth } from '../context/contexts';
import { authErrorMessage } from '../lib/authErrors';
import { usePageTitle } from '../lib/hooks';

const SignUp = () => {
    usePageTitle('Create account');
    const { signUp } = useAuth();
    const { state } = useLocation();
    const navigate = useNavigate();
    const [busy, setBusy] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        const form = Object.fromEntries(new FormData(event.currentTarget));
        const name = form.name.trim();
        if (!name) {
            toast.error('Enter your name.');
            return;
        }
        if (!/(?=.*[a-z])(?=.*[A-Z]).{6,}/.test(form.password)) {
            toast.error('Use at least 6 characters with an uppercase and a lowercase letter.');
            return;
        }
        setBusy(true);
        try {
            const email = form.email.trim();
            const { emailSent } = await signUp({ name, photoURL: form.photoURL.trim(), email, password: form.password });
            if (emailSent) toast.success('Account created. Open the link we emailed you, then sign in.', { autoClose: 8000 });
            else toast.warning('Account created, but the verification email was not sent. Sign in to request another.', { autoClose: 8000 });
            navigate('/sign_in', { state: { ...state, email } });
        } catch (error) {
            toast.error(authErrorMessage(error));
            setBusy(false);
        }
    };

    return (
        <AuthCard title="Create account">
            <form className="space-y-4" onSubmit={handleSubmit}>
                <Field label="Name" name="name" autoComplete="name" maxLength={60} required />
                <Field label="Email" name="email" type="email" autoComplete="email" required />
                <PasswordField autoComplete="new-password" hint="At least 6 characters, with upper and lower case." />
                <Field label="Photo URL (optional)" name="photoURL" type="url" pattern="https://.*" title="Use an address that starts with https://" placeholder="https://" />
                <button type="submit" disabled={busy} className="btn btn-primary w-full">{busy ? 'Creating account…' : 'Create account'}</button>
            </form>
            <ProviderButtons />
            <p className="mt-6 text-center text-slate-400">
                Already registered? <Link to="/sign_in" state={state} className="link">Sign in</Link>
            </p>
        </AuthCard>
    );
};

export default SignUp;
