<?php

namespace App\Models;

use CommonHelper;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class CommonModel
{
    // public static function getMenu()
    // {
    //     $query = DB::table('master_menu as a')
    //         ->leftJoin('master_submenu as b', function ($join) {
    //             $join->on('b.mmid', '=', 'a.mmid')
    //                 ->whereRaw('b.is_active = ?');
    //         })
    //         ->whereRaw('a.is_active = ?')
    //         ->orderBy('a.sort_order')
    //         ->select([
    //             'a.mmid',
    //             'a.name as menu_name',
    //             'a.icon',
    //             'a.route_name',
    //             'a.sort_order',
    //             'b.msid',
    //             'b.name as submenu_name',
    //             'b.route_name as submenu_route'
    //         ]);

    //     $query->addBinding(true, 'join');
    //     $query->addBinding(true, 'where');

    //     if (Auth::check() && Auth::user()->uaid === 1) {
    //         echo CommonHelper::_sqlDebug($query);
    //     }

    //     return $query->get();
    // }

    public static function getUser()
    {
        if(Auth::user()->uaid == 1) CommonHelper::enableDebug(true);

        $query = "SELECT * FROM users_app WHERE uaid = ?";
        $bindings = [1]; 

        return CommonHelper::getAll($query, $bindings);
    }

}// END OF CLASS