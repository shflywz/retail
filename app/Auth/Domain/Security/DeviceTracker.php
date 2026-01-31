<?php

namespace App\Auth\Domain\Security;

use App\Models\UserDevice;
use Illuminate\Support\Str;
use Illuminate\Support\Carbon;

final class DeviceTracker
{
    /**
     * Register device
     */
    public function registerDevice(int $uaid, string $userAgent, string $ip): UserDevice
    {
        $deviceId = $this->generateDeviceId($userAgent, $ip);

        $device = UserDevice::firstOrCreate(
            [
                'uaid' => $uaid,
                'device_id' => $deviceId,
            ],
            [
                'user_agent' => $userAgent,
                'ip_address' => $ip,
                'last_used_at' => Carbon::now(),
            ]
        );

        // Update last used time
        $device->last_used_at = Carbon::now();
        $device->save();

        return $device;
    }

    /**
     * Generate a device fingerprint from user agent + IP
     */
    private function generateDeviceId(string $userAgent, string $ip): string
    {
        return md5($userAgent . '|' . $ip);
    }
}
