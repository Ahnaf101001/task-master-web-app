import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { AuthCard, Field } from '../components/AuthForm';
import { Avatar } from '../components/ui';
import { useAuth } from '../context/contexts';
import { authErrorMessage } from '../lib/authErrors';
import { usePageTitle } from '../lib/hooks';

const UpdateProfile = () => {
    usePageTitle('Edit profile');
    const { user, saveProfile } = useAuth();
    const navigate = useNavigate();
    const [name, setName] = useState(user.name);
    const [photoURL, setPhotoURL] = useState(user.photoURL);
    const [busy, setBusy] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!name.trim()) {
            toast.error('Enter your name.');
            return;
        }
        setBusy(true);
        try {
            await saveProfile({ name: name.trim(), photoURL: photoURL.trim() });
            toast.success('Profile saved.');
            navigate('/profile');
        } catch (error) {
            toast.error(authErrorMessage(error));
            setBusy(false);
        }
    };

    return (
        <AuthCard title="Edit profile">
            <div className="mb-6 flex justify-center">
                <Avatar user={{ name: name.trim() || '?', photoURL: photoURL.trim() }} size="h-28 w-28 text-4xl" />
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
                <Field label="Name" name="name" autoComplete="name" maxLength={60} required value={name} onChange={(e) => setName(e.target.value)} />
                <Field
                    label="Photo URL (optional)"
                    name="photoURL"
                    type="url"
                    pattern="https://.*"
                    title="Use an address that starts with https://"
                    value={photoURL}
                    onChange={(e) => setPhotoURL(e.target.value)}
                    hint="Leave empty to show your initials."
                />
                <div className="flex gap-3 pt-2">
                    <Link to="/profile" className="btn btn-ghost flex-1">Cancel</Link>
                    <button type="submit" disabled={busy} className="btn btn-primary flex-1">{busy ? 'Saving…' : 'Save'}</button>
                </div>
            </form>
        </AuthCard>
    );
};

export default UpdateProfile;
