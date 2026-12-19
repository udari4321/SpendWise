import { Link } from 'react-router-dom';
import { Notice } from '@/components/common';
import AuthShell from './AuthShell';

// Password reset is not part of this version, so this page only shows a formal notice.
export default function ForgotPage() {
  return (
    <AuthShell title="Forgot password" tagline="We will help you get back in.">
      <Notice type="info">
        <strong>Feature not implemented.</strong>
        <br />
        The password reset feature is not available in this version of SpendWise.
        Please contact the system administrator for assistance with your account.
      </Notice>
      <p className="center"><Link to="/login">Back to log in</Link></p>
    </AuthShell>
  );
}