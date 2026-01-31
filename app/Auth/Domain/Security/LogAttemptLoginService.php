<?php

namespace App\Auth\Domain\Security;

use App\Models\LogAttemptLoginModel;
use Illuminate\Support\Carbon;

final class LogAttemptLoginService
{
    /**
     * Log login attempt
     */
    public function log(
        int $uaid,          // user id dari users_app
        string $ip,
        string $userAgent,
        bool $success,
        string $email,
        string $reason
    ): void {
        LogAttemptLoginModel::create([
            'uaid' => ($uaid == 0 ? null : $uaid),
            'identity' => $email,
            'fail_reason' => $uaid == 0 ? 'User Not Found' : $reason,
            'ip_address' => $ip,
            'user_agent' => $userAgent,
            'is_success' => $success,
            'attempt_time' => Carbon::now(),
        ]);
    }
}
