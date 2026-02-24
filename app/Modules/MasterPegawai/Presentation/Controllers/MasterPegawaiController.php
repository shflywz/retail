<?php

namespace App\Modules\MasterPegawai\Presentation\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\MasterPegawai\Application\Queries\MasterPegawaiQuery;
use App\Modules\MasterPegawai\Presentation\Requests\MasterPegawaiRequest;
use Illuminate\Http\Request;

class MasterPegawaiController extends Controller
{
    protected $masterPegawaiQuery;

    public function __construct(MasterPegawaiQuery $masterPegawaiQuery)
    {
        $this->masterPegawaiQuery = $masterPegawaiQuery;
    }

    function daftar_pegawai()
    {
        return view('content', [
            'path' => 'Modules/master_pegawai/daftar_pegawai',
        ]);
    }

    public function list_pegawai(MasterPegawaiRequest $request)
    {
        $filters = $request->validated();

        $data = $this->masterPegawaiQuery->getListPegawai($filters);

        $data->transform(function ($item) {
            $item->birthInfo = $item->birthInfo;
            return $item;
        });

        return response()->json($data);
    }

}//END OF CLASS