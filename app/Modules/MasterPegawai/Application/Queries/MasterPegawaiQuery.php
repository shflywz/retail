<?php

namespace App\Modules\MasterPegawai\Application\Queries;

use App\Modules\MasterPegawai\Infrastructure\Persistence\Repositories\MasterPegawaiRepository;
use Illuminate\Pagination\LengthAwarePaginator;

class MasterPegawaiQuery
{
    protected $masterPegawaiRepository;

    function __construct(MasterPegawaiRepository $masterPegawaiRepository)
    {
        $this->masterPegawaiRepository = $masterPegawaiRepository;
    }

    /**
     * Eksekusi query dengan filter yang sudah divalidasi.
     *
     * @param array $filters
     * @param int $perPage Jumlah data per halaman (default 15)
     * @return LengthAwarePaginator
     */
    function getListPegawai(array $filters, int $perPage = 15): LengthAwarePaginator
    {
        // Delegasikan pencarian ke repository
        return $this->masterPegawaiRepository->getListPegawai($filters, $perPage);
    }
}