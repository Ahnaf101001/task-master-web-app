import { useId, useState } from 'react';
import PropTypes from 'prop-types';
import { toast } from 'react-toastify';
import { FaEye, FaEyeSlash, FaGithub, FaGoogle } from 'react-icons/fa';
import { useAuth } from '../context/contexts';
import { authErrorMessage } from '../lib/authErrors';

export const AuthCard = ({ title, children }) => (
    <div className="card mx-auto w-full max-w-md p-6 sm:p-8">
        <h1 className="heading mb-6 text-4xl">{title}</h1>
        {children}
    </div>
);
AuthCard.propTypes = { title: PropTypes.string.isRequired, children: PropTypes.node };

export const Field = ({ label, hint, ...input }) => {
    const id = useId();
    return (
        <div>
            <label htmlFor={id} className="label">{label}</label>
            <input id={id} className="field" aria-describedby={hint ? `${id}-hint` : undefined} {...input} />
            {hint && <p id={`${id}-hint`} className="mt-1 text-sm text-slate-400">{hint}</p>}
        </div>
    );
};
Field.propTypes = { label: PropTypes.string.isRequired, hint: PropTypes.string };

export const PasswordField = ({ hint, ...input }) => {
    const id = useId();
    const [visible, setVisible] = useState(false);
    return (
        <div>
            <label htmlFor={id} className="label">Password</label>
            <div className="relative">
                <input
                    id={id}
                    name="password"
                    type={visible ? 'text' : 'password'}
                    required
                    className="field pr-12"
                    aria-describedby={hint ? `${id}-hint` : undefined}
                    {...input}
                />
                <button
                    type="button"
                    onClick={() => setVisible((value) => !value)}
                    aria-label={visible ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 px-4 text-slate-400 hover:text-white"
                >
                    {visible ? <FaEyeSlash aria-hidden="true" /> : <FaEye aria-hidden="true" />}
                </button>
            </div>
            {hint && <p id={`${id}-hint`} className="mt-1 text-sm text-slate-400">{hint}</p>}
        </div>
    );
};
PasswordField.propTypes = { hint: PropTypes.string };

export const ProviderButtons = () => {
    const { signInWith } = useAuth();
    const handle = (name) => signInWith(name).catch((error) => toast.error(authErrorMessage(error)));
    return (
        <>
            <div className="my-6 flex items-center gap-3 text-sm text-slate-400 before:h-px before:flex-1 before:bg-slate-700 after:h-px after:flex-1 after:bg-slate-700">
                or
            </div>
            {/* Never disabled: Firebase takes seconds to notice a closed pop-up. */}
            <div className="grid gap-3 sm:grid-cols-2">
                <button type="button" onClick={() => handle('google')} className="btn btn-ghost">
                    <FaGoogle aria-hidden="true" /> Google
                </button>
                <button type="button" onClick={() => handle('github')} className="btn btn-ghost">
                    <FaGithub aria-hidden="true" /> GitHub
                </button>
            </div>
        </>
    );
};
