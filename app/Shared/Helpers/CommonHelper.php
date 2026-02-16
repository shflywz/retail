<?php

namespace App\Shared\Helpers;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class CommonHelper
{
    /**
     * Debug global: jika true, semua query akan dicetak otomatis.
     */
    public static bool $debug = false;

    /**
     * Aktifkan atau matikan debug global.
     */
    public static function enableDebug(bool $enable = true): void
    {
        self::$debug = $enable;
    }

    /**
     * Debug SQL query dengan bindings, output HTML modern.
     *
     * @param string $query
     * @param array $bindings
     * @return string
     */
    public static function sqlDebug(string $query, array $bindings = []): string
    {
        $displayQuery = $query;

        // Replace placeholder ? dengan binding, tapi query tetap utuh
        if (!empty($bindings)) {
            $i = 0;
            $displayQuery = preg_replace_callback('/\?/', function ($matches) use ($bindings, &$i) {
                $b = $bindings[$i] ?? '';
                $i++;
                if (is_bool($b)) return $b ? 'TRUE' : 'FALSE';
                if ($b === null) return 'NULL';
                if (is_string($b)) return "'" . addslashes($b) . "'";
                return $b;
            }, $displayQuery);
        }

        // Line break di keyword SQL
        $pattern = '/\b(SELECT|FROM|LEFT JOIN|RIGHT JOIN|INNER JOIN|WHERE|ORDER BY|GROUP BY|HAVING|LIMIT|ON|AND|OR|AS)\b/i';
        $displayQuery = preg_replace($pattern, "\n$1", $displayQuery);
        $displayQuery = trim($displayQuery);

        // Bindings HTML
        $bindingsHtml = '';
        if (!empty($bindings)) {
            $bindingsHtml .= "<div class='sql-bindings'><strong>Bindings:</strong><br>";
            foreach ($bindings as $i => $b) {
                $bindingsHtml .= "  [$i] => " . htmlspecialchars((string)$b) . "<br>";
            }
            $bindingsHtml .= "</div>";
        }

        return <<<HTML
            <div style="
                background:#f0f2f5;
                padding:16px;
                border-radius:12px;
                box-shadow:0 4px 12px rgba(0,0,0,0.12);
                font-family: 'SF Mono', 'Menlo', monospace;
                font-size:14px;
                line-height:1.5;
                overflow:auto;
                color:#1c1e21;
                word-wrap:break-word;
            ">
            <div style="font-weight:bold;margin-bottom:8px;color:#007aff;">DEBUG :</div>
            <pre style="margin:0;">$displayQuery</pre>
            $bindingsHtml
            </div>
            HTML;
    }

    /**
     * Ambil semua data dari query.
     *
     * @param string $query
     * @param array $bindings
     * @return array
     */
    public static function getAll(string $query, array $bindings = []): array
    {
        if (self::$debug) {
            echo self::sqlDebug($query, $bindings);
        }

        return DB::select($query, $bindings);
    }

    /**
     * Ambil satu baris dari query.
     *
     * @param string $query
     * @param array $bindings
     * @return object|null
     */
    public static function getOne(string $query, array $bindings = [])
    {
        if (self::$debug) {
            echo self::sqlDebug($query, $bindings);
        }

        $result = DB::select($query, $bindings);
        return $result[0] ?? null;
    }

    public static function compressAndSave(
        $file,
        string $folder,
        string $filename = null,
        int $maxWidth = 1024,
        int $quality = 75,
        string $format = 'jpg',
        string $disk = 'public'
    ) {
        if (!$file) return null;

        if (!str_starts_with($file->getMimeType(), 'image/')) {
            throw new \Exception('File bukan gambar valid');
        }

        if (!$filename) {
            $filename = uniqid('img_');
        }

        $filename = pathinfo($filename, PATHINFO_FILENAME) . '.' . $format;

        Storage::disk($disk)->makeDirectory($folder);

        if (Storage::disk($disk)->exists("$folder/$filename")) {
            $filename = pathinfo($filename, PATHINFO_FILENAME)
                . '_' . time() . '.' . $format;
        }

        $manager = new ImageManager(new Driver());

        $image = $manager->read($file);

        // resize proporsional
        if ($image->width() > $maxWidth) {
            $image = $image->scale(width: $maxWidth);
        }

        // encode sesuai format
        $encoded = $image->encodeByExtension($format, quality: $quality);

        $path = "$folder/$filename";

        Storage::disk($disk)->put($path, (string) $encoded);

        return [
            'path' => $path,
            // 'url'  => Storage::disk($disk)->url($path)
            'url' => '/storage/' . $path
        ];
    }

    /**
     * Hapus file jika ada
     */
    public static function deleteIfExists(?string $url, string $disk = 'public')
    {
        if (!$url) return;

        $path = str_replace('/storage/', '', $url);

        if (Storage::disk($disk)->exists($path)) {
            Storage::disk($disk)->delete($path);
        }
    }
}//END OF CLASS
