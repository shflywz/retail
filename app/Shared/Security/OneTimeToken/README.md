# One-Time Token Security Subsystem

This subsystem provides **secure, reusable, one-time tokens**
for sensitive operations such as:

- Password reset
- Email verification
- Magic login
- Sensitive action confirmation

## Security Guarantees

- Tokens are never stored in plaintext
- Tokens are single-use (atomic consume)
- Tokens expire automatically
- Safe against replay & race conditions
- Resistant to DB leaks

## Usage

### Issue token
```php
$token = $oneTimeToken->issue(
    purpose: 'reset_password',
    subjectId: $userId,
    ttl: new DateInterval('PT15M')
);
