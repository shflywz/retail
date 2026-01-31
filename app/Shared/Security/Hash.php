<?php

namespace App\Shared\Security;

use Illuminate\Support\Facades\Hash as LaravelHash;

/**
 * Low-level hashing primitive.
 *
 * - Stateless
 * - Context-free
 * - Suitable for passwords, tokens, secrets
 */
final class Hash
{
    public static function make(string $value): string
    {
        return LaravelHash::make($value);
    }

    public static function verify(string $value, string $hash): bool
    {
        return LaravelHash::check($value, $hash);
    }
}
