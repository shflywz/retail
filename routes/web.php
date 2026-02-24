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
    Route::patch('/profile', [MainController::class, 'updateProfile'])->name('profile.updateProfile');
    Route::delete('/profile', [MainController::class, 'destroy'])->name('profile.destroy');
    Route::post('/profile/document', [MainController::class, 'uploadDocument'])->name('profile.document');
    Route::get('/profile/document/download', [MainController::class, 'downloadDocument'])->name('profile.document.download');
    Route::get('/profile/document/getsignedurl', [MainController::class, 'getSignedUrl'])->name('profile.document.getsignedurl');

    // Master Data
    Route::get('/district', [MainController::class, 'getCity'])->name('getCity');
    Route::get('/country', [MainController::class, 'getCountry'])->name('getCountry');
    Route::get('/religion', [MainController::class, 'getReligion'])->name('getReligion');
    Route::get('/marriage', [MainController::class, 'getMarrigage'])->name('getMarrigage');
    Route::get('/regions', [MainController::class, 'getRegions'])->name('getRegions');
    Route::get('/subdistrict', [MainController::class, 'getSubdistrict'])->name('getSubdistrict');
    Route::get('/village', [MainController::class, 'getVillage'])->name('getVillage');
    Route::get('/jobs', [MainController::class, 'getJobs'])->name('getJobs');
    Route::get('/jobs_levels', [MainController::class, 'getJobsLevels'])->name('getJobsLevels');
    Route::get('/jobs_positions', [MainController::class, 'getJobsPositions'])->name('getJobsPositions');

    // Modules
    // Route::get('/{any}', [ControlPanelController::class, 'index'])->where('any', '^(?!api|login|logout).*$');
    // Route::get('/{any}', [MainController::class, '__invoke'])->where('any', '^(?!api|login|logout).*$');
    Route::any('/{any}', [MainController::class, '__invoke'])->where('any', '^(?!api|login|logout).*$');
});

require __DIR__.'/auth.php';
