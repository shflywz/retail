<?php

namespace App\Modules\ControlPanel\Infrastructure\Persistence\Repositories;

use App\Modules\ControlPanel\Infrastructure\Persistence\Models\ControlPanelModel;

class ControlPanelRepository
{
    public function create(array $data): ControlPanelModel
    {
        return ControlPanelModel::create($data);
    }

    public function update(int $id, array $data): ControlPanelModel
    {
        $model = ControlPanelModel::findOrFail($id);
        $model->update($data);

        return $model;
    }

    public function delete(int $id): void
    {
        ControlPanelModel::query()->where('id', $id)->delete();
    }
}
