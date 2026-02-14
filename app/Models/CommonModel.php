<?php

namespace App\Models;

use CommonHelper;
use Illuminate\Support\Facades\Auth;

class CommonModel
{
    protected $helper;

    public function __construct()
    {
        $this->helper = new CommonHelper();
    }

    public function getMenus()
    {
        $query = "SELECT 
                    a.mmid, a.name as menu, a.icon as icon_menu, a.route_name as route_menu, a.url as url_menu, a.target as target_menu, a.is_expandable as expand_menu,
                    b.msid, msid_parent, b.name as submenu, b.icon as icon_submenu, b.link_type as type_submenu, b.route_name as route_submenu, b.url as url_submenu, b.target as target_submenu, b.is_expandable as expand_submenu
                FROM master_menu a 
                LEFT JOIN master_submenu b ON b.mmid = a.mmid AND b.is_active IS TRUE
                WHERE a.is_active IS TRUE
                ORDER BY a.sort_order, b.sort_order ASC";

        return $this->helper->getAll($query, []);
    }

    public function getUserProfile($idUser)
    {
        // if(optional(Auth::user())->uaid == 1) $this->helper->enableDebug(true);

        $query = "SELECT * FROM view_biodata WHERE id_user = ?";

        return $this->helper->getAll($query, [$idUser]);
    }

    public function getFullname($idUser)
    {
        // if(optional(Auth::user())->uaid == 1) $this->helper->enableDebug(true);

        $query = "SELECT COALESCE(title_prefix, null) || ' ' || COALESCE(fullname, null) || ' ' || COALESCE(title_suffix, null) AS nama_lengkap FROM users_biodata WHERE uaid = ?";

        return $this->helper->getOne($query, [$idUser]);
    }
}
