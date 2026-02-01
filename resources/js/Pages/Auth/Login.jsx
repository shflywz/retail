import { useState } from 'react';
import * as mdiIcons from '@mdi/js';
import { Icon } from '@mdi/react'; // pastikan sudah install @mdi/react
import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Login" />
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.4 }}>
                <h2 className="text-[26px] font-bold tracking-tight text-text-primary">Sign in</h2>
                <p className="mt-1 text-[15px] text-text-secondary">Continue to your account</p>

                {status && (
                    <div className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="mt-6 space-y-5">
                    <div>
                        <InputLabel value="Email address" />
                        <TextInput 
                            value={data.email} 
                            isFocused 
                            className="mt-1 block w-full rounded-2xl bg-gray-50/80 px-4 py-3 text-base border border-gray-400 shadow-inner transition-all duration-200 ease-out focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/40" 
                            onChange={(e) => setData('email', e.target.value)}
                            autoComplete="email"
                        />
                        <InputError message={errors.email} className="mt-2" />
                    </div>

                    <div className="relative mt-1">
                        <InputLabel value="Password" />
                        <div className="relative flex items-center">
                            <TextInput 
                                type={showPassword ? 'text' : 'password'} 
                                value={data.password} 
                                className="block w-full rounded-2xl bg-gray-50/80 px-4 py-3 pr-12 text-base border border-gray-400 shadow-inner transition-all duration-200 ease-out focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/40" 
                                onChange={(e) => setData('password', e.target.value)}
                                autoComplete="current-password"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 flex items-center justify-center text-gray-500 hover:text-gray-700 hover:opacity-90 opacity-70 transition-opacity duration-200 h-full"
                            >
                                <Icon 
                                    path={showPassword ? mdiIcons.mdiEyeOff : mdiIcons.mdiEye} 
                                    size={1} 
                                    color="currentColor"
                                />
                            </button>
                        </div>
                        <InputError message={errors.password} className="mt-2" />
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex-1" /> {/* placeholder supaya link tetap di kanan */}
                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="text-sm font-medium text-primary hover:underline"
                            >
                                Forgot password?
                            </Link>
                        )}
                    </div>

                    <PrimaryButton disabled={processing}>
                        {processing ? 'Signing in...' : 'Sign in'}
                    </PrimaryButton>
                </form>

                <p className="mt-4 text-center text-xs text-text-secondary">
                    Secure login · Encrypted connection
                </p>
            </motion.div>
        </GuestLayout>
    );
}
