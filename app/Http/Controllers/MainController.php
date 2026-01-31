<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use App\Models\CommonModel;

class MainController extends Controller
{
    /**
     * Redirect user dari root
     */
    public function authenticationCheck(): RedirectResponse
    {
        if (Auth::check()) {
            return redirect()->route('main');
        }

        return redirect()->route('login');
    }

    /**
     * Halaman utama / dashboard user
     */
    public function index(Request $request)
    {
        $sessionUser = $request->session()->get('DATA_USER');
        // $resMenu = CommonModel::getMenu();
        $resUser = CommonModel::getUser();

        return Inertia::render('Landing', [
            'sessionUser' => $sessionUser,
            // 'menus' => $resMenu,
        ]);
    }
}
