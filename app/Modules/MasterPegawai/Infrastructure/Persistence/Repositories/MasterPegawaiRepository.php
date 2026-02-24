<?php

namespace App\Modules\MasterPegawai\Infrastructure\Persistence\Repositories;

use App\Modules\MasterPegawai\Infrastructure\Persistence\Models\MasterPegawaiModel;
use CommonHelper;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\UploadedFile;
use Exception;
use Illuminate\Support\Facades\Auth;

class MasterPegawaiRepository
{
    /**
     * Mendapatkan daftar pegawai dengan filter dan paginasi.
     *
     * @param array $filters
     * @param int $perPage
     * @return LengthAwarePaginator
     */
    protected $helper;

    public function __construct()
    {
        $this->helper = new CommonHelper();
    }

    public function getListPegawai(array $filters, int $perPage = 15, int $page = 1): LengthAwarePaginator
    {
        // if(optional(Auth::user())->uaid == 1) $this->helper->enableDebug(true);

        $query = MasterPegawaiModel::query();

        // Filter nama (case‑insensitive, partial match)
        if (!empty($filters['name'])) {
            $query->where('fullname', 'ILIKE', '%' . $filters['name'] . '%');
        }

        // Filter email
        if (!empty($filters['email'])) {
            $query->where('email', 'ILIKE', '%' . $filters['email'] . '%');
        }

        // Filter tanggal lahir (pencarian persis, jika input berupa tanggal)
        if (!empty($filters['tgl_lahir'])) {
            $query->whereDate('tanggal_lahir', '=', $filters['tgl_lahir']);
        }

        // Filter status dengan normalisasi
        if (!empty($filters['status'])) {
            $status = $this->normalizeStatus($filters['status']);
            $query->where('status', $status);
        }

        // Filter jabatan (kolom 'role')
        if (!empty($filters['jabatan'])) {
            $query->where('role', $filters['jabatan']);
        }

        // Filter posisi (jika ada kolom 'posisi' di database)
        if (!empty($filters['posisi']) && $this->columnExists('posisi')) {
            $query->where('posisi', $filters['posisi']);
        }

        // Debugging jika diaktifkan secara global
        if (CommonHelper::$debug) {
            $sql = $query->toSql();
            $bindings = $query->getBindings();
            echo CommonHelper::sqlDebug($sql, $bindings);
            die;
        }

        return $query->paginate($perPage);
    }

    /**
     * Mencari pegawai berdasarkan ID.
     *
     * @param int $id
     * @return MasterPegawaiModel|null
     */
    public function find(int $id): ?MasterPegawaiModel
    {
        return MasterPegawaiModel::find($id);
    }

    /**
     * Membuat pegawai baru beserta upload foto jika ada.
     *
     * @param array $data
     * @param UploadedFile|null $foto
     * @return MasterPegawaiModel
     * @throws Exception
     */
    public function create(array $data, ?UploadedFile $foto = null): MasterPegawaiModel
    {
        if ($foto) {
            $result = CommonHelper::compressAndSave(
                $foto,
                'foto_pegawai',          // folder
                $data['nip'] ?? null,     // nama file (opsional)
                800,                      // max width
                75,                       // quality
                'jpg',                    // format
                'public'                  // disk
            );
            $data['foto'] = $result['path']; // simpan path relatif, misal 'foto_pegawai/nama.jpg'
        }

        return MasterPegawaiModel::create($data);
    }

    /**
     * Memperbarui data pegawai.
     *
     * @param int $id
     * @param array $data
     * @param UploadedFile|null $foto
     * @return MasterPegawaiModel|null
     * @throws Exception
     */
    public function update(int $id, array $data, ?UploadedFile $foto = null): ?MasterPegawaiModel
    {
        $pegawai = $this->find($id);
        if (!$pegawai) {
            return null;
        }

        // Jika ada foto baru, hapus foto lama (jika ada) lalu simpan yang baru
        if ($foto) {
            if ($pegawai->foto) {
                CommonHelper::deleteIfExists($pegawai->foto);
            }

            $result = CommonHelper::compressAndSave(
                $foto,
                'foto_pegawai',
                $data['nip'] ?? $pegawai->nip,
                800,
                75,
                'jpg',
                'public'
            );
            $data['foto'] = $result['path'];
        }

        $pegawai->update($data);
        return $pegawai;
    }

    /**
     * Menghapus pegawai berdasarkan ID, sekaligus hapus foto.
     *
     * @param int $id
     * @return bool
     */
    public function delete(int $id): bool
    {
        $pegawai = $this->find($id);
        if (!$pegawai) {
            return false;
        }

        // Hapus foto jika ada
        if ($pegawai->foto) {
            CommonHelper::deleteIfExists($pegawai->foto);
        }

        return $pegawai->delete();
    }

    /**
     * Normalisasi input status menjadi nilai yang sesuai di database.
     *
     * @param string $status
     * @return string
     */
    private function normalizeStatus(string $status): string
    {
        $map = [
            't'        => 'Active',
            'f'        => 'Inactive',
            'active'   => 'Active',
            'inactive' => 'Inactive',
            '1'        => 'Active',
            '0'        => 'Inactive',
            'true'     => 'Active',
            'false'    => 'Inactive',
        ];

        $key = strtolower(trim($status));
        return $map[$key] ?? $status; // jika tidak dikenal, kembalikan aslinya (agar query tetap jalan, mungkin akan kosong)
    }

    /**
     * Memeriksa apakah kolom tertentu ada di tabel (untuk menghindari error).
     *
     * @param string $column
     * @return bool
     */
    private function columnExists(string $column): bool
    {
        // Bisa di-cache untuk performa, tapi sederhananya langsung cek schema
        try {
            return \Schema::hasColumn((new MasterPegawaiModel())->getTable(), $column);
        } catch (\Exception $e) {
            return false;
        }
    }
}