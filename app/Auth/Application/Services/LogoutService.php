<?php

namespace App\Auth\Application\Services;

use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;
use App\Auth\Domain\Security\SessionManager;

final class LogoutService
{
    public function __construct(
        private readonly ?SessionManager $sessionManager = null
    ) {}

    /**
     * Logout current user
     *
     * @param bool $revokeAllDevices Jika true, logout semua session user
     */
    public function logoutCurrentUser(bool $revokeAllDevices = false): void
    {
        $user = Auth::user();

        if (!$user) {
            return;
        }

        $uaid = $user->uaid;

        // 🔹 Logout user saat ini
        Auth::logout();

        // 🔹 Invalidasi session dan regenerate CSRF token
        Session::invalidate();
        Session::regenerateToken();

        // 🔹 Optional: revoke semua session (selain current, tapi sekarang current sudah logout)
        if ($revokeAllDevices && $this->sessionManager) {
            $this->sessionManager->revokeAllOtherSessions($uaid);
        }
    }
}
