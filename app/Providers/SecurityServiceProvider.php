<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use App\Auth\Application\Services\LoginService;

class SecurityServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->singleton(LoginService::class);
    }

    public function boot(): void
    {
        //
    }
}
