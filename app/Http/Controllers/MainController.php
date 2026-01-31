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
        $resMenu = CommonModel::getMenus();

        $groupedMenus = [];

        // Iterasi semua baris
        foreach ($resMenu as $row) {
            $mmid = $row->mmid;
            $msid = $row->msid;
            $msidParent = $row->msid_parent;

            // Tambahkan menu utama jika belum ada
            if (!isset($groupedMenus[$mmid])) {
                $groupedMenus[$mmid] = [
                    'id' => $mmid,
                    'name' => $row->menu,
                    'icon' => $row->icon_menu,
                    'route' => $row->route_menu,
                    'url' => $row->url_menu,
                    'target' => $row->target_menu,
                    'expandable' => $row->expand_menu,
                    'submenus' => []
                ];
            }

            // Jika ada submenu
            if ($msid) {
                // Submenu utama (msid_parent = NULL)
                if ($msidParent === NULL) {
                    if (!isset($groupedMenus[$mmid]['submenus'][$msid])) {
                        $groupedMenus[$mmid]['submenus'][$msid] = [
                            'id' => $msid,
                            'name' => $row->submenu,
                            'icon' => $row->icon_submenu,
                            'type' => $row->type_submenu,
                            'route' => $row->route_submenu,
                            'url' => $row->url_submenu,
                            'target' => $row->target_submenu,
                            'expandable' => $row->expand_submenu,
                            'children' => []
                        ];
                    }
                } else {
                    // Child submenu
                    $groupedMenus[$mmid]['submenus'][$msidParent]['children'][] = [
                        'id' => $msid,
                        'name' => $row->submenu,
                        'icon' => $row->icon_submenu,
                        'type' => $row->type_submenu,
                        'route' => $row->route_submenu,
                        'url' => $row->url_submenu,
                        'target' => $row->target_submenu,
                        'expandable' => $row->expand_submenu,
                    ];
                }
            }
        }

        // Reindex submenus agar numeric
        foreach ($groupedMenus as &$menu) {
            $menu['submenus'] = array_values($menu['submenus']);
        }

        $groupedMenus = array_values($groupedMenus);
        
        return Inertia::render('Landing', [
            'menus' => $groupedMenus,
        ]);
    }
}
