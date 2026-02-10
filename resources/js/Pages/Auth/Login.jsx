import { useState } from 'react'
import * as mdiIcons from '@mdi/js'
import { Icon } from '@mdi/react'
import InputError from '@/Components/InputError'
import InputLabel from '@/Components/InputLabel'
import PrimaryButton from '@/Components/PrimaryButton'
import TextInput from '@/Components/TextInput'
import GuestLayout from '@/Layouts/GuestLayout'
import { Head, Link, useForm, usePage } from '@inertiajs/react'
import { motion } from 'framer-motion'

export default function Login({ canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    })

    const { flash } = usePage().props
    const [showPassword, setShowPassword] = useState(false)

    const submit = (e) => {
        e.preventDefault()
        post(route('login'), {
            onFinish: () => reset('password'),
        })
    }

    return (
        <GuestLayout>
            <Head title="Login" />

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.4 }}
            >
                <h2 className="text-[26px] font-bold tracking-tight text-font-body">
                    Selamat Datang
                </h2>
                <p className="mt-1 text-[15px] text-font-placeholder">
                    Masuk menggunakan akun Anda untuk melanjutkan
                </p>

                {/* 🔔 FLASH RESPONSE */}
                {flash?.response && (
                    <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`mt-4 rounded-xl px-4 py-3 text-sm ${
                            flash.response.status === 'success'
                                ? 'bg-green-50 text-green-700'
                                : 'bg-red-50 text-red-700'
                        }`}
                    >
                        <p className="font-semibold">
                            {flash.response.title}
                        </p>
                        <p className="mt-1">
                            {flash.response.message}
                        </p>
                    </motion.div>
                )}

                <form onSubmit={submit} className="mt-6 space-y-5">
                    {/* EMAIL */}
                    <div>
                        <InputLabel
                            className="text-font-header font-bold"
                            value="Email"
                        />
                        <TextInput
                            value={data.email}
                            isFocused
                            className="mt-1 block w-full rounded-2xl bg-gray-50/80 px-4 py-3 text-base border border-subtle shadow-inner transition-all duration-200 ease-out focus:bg-white focus:border-brand-soft focus:ring-2 focus:ring-primary/40"
                            onChange={(e) =>
                                setData('email', e.target.value)
                            }
                            autoComplete="email"
                            placeholder="Masukan Alamat Email"
                        />
                        <InputError message={errors.email} className="mt-2" />
                    </div>

                    {/* PASSWORD */}
                    <div>
                        <InputLabel
                            className="text-font-header font-bold"
                            value="Password"
                        />
                        <div className="relative flex items-center">
                            <TextInput
                                type={showPassword ? 'text' : 'password'}
                                value={data.password}
                                className="block w-full rounded-2xl bg-gray-50/80 px-4 py-3 pr-12 text-base border border-subtle shadow-inner transition-all duration-200 ease-out focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/40"
                                onChange={(e) =>
                                    setData('password', e.target.value)
                                }
                                autoComplete="current-password"
                                placeholder="Masukan Password"
                            />
                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                className="absolute right-3 flex items-center justify-center text-gray-500 hover:text-gray-700 opacity-70 hover:opacity-100 transition-opacity h-full"
                            >
                                <Icon
                                    path={
                                        showPassword
                                            ? mdiIcons.mdiEyeOff
                                            : mdiIcons.mdiEye
                                    }
                                    size={1}
                                />
                            </button>
                        </div>
                        <InputError
                            message={errors.password}
                            className="mt-2"
                        />
                    </div>

                    {/* ACTIONS */}
                    <div className="flex items-center justify-between">
                        <div />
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

                <p className="mt-4 text-center text-xs text-font-placeholder">
                    Masuk dengan Aman · Sambungan Terenkripsi
                </p>
            </motion.div>
        </GuestLayout>
    )
}