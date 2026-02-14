<?php

use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Controllers
use App\Http\Controllers\MainController;
use App\Modules\ControlPanel\Presentation\Controllers\ControlPanelController;

/*
|--------------------------------------------------------------------------
| Entry Point
|--------------------------------------------------------------------------
*/
Route::get('/', [MainController::class, 'authenticationCheck']);

// /*
// |--------------------------------------------------------------------------
// | Public Landing
// |--------------------------------------------------------------------------
// */
// Route::get('/main', [MainController::class, 'index'])->name('main');

/*
|--------------------------------------------------------------------------
| Authenticated Area
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/main', [MainController::class, 'index'])->name('main');
    Route::get('/profile', [MainController::class, 'profile'])->name('profile');
    Route::post('/profile/avatar', [MainController::class, 'uploadAvatar'])->name('profile.avatar');
    Route::patch('/profile', [MainController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [MainController::class, 'destroy'])->name('profile.destroy');

    // Modules
    Route::get('/{any}', [ControlPanelController::class, 'index'])->where('any', '^(?!api|login|logout).*$');
});

require __DIR__.'/auth.php';
