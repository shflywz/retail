<?php

namespace App\Auth\Application\Services;

use App\Auth\Domain\Security\LoginRateLimiter;
use App\Auth\Domain\Security\LogAttemptLoginService;
use App\Auth\Domain\Security\DeviceTracker;
use App\Auth\Domain\Security\SessionManager;
use App\Auth\Application\DTO\LoginData;
use App\Models\UserModel;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Session;
use RuntimeException;

final class LoginService
{
    public function __construct(
        private readonly LoginRateLimiter $limiter,
        private readonly LogAttemptLoginService $logger,
        private readonly DeviceTracker $deviceTracker,
        private readonly SessionManager $sessionManager,
    ) {}

    /**
     * Attempt to login a user.
     * 
     * @param LoginData $data
     * @return array Response ready for flash
     */
    public function login(LoginData $data): array
    {
        $identifier = $data->identity;
        $ip         = request()->ip();
        $userAgent  = request()->userAgent();

        // Default response if login fails
        $response = [
            'status'  => 'error',
            'title'   => 'Terjadi Kesalahan!',
            'message' => 'Email atau password tidak valid.',
        ];

        // 🔹 Hit limiter email+IP
        try {
            $this->limiter->hit($identifier, $ip);
        } catch (RuntimeException $e) {
            return [
                'status'  => 'error',
                'title'   => 'Terjadi Kesalahan !',
                'message' => 'Terlalu banyak percobaan login, coba lagi nanti.',
            ];
        }

        // 🔹 Hit global IP limiter
        try {
            $this->limiter->hit('GLOBAL_IP', $ip); // pakai 'GLOBAL_IP' sebagai identifier tetap
        } catch (RuntimeException $e) {
            return [
                'status'  => 'error',
                'title'   => 'Terjadi Kesalahan !',
                'message' => 'Terlalu banyak percobaan login, coba lagi nanti.',
            ];
        }

        // 🔹 Cari user
        $user = UserModel::where('email', $identifier)->first();

        // 🔹 Check password
        if ($user && Hash::check($data->password, $user->password_hash)) {

            Auth::login($user);
            Session::regenerate();

            // 🔹 Simpan session data
            Session::put('DATA_USER', [
                'uaid'  => $user->uaid,
                'email' => $user->email,
            ]);

            // 🔹 Clear limiter email+IP & global IP
            $this->limiter->clear($identifier, $ip);
            $this->limiter->clear('GLOBAL_IP', $ip);

            // 🔹 Device tracking
            $this->deviceTracker->registerDevice($user->uaid, $userAgent, $ip);

            // 🔹 Revoke other sessions
            $this->sessionManager->revokeAllOtherSessions($user->uaid, Session::getId());

            // 🔹 Log successful login
            $this->logger->log(
                $user->uaid,
                $ip,
                $userAgent,
                true,
                $identifier,
                'Login successful'
            );

            return [
                'status'  => 'success',
                'title'   => 'Berhasil!',
                'message' => 'Login berhasil.',
            ];
        }

        // 🔹 Log failed attempt
        $this->logger->log(
            ($user->uaid ?? 0),
            $ip,
            $userAgent,
            false,
            $identifier,
            'Invalid credentials'
        );

        return $response;
    }
}
