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

    function list_pegawai(MasterPegawaiRequest $request)
    {
        $validated = $request->validated();

        // Filter adalah semua field kecuali page dan per_page
        $filters = collect($validated)->except(['page', 'per_page'])->toArray();
        $page = $validated['page'] ?? 1;
        $perPage = $validated['per_page'] ?? 15;

        $data = $this->masterPegawaiQuery->getListPegawai($filters, $perPage, $page);

        // Transformasi data di dalam paginator
        $data->getCollection()->transform(function ($item) {
            $item->birthInfo = $item->birthInfo ?? 
                trim(($item->tempat_lahir ?? '') . ($item->tempat_lahir && $item->tanggal_lahir ? ', ' : '') . ($item->tanggal_lahir ?? ''));
            return $item;
        });

        return response()->json($data);
    }

}//END OF CLASS