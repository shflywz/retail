<?php

namespace App\Shared\Security;

use Illuminate\Support\Facades\Crypt;
use RuntimeException;

/**
 * Reversible encryption utility.
 *
 * - NOT authentication
 * - NOT token logic
 */
final class Encryption
{
    public static function encrypt(string $value): string
    {
        return Crypt::encryptString($value);
    }

    public static function decrypt(string $payload): string
    {
        try {
            return Crypt::decryptString($payload);
        } catch (\Throwable) {
            throw new RuntimeException('Invalid encrypted payload.');
        }
    }
}
