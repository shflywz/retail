<?php

namespace App\Modules\ControlPanel\Application\Queries;

use App\Modules\ControlPanel\Infrastructure\Persistence\Models\ControlPanelModel;
use Illuminate\Support\Collection;

class ListControlPanels
{
    public function handle(): Collection
    {
        return ControlPanelModel::query()->latest()->get();
    }
}
