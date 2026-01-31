<?php

namespace App\Shared\Security\OneTimeToken;

use App\Shared\Security\SecureToken;
use DateInterval;
use DateTimeImmutable;
use RuntimeException;

/**
 * Single entry point for one-time token lifecycle.
 *
 * Safe-by-default API:
 * - Fail closed
 * - Purpose-bound
 * - Reusable across modules
 */
final class OneTimeTokenService
{
    public function __construct(
        private OneTimeTokenStore $store
    ) {}

    /**
     * Issue a one-time token.
     *
     * Plain token is returned ONCE.
     */
    public function issue(
        string $purpose,
        ?string $subjectId,
        DateInterval $ttl
    ): string {
        $plainToken = SecureToken::generate();
        $hash       = SecureToken::hash($plainToken);

        $expiresAt = (new DateTimeImmutable())->add($ttl);

        $this->store->issue(
            purpose: $purpose,
            subjectId: $subjectId,
            tokenHash: $hash,
            expiresAt: $expiresAt
        );

        return $plainToken;
    }

    /**
     * Consume a token exactly once.
     *
     * @throws RuntimeException
     */
    public function consume(
        string $plainToken,
        string $purpose,
        ?string $subjectId
    ): void {
        $hash = SecureToken::hash($plainToken);

        $ok = $this->store->consume(
            purpose: $purpose,
            subjectId: $subjectId,
            tokenHash: $hash
        );

        if (!$ok) {
            throw new RuntimeException(
                'Invalid, expired, or already used one-time token.'
            );
        }
    }
}
