import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <GuestLayout>
            <Head title="Forgot Password" />

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35 }}
            >
                <h2 className="text-[26px] font-bold tracking-tight text-text-primary">
                    Forgot your password?
                </h2>

                <p className="mt-1 text-[15px] text-text-secondary">
                    Enter your email address and we’ll send you a reset link.
                </p>

                {status && (
                    <div className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="mt-6 space-y-5">
                    <div>
                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            isFocused
                            placeholder="Email address"
                            className="block w-full rounded-2xl bg-gray-50/80 px-4 py-3 text-base border border-gray-400 shadow-inner transition-all duration-200 ease-out focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/40"
                            onChange={(e) => setData('email', e.target.value)}
                        />
                        <InputError message={errors.email} className="mt-2" />
                    </div>

                    <PrimaryButton
                        disabled={processing}
                        className="w-full justify-center"
                    >
                        {processing
                            ? 'Sending link...'
                            : 'Send password reset link'}
                    </PrimaryButton>

                    {/* Secondary action */}
                    <div className="text-center">
                        <Link
                            href={route('login')}
                            className="inline-flex items-center text-sm font-medium text-text-secondary hover:text-primary transition"
                        >
                            ← Back to login
                        </Link>
                    </div>
                </form>

                <p className="mt-4 text-center text-xs text-text-secondary">
                    Secure password recovery · Encrypted connection
                </p>
            </motion.div>
        </GuestLayout>
    );
}
