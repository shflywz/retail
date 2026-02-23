<?php

namespace App\Modules\ControlPanel\Application\Queries;

use App\Modules\ControlPanel\Infrastructure\Persistence\Models\ControlPanelModel;
use Illuminate\Support\Collection;

class SearchControlPanels
{
    public function handle(string $keyword): Collection
    {
        return ControlPanelModel::query()
            ->where('name', 'like', "%{$keyword}%")
            ->orWhere('slug', 'like', "%{$keyword}%")
            ->get();
    }
}
