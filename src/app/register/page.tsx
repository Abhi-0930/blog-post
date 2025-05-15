import { AuthForm } from '@/components/auth/AuthForm';

export default function RegisterPage() {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-theme(spacing.14))] flex-col items-center justify-center px-4 py-12">
      <AuthForm mode="register" />
    </div>
  );
}
