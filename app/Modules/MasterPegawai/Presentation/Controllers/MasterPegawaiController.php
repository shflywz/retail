<?php

namespace App\Modules\MasterPegawai\Presentation\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class MasterPegawaiController extends Controller
{
    public function daftar_pegawai()
    {
        return view('content', [
            'path' => 'Modules/master_pegawai/daftar_pegawai',
        ]);
    }

}