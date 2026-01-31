<?php

namespace App\Shared\Security\OneTimeToken;

use DateTimeImmutable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * Persistence + atomicity layer.
 *
 * THIS is what guarantees "one-time".
 */
final class OneTimeTokenStore
{
    public function issue(
        string $purpose,
        ?string $subjectId,
        string $tokenHash,
        DateTimeImmutable $expiresAt
    ): void {
        DB::table('one_time_tokens')->insert([
            'id'         => (string) Str::uuid(),
            'purpose'    => $purpose,
            'subject_id' => $subjectId,
            'token_hash' => $tokenHash,
            'expires_at' => $expiresAt->format('Y-m-d H:i:s'),
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }

    /**
     * Atomic consume.
     *
     * Returns TRUE only once.
     */
    public function consume(
        string $purpose,
        ?string $subjectId,
        string $tokenHash
    ): bool {
        $affected = DB::update(
            <<<SQL
            UPDATE one_time_tokens
               SET used_at = NOW()
             WHERE token_hash = ?
               AND purpose = ?
               AND subject_id <=> ?
               AND used_at IS NULL
               AND expires_at > NOW()
             LIMIT 1
            SQL,
            [$tokenHash, $purpose, $subjectId]
        );

        return $affected === 1;
    }
}
