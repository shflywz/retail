<?php

namespace App\Modules\ControlPanel\Presentation\Controllers;

use Inertia\Inertia;
use Illuminate\Http\RedirectResponse;
use App\Http\Controllers\Controller;
use App\Modules\ControlPanel\Application\Commands\CreateControlPanel;
use App\Modules\ControlPanel\Application\Commands\UpdateControlPanel;
use App\Modules\ControlPanel\Application\Commands\DeleteControlPanel;
use App\Modules\ControlPanel\Application\Queries\ListControlPanels;
use App\Modules\ControlPanel\Presentation\Requests\StoreControlPanelRequest;
use App\Modules\ControlPanel\Presentation\Requests\UpdateControlPanelRequest;

class ControlPanelController extends Controller
{
    // public function index(ListControlPanels $query)
    // {
    //     return Inertia::render('ControlPanel/Index', [
    //         'items' => $query->handle(),
    //     ]);
    // }

    public function index()
    {
        return view('content', [
            'path' => 'Modules/control_panel/index',
        ]);
    }

    public function store(
        StoreControlPanelRequest $request,
        CreateControlPanel $command
    ): RedirectResponse {
        $command->handle($request->validated());

        return redirect()->back();
    }

    public function update(
        int $id,
        UpdateControlPanelRequest $request,
        UpdateControlPanel $command
    ): RedirectResponse {
        $command->handle($id, $request->validated());

        return redirect()->back();
    }

    public function destroy(
        int $id,
        DeleteControlPanel $command
    ): RedirectResponse {
        $command->handle($id);

        return redirect()->back();
    }

    public function daftarpegawai()
    {
        die;
    }
}
