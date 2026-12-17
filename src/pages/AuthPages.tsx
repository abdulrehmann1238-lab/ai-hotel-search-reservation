import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';

export const SignInPage: React.FC<{ isRegister?: boolean }> = ({ isRegister = false }) => {
  const navigate = useNavigate();
  const { signInDemo } = useDemo();
  const [email, setEmail] = useState('clara.vance@example.com');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signInDemo(email);
    navigate('/my-account');
  };

  return (
    <div className="min-h-[75vh] bg-[#F8F7F3] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-3xl border border-[#EAE4D9] p-8 max-w-md w-full space-y-6">
        <div className="text-center">
          <h1 className="font-editorial text-3xl text-[#282A27]">
            {isRegister ? 'Create demo account' : 'Welcome back'}
          </h1>
          <p className="text-xs text-[#85877F] mt-1">
            Simulated authentication for The Stay Edit demonstration.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Password (Demo)</label>
            <input
              type="password"
              defaultValue="••••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#243C35] text-white text-sm font-medium hover:bg-[#2F4D44]"
          >
            {isRegister ? 'Create account' : 'Sign in'}
          </button>
        </form>

        <p className="text-center text-xs text-[#85877F]">
          {isRegister ? 'Already have an account? ' : 'New to The Stay Edit? '}
          <Link to={isRegister ? '/sign-in' : '/register'} className="text-[#243C35] font-semibold">
            {isRegister ? 'Sign in' : 'Register'}
          </Link>
        </p>
      </div>
    </div>
  );
};

export const HelpPage: React.FC = () => (
  <div className="min-h-[75vh] bg-[#F8F7F3] py-14 px-4">
    <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#EAE4D9] p-8 space-y-6">
      <h1 className="font-editorial text-3xl sm:text-4xl text-[#282A27]">Help &amp; Architecture</h1>
      <p className="text-sm text-[#85877F] leading-relaxed">
        <strong>THE STAY EDIT</strong> is an interactive commercial MVP demonstration. All properties,
        availability, pricing, AI recommendations, identity verification, and Stripe-inspired payments
        are simulated locally in your browser.
      </p>
      <div className="space-y-3 pt-4 border-t border-[#EAE4D9] text-sm">
        <h2 className="font-editorial text-xl text-[#282A27]">Production Architecture Mapping</h2>
        <ul className="list-disc pl-5 space-y-1.5 text-[#85877F]">
          <li>Backend: C# / ASP.NET Core MVC with Microsoft SQL Server &amp; Dapper</li>
          <li>Hotel Inventory: Real-time availability &amp; rate revalidation before payment</li>
          <li>Payments: Stripe PaymentIntents + server-side webhook verification</li>
          <li>AI Discovery: Structured intent extraction feeding deterministic search</li>
        </ul>
      </div>
    </div>
  </div>
);
