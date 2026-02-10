<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Auth\Application\Services\LoginService;
use App\Auth\Application\Services\LogoutService;
use App\Auth\Application\DTO\LoginData;
use Illuminate\Http\RedirectResponse;

final class AuthenticatedSessionController extends Controller
{
    public function __construct(
        private readonly LoginService $loginService,
        private readonly LogoutService $logoutService
    ) {}

    public function create()
    {
        return inertia('Auth/Login');
    }

    public function store(LoginRequest $request): RedirectResponse
    {
        $loginData = LoginData::fromRequest($request);

        $result = $this->loginService->login($loginData);
        if ($result['status'] === 'error') {
            return back()->with('response', $result);
        }

        return redirect()->intended('/main');
    }

    public function destroy(): RedirectResponse
    {
        $this->logoutService->logoutCurrentUser(true);

        return redirect('/');
    }
}
