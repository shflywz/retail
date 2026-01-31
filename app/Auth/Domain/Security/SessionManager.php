<?php

namespace App\Auth\Domain\Security;

use Illuminate\Support\Facades\Redis;
use Illuminate\Support\Facades\Session;

final class SessionManager
{
    /**
     * Revoke all sessions for a given user (except current)
     */
    public function revokeAllOtherSessions(int $uaid): void
    {
        $currentId = Session::getId();
        $pattern = config('session.prefix', 'laravel') . ':session:*';

        $keys = Redis::keys($pattern);

        foreach ($keys as $key) {
            $payload = Redis::get($key);
            if (!$payload) continue;

            // Deserialize session
            $data = unserialize(base64_decode(substr($payload, 10))); 
            // Note: Laravel Redis session prefixing stores serialized session payload

            $userId = $data['login_web']['id'] ?? $data['login_web']['uaid'] ?? null;

            if ($userId === $uaid && !str_contains($key, $currentId)) {
                Redis::del($key);
            }
        }
    }
}
