<?php

namespace App\Modules\ControlPanel\Application\Commands;

use App\Modules\ControlPanel\Infrastructure\Persistence\Repositories\ControlPanelRepository;

class DeleteControlPanel
{
    public function __construct(
        private readonly ControlPanelRepository $repository
    ) {}

    public function handle(int $id): void
    {
        $this->repository->delete($id);
    }
}
