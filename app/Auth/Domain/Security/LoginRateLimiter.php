<?php

namespace App\Auth\Domain\Security;

use Illuminate\Support\Facades\Redis;
use RuntimeException;

final class LoginRateLimiter
{
    private int $maxAttempts;
    private int $decaySeconds;

    public function __construct(int $maxAttempts = 5, int $decaySeconds = 300)
    {
        $this->maxAttempts = $maxAttempts;
        $this->decaySeconds = $decaySeconds;
    }

    /**
     * Generate Redis key based on identifier and IP
     */
    private function key(string $identifier, string $ip): string
    {
        return "login_attempt:" . md5($identifier . '|' . $ip);
    }

    /**
     * Hit limiter
     */
    public function hit(string $identifier, string $ip): void
    {
        // Key per email+IP
        $keyEmail = $this->key($identifier, $ip);
        $attempts = (int) Redis::incr($keyEmail);
        if (Redis::ttl($keyEmail) === -1) Redis::expire($keyEmail, $this->decaySeconds);
        if ($attempts > $this->maxAttempts) {
            $ttl = Redis::ttl($keyEmail);
            throw new RuntimeException("Too many login attempts for this email. Try again after {$ttl}s");
        }

        // Key global per IP
        $keyIp = "login_attempt_ip:" . md5($ip);
        $ipAttempts = (int) Redis::incr($keyIp);
        if (Redis::ttl($keyIp) === -1) Redis::expire($keyIp, $this->decaySeconds);
        if ($ipAttempts > ($this->maxAttempts * 5)) { // contoh: global 5x email limit
            $ttl = Redis::ttl($keyIp);
            throw new RuntimeException("Too many login attempts from this IP. Try again after {$ttl}s");
        }
    }

    /**
     * Clear limiter (on successful login)
     */
    public function clear(string $identifier, string $ip): void
    {
        Redis::del($this->key($identifier, $ip));
        Redis::del("login_attempt_ip:" . md5($ip));
    }

    /**
     * Check remaining attempts
     */
    public function remaining(string $identifier, string $ip): int
    {
        $attempts = (int) (Redis::get($this->key($identifier, $ip)) ?? 0);
        return max(0, $this->maxAttempts - $attempts);
    }

    /**
     * Get TTL remaining in seconds
     */
    public function ttl(string $identifier, string $ip): int
    {
        $ttl = Redis::ttl($this->key($identifier, $ip));
        return max(0, $ttl);
    }
}
