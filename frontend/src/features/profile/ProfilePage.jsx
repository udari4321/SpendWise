import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { PageHead } from '@/components/common';
import DetailsForm from './DetailsForm';
import PreferencesCard from './PreferencesCard';
import PasswordForm from './PasswordForm';

export default function ProfilePage() {
  const { logout } = useAuth();
  const nav = useNavigate();
  return (
    <>
      <PageHead title="Profile & settings" />
      <div className="grid-2">
        <DetailsForm />
        <div>
          <PreferencesCard />
          <PasswordForm />
          <button className="btn danger-o" onClick={async () => { await logout(); nav('/'); }}>Log out</button>
        </div>
      </div>
    </>
  );
}
