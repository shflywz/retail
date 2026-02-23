<?php

namespace App\Modules\ControlPanel\Application\Commands;

use App\Modules\ControlPanel\Infrastructure\Persistence\Repositories\ControlPanelRepository;

class CreateControlPanel
{
    public function __construct(
        private readonly ControlPanelRepository $repository
    ) {}

    public function handle(array $data)
    {
        return $this->repository->create($data);
    }
}
