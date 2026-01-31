<?php

use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Controllers
use App\Http\Controllers\ProfileController;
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
Route::get('/main', [MainController::class, 'index'])->name('main');

/*
|--------------------------------------------------------------------------
| Authenticated Area
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'verified'])->group(function () {
    // 🔹 Arahkan semua area yang sebelumnya ke DashboardController ke MainController
    Route::get('/main', [MainController::class, 'index'])->name('main');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
