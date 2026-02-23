<?php

namespace App\Modules\ControlPanel\Application\Queries;

use App\Modules\ControlPanel\Infrastructure\Persistence\Models\ControlPanelModel;

class GetControlPanel
{
    public function handle(int $id): ControlPanelModel
    {
        return ControlPanelModel::findOrFail($id);
    }
}
