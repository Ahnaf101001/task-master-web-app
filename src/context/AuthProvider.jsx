import { useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import {
    GithubAuthProvider,
    GoogleAuthProvider,
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    sendEmailVerification,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    updateProfile,
} from 'firebase/auth';
import { auth } from '../lib/firebase';
import { AuthContext } from './contexts';

const providers = { google: new GoogleAuthProvider(), github: new GithubAuthProvider() };

// Password accounts must confirm their email. Google and GitHub vouch for theirs.
const isTrusted = (user) =>
    user.emailVerified || user.providerData.some((p) => p.providerId !== 'password');

// Firebase mutates one User object in place, which React cannot see change.
// Copying the fields we use means a profile edit re-renders everywhere.
const toProfile = (user) =>
    user && isTrusted(user)
        ? {
            uid: user.uid,
            email: user.email,
            name: user.displayName || user.email?.split('@')[0] || 'Player',
            photoURL: user.photoURL || '',
            joined: user.metadata.creationTime,
            methods: user.providerData.map((p) => p.providerId),
        }
        : null;

const unverified = () => Object.assign(new Error('Email not verified'), { code: 'app/email-unverified' });

const actions = {
    async signIn(email, password) {
        const { user } = await signInWithEmailAndPassword(auth, email, password);
        if (!isTrusted(user)) {
            await signOut(auth);
            throw unverified();
        }
    },

    async resendVerification(email, password) {
        const { user } = await signInWithEmailAndPassword(auth, email, password);
        if (isTrusted(user)) return;
        try {
            await sendEmailVerification(user);
        } finally {
            await signOut(auth);
        }
    },

    /** Creates the account, then signs out until the email is verified. */
    async signUp({ name, photoURL, email, password }) {
        const { user } = await createUserWithEmailAndPassword(auth, email, password);
        let emailSent = true;
        try {
            await updateProfile(user, { displayName: name, photoURL });
            await sendEmailVerification(user);
        } catch (error) {
            console.warn('Account created, but setup did not finish:', error.code);
            emailSent = false;
        } finally {
            await signOut(auth);
        }
        return { emailSent };
    },

    signInWith: (name) => signInWithPopup(auth, providers[name]),
    resetPassword: (email) => sendPasswordResetEmail(auth, email),
    logOut: () => signOut(auth),
};

const AuthProvider = ({ children }) => {
    const [session, setSession] = useState({ user: null, loading: true });

    useEffect(
        () =>
            onAuthStateChanged(
                auth,
                (user) => setSession({ user: toProfile(user), loading: false }),
                () => setSession({ user: null, loading: false }),
            ),
        [],
    );

    const value = useMemo(
        () => ({
            ...session,
            ...actions,
            async saveProfile({ name, photoURL }) {
                await updateProfile(auth.currentUser, { displayName: name, photoURL });
                setSession({ user: toProfile(auth.currentUser), loading: false });
            },
        }),
        [session],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

AuthProvider.propTypes = { children: PropTypes.node };

export default AuthProvider;
