<?php

namespace App\Auth\Application\DTO;

use Illuminate\Http\Request;

final class LoginData
{
    public function __construct(
        public readonly string $identity,
        public readonly string $password,
        public readonly bool $remember,
        public readonly string $ip,
        public readonly ?string $userAgent,
    ) {}

    public static function fromRequest(Request $request): self
    {
        return new self(
            identity: strtolower(trim($request->input('email'))),
            password: $request->input('password'),
            remember: (bool) $request->boolean('remember'),
            ip: $request->ip(),
            userAgent: $request->userAgent(),
        );
    }
}
