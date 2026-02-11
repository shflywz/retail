<?php

namespace App\Providers;

use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;
use App\Commands\SeedRun; // <- pastikan import command

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        // Daftarkan command custom untuk Artisan
        if ($this->app->runningInConsole()) {
            $this->commands([
                SeedRun::class,
            ]);
        }
    }
}
