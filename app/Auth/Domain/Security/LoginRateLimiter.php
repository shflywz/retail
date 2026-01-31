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
        $key = $this->key($identifier, $ip);

        // Increment hit count
        $attempts = (int) Redis::incr($key);

        // Set TTL jika key baru atau tidak punya TTL
        if (Redis::ttl($key) === -1) {
            Redis::expire($key, $this->decaySeconds);
        }

        // Throw exception jika melebihi limit
        if ($attempts > $this->maxAttempts) {
            $ttl = Redis::ttl($key);
            throw new RuntimeException(
                "Too many login attempts. Please try again after {$ttl} seconds."
            );
        }
    }

    /**
     * Clear limiter (on successful login)
     */
    public function clear(string $identifier, string $ip): void
    {
        Redis::del($this->key($identifier, $ip));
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
