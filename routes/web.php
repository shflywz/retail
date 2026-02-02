<?php

use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Controllers
use App\Http\Controllers\MainController;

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
    // 🔹 Arahkan semua area yang sebelumnya ke DashboardController ke MainController
    Route::get('/main', [MainController::class, 'index'])->name('main');
    Route::get('/profile', [MainController::class, 'profile'])->name('profile');
    Route::patch('/profile', [MainController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [MainController::class, 'destroy'])->name('profile.destroy');

    // Route::get('/index', [ControlPanelController::class, 'index'])->name('index');
});

require __DIR__.'/auth.php';
