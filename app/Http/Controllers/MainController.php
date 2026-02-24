<?php

namespace App\Http\Controllers;

use CommonHelper;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use App\Models\CommonModel;
use App\Models\UsersBiodata;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\Str;
use App\Models\{
    MasterDistrict,
    MasterCountry,
    MasterReligion,
    MasterMarriage,
    MasterRegions,
    MasterSubdistrict,
    MasterVillage,
    MasterJobs,
    MasterJobsLevels,
    MasterJobsPositions
};
use App\Http\Requests\ProfileUpdateRequest;
use App\Services\ProfileService;

class MainController extends Controller
{
    protected CommonHelper $helper;
    protected CommonModel $common_model;

    public function __construct()
    {
        $this->common_model = new CommonModel();
        $this->helper = new CommonHelper();
    }

    public function authenticationCheck(): RedirectResponse
    {
        if (Auth::check()) {
            return redirect()->route('main');
        }

        return redirect()->route('login');
    }

    public function __invoke(Request $request, $any)
    {
        // Split the path into segments
        $segments = explode('/', $any);

        // Module name is the first segment
        $module = $segments[0] ?? null;
        if (!$module) {
            abort(404);
        }

        // Convert module name to studly case for namespace
        $moduleStudly = Str::studly($module);

        // Determine action (second segment, default 'index')
        $action = $segments[1] ?? 'index';
        // Remove the first two segments to get parameters
        $parameters = array_slice($segments, 2);

        // Build the controller class name
        // Assuming controllers are in App\Modules\{Module}\Presentation\Controllers\{Module}Controller
        $controllerClass = "App\\Modules\\{$moduleStudly}\\Presentation\\Controllers\\{$moduleStudly}Controller";
        if (!class_exists($controllerClass)) {
            abort(404, "Controller for module {$module} not found.");
        }

        $controller = app($controllerClass);

        if (!method_exists($controller, $action)) {
            abort(404, "Action {$action} not found in controller.");
        }

        // Call the controller action with parameters
        return app()->call([$controller, $action], $parameters);
    }

    public function index(Request $request)
    {
        $resMenu = $this->common_model->getMenus();

        $groupedMenus = [];

        // Simpan semua submenu sementara di array flat untuk lookup parent
        $submenusFlat = [];

        foreach ($resMenu as $row) {
            $mmid = $row->mmid;
            $msid = $row->msid;
            $msidParent = $row->msid_parent;

            // --- Menu Utama ---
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

            // --- Submenu ---
            if ($msid) {
                $submenusFlat[$msid] = [
                    'id' => $msid,
                    'name' => $row->submenu,
                    'icon' => $row->icon_submenu,
                    'type' => $row->type_submenu,
                    'route' => $row->route_submenu,
                    'url' => $row->url_submenu,
                    'target' => $row->target_submenu,
                    'expandable' => $row->expand_submenu,
                    'children' => [],
                    'parent' => $msidParent,  // simpan parent untuk nanti
                    'mmid' => $mmid,          // simpan mmid untuk assign ke menu utama
                ];
            }
        }

        // --- Assign submenus ke parent (rekursif) ---
        foreach ($submenusFlat as $id => $submenu) {
            if ($submenu['parent']) {
                $parentId = $submenu['parent'];

                // Jika parent belum ada, buat placeholder
                if (!isset($submenusFlat[$parentId])) {
                    $submenusFlat[$parentId] = [
                        'id' => $parentId,
                        'name' => 'Unknown',
                        'icon' => null,
                        'type' => null,
                        'route' => null,
                        'url' => null,
                        'target' => '_self',
                        'expandable' => false,
                        'children' => [],
                        'parent' => null,
                        'mmid' => $submenu['mmid'],
                    ];
                }

                $submenusFlat[$parentId]['children'][] = &$submenusFlat[$id];
            }
        }

        // --- Assign top-level submenus ke main menu ---
        foreach ($submenusFlat as $id => $submenu) {
            if ($submenu['parent'] === null) {
                $mmid = $submenu['mmid'];
                $groupedMenus[$mmid]['submenus'][] = $submenu;
            }
        }

        // --- Reindex main menu & submenus agar numeric ---
        foreach ($groupedMenus as &$menu) {
            $menu['submenus'] = array_values($menu['submenus']);
        }
        $groupedMenus = array_values($groupedMenus);

        return Inertia::render('MainContent', [
            'menus' => $groupedMenus,
        ]);
    }

    public function profile()
    {
        $auth = auth()->user();
        $idUser = $auth->uaid;
        $resBiodata = $this->common_model->getUserProfile($idUser);

        $profile = $resBiodata[0];

        // Generate signed URLs untuk setiap dokumen
        if (!empty($profile->data_dokumen)) {
            $dokumen = json_decode($profile->data_dokumen, true);
            if (is_array($dokumen)) {
                foreach ($dokumen as $type => &$items) {
                    if (is_array($items)) {
                        foreach ($items as &$item) {
                            if (!empty($item['file_url'])) {
                                $item['file_url_signed'] = URL::temporarySignedRoute(
                                    'profile.document.download',
                                    now()->addHours(1),
                                    ['path' => $item['file_url']]
                                );
                            }
                        }
                    }
                }
                $profile->data_dokumen = json_encode($dokumen);
            }
        }

        if (!empty($profile->foto_profil)) {
            $profile->foto_profil = asset(ltrim($profile->foto_profil, '/'));
        }
        if (!empty($profile->foto_sampul)) {
            $profile->foto_sampul = asset(ltrim($profile->foto_sampul, '/'));
        }

        return view('content', [
            'path' => '/profile',
            'data' => [
                'profile' => $profile
            ],
        ]);
    }

    public function updateProfile(ProfileUpdateRequest $request, ProfileService $service)
    {
        return response()->json(
            $service->update(auth()->user(), $request->validated())
        );
    }

    public function uploadDocument(Request $request)
    {
        try {
            $request->validate([
                'file' => 'required|file|mimes:jpg,jpeg,png,pdf|max:5120',
                'type' => 'required|string',
                'doc_id' => 'required|string'
            ]);

            $user = auth()->user();
            $file = $request->file('file');
            $type = $request->input('type');
            $docId = $request->input('doc_id');
            $extension = $file->getClientOriginalExtension();

            $filename = "{$type}_{$docId}.{$extension}";
            $relativePath = "{$user->uaid}/{$filename}";

            Storage::disk('private')->putFileAs($user->uaid, $file, $filename);

            $signedUrl = URL::temporarySignedRoute(
                'profile.document.download',
                now()->addHours(1),
                ['path' => $relativePath]
            );

            return response()->json([
                'url' => $signedUrl,
                'path' => $relativePath
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['error' => $e->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function downloadDocument(Request $request)
    {
        if (!$request->hasValidSignature()) {
            abort(401, 'Link tidak valid atau sudah kedaluwarsa.');
        }

        $path = $request->query('path');
        $user = auth()->user();

        // Gunakan uaid, bukan id
        if (!str_starts_with($path, $user->uaid . '/')) {
            abort(403);
        }

        if (!Storage::disk('private')->exists($path)) {
            abort(404, 'File tidak ditemukan.');
        }

        return Storage::disk('private')->response($path);
    }

    public function getSignedUrl(Request $request)
    {
        $request->validate([
            'path' => 'required|string'
        ]);

        $path = $request->query('path');
        $user = auth()->user();

        if (!str_starts_with($path, $user->uaid . '/')) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        if (!Storage::disk('private')->exists($path)) {
            return response()->json(['error' => 'File not found'], 404);
        }

        $signedUrl = URL::temporarySignedRoute(
            'profile.document.download',
            now()->addHours(1),
            ['path' => $path]
        );

        return response()->json(['signed_url' => $signedUrl]);
    }

    public function uploadAvatar(Request $request)
    {
        $user = Auth::user();
        $uaid = $user->uaid;

        $biodata = UsersBiodata::firstOrCreate(
            ['uaid' => $uaid],
            ['created_by' => $uaid]
        );

        $request->validate([
            'avatar' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120',
            'cover'  => 'nullable|image|mimes:jpeg,png,jpg,gif|max:10240',
        ]);

        $updated = false;

        // ================= AVATAR =================
        if ($request->hasFile('avatar')) {

            $this->helper->deleteIfExists($biodata->avatar_url);

            $res = $this->helper->compressAndSave(
                file: $request->file('avatar'),
                folder: 'avatars',
                filename: "avatar_$uaid",
                maxWidth: 512,
                quality: 70
            );

            $biodata->avatar_url = $res['url'];
            $updated = true;
        }

        // ================= COVER =================
        if ($request->hasFile('cover')) {

            $this->helper->deleteIfExists($biodata->banner_url);

            $res = $this->helper->compressAndSave(
                file: $request->file('cover'),
                folder: 'covers',
                filename: "cover_$uaid",
                maxWidth: 1280,
                quality: 75
            );

            $biodata->banner_url = $res['url'];
            $updated = true;
        }

        if ($updated) {
            $biodata->updated_by = $uaid;
            $biodata->save();

            return response()->json([
                'success' => true,
                'avatar' => $biodata->avatar_url,
                'banner' => $biodata->banner_url,
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Tidak ada file yang diupload.',
        ], 400);
    }

    public function getCity(Request $request)
    {
        return MasterDistrict::searchActive($request->q, 10, $request->country, $request->region, $request->id);
    }

    public function getCountry(Request $request)
    {
        return MasterCountry::searchActive($request->q, 10, $request->id);
    }

    public function getReligion(Request $request)
    {
        return MasterReligion::searchActive($request->q, 10, $request->id);
    }

    public function getMarrigage(Request $request)
    {
        return MasterMarriage::searchActive($request->q, 10, $request->id);
    }

    public function getRegions(Request $request)
    {
        return MasterRegions::searchActive($request->q, 10, $request->country, $request->id);
    }

    public function getSubdistrict(Request $request)
    {
        return MasterSubdistrict::searchActive($request->q, 10, $request->country, $request->region, $request->district, $request->id);
    }

    public function getVillage(Request $request)
    {
        return MasterVillage::searchActive($request->q, 10, $request->country, $request->region, $request->district, $request->subdistrict, $request->id);
    }

    public function getJobs(Request $request)
    {
        return MasterJobs::searchActive($request->q, 10, $request->id);
    }

    public function getJobsLevels(Request $request)
    {
        return MasterJobsLevels::searchActive($request->q, 10, $request->id);
    }

    public function getJobsPositions(Request $request)
    {
        return MasterJobsPositions::searchActive($request->q, 10, $request->level, $request->id);
    }

}//END OF CLASS
