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
     * Attempt to login
     *
     * @throws RuntimeException with reason of failure
     */
    public function login(LoginData $data): void
    {
        $identifier = $data->identity;
        $ip = request()->ip();
        $userAgent = request()->userAgent();

        // 🔹 Find user
        $user = UserModel::where('email', $identifier)->first();
        $uaid = $user?->uaid ?? 0;

        $success = false;
        $reason = null;

        // 🔹 Hit limiter only if user exists
        if ($user) {
            try {
                $this->limiter->hit($identifier, $ip);
            } catch (RuntimeException $e) {
                $reason = "Too many login attempts. Please try again later.";
                $this->logger->log($uaid, $ip, $userAgent, false, $identifier, $reason);
                throw new RuntimeException($reason);
            }

            // 🔹 Check password
            if (!Hash::check($data->password, $user->password_hash)) {
                $reason = "Invalid password";
            } else {
                $success = true;
            }
        } else {
            $reason = "User not found";
        }

        // 🔹 Login success
        if ($success && $user) {
            Auth::login($user);
            Session::regenerate();

            // 🔹 Simpan data user di session
            Session::put('DATA_USER', [
                'uaid' => $user->uaid,
                'email' => $user->email,
            ]);

            // 🔹 Clear limiter
            $this->limiter->clear($identifier, $ip);

            // 🔹 Device tracker
            $this->deviceTracker->registerDevice($uaid, $userAgent, $ip);

            // 🔹 Revoke other sessions globally
            $this->sessionManager->revokeAllOtherSessions($uaid);
            $reason = 'Login Succesfull';
        }

        // 🔹 Log attempt
        $this->logger->log($uaid, $ip, $userAgent, $success, $identifier, $reason);

        // 🔹 Throw exception if failed
        if (!$success) {
            throw new RuntimeException($reason);
        }
    }
}
