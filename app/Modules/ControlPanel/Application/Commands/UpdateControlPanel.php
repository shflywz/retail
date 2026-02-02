<?php

namespace App\Modules\ControlPanel\Application\Commands;

use App\Modules\ControlPanel\Infrastructure\Persistence\Repositories\ControlPanelRepository;

class UpdateControlPanel
{
    public function __construct(
        private readonly ControlPanelRepository $repository
    ) {}

    public function handle(int $id, array $data)
    {
        return $this->repository->update($id, $data);
    }
}
