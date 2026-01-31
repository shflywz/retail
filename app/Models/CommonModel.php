<?php

namespace App\Models;

use Illuminate\Support\Facades\DB;

class CommonModel
{
    public static function getSubmenu($menuId)
    {
        return DB::table('submenus')->where('menu_id', $menuId)->orderBy('urutan')->get();
    }
}
