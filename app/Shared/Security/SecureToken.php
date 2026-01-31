<?php

namespace App\Shared\Security;

/**
 * Cryptographically secure token primitive.
 *
 * Responsibilities:
 * - Secure randomness
 * - Token hashing
 * - Constant-time comparison
 */
final class SecureToken
{
    /**
     * Generate cryptographically secure random token.
     *
     * Default: 32 bytes = 256-bit entropy
     */
    public static function generate(int $bytes = 32): string
    {
        return bin2hex(random_bytes($bytes));
    }

    /**
     * Hash token using HMAC + application key.
     *
     * Safe against DB leaks & rainbow tables.
     */
    public static function hash(string $token): string
    {
        return hash_hmac('sha256', $token, config('app.key'));
    }

    /**
     * Constant-time comparison.
     */
    public static function equals(string $plain, string $hashed): bool
    {
        return hash_equals($hashed, self::hash($plain));
    }
}
