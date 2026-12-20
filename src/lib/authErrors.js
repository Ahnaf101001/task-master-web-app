const MESSAGES = {
    'app/email-unverified': 'Verify your email before signing in. Check your inbox for the link.',
    'auth/invalid-credential': 'That email and password do not match an account.',
    'auth/wrong-password': 'That email and password do not match an account.',
    'auth/user-not-found': 'That email and password do not match an account.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/missing-password': 'Enter your password.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/email-already-in-use': 'An account with this email already exists. Sign in instead.',
    'auth/weak-password': 'Choose a stronger password.',
    'auth/password-does-not-meet-requirements': 'Choose a stronger password.',
    'auth/too-many-requests': 'Too many attempts. Wait a few minutes, then try again.',
    'auth/network-request-failed': 'No connection. Check your internet and try again.',
    'auth/popup-closed-by-user': 'The sign-in window was closed before finishing.',
    'auth/cancelled-popup-request': 'The sign-in window was closed before finishing.',
    'auth/popup-blocked': 'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.',
    'auth/account-exists-with-different-credential': 'This email already uses another sign-in method. Use that one instead.',
    'auth/unauthorized-domain': 'Sign-in is not enabled for this web address.',
    'auth/operation-not-allowed': 'This sign-in method is not enabled.',
    'auth/requires-recent-login': 'Sign in again to make this change.',
    'auth/user-token-expired': 'Your session expired. Sign in again.',
};

export const authErrorMessage = (error) =>
    MESSAGES[error?.code] ?? 'Something went wrong. Please try again.';
