<?php

namespace App\Helpers\tokenCore;

class tokenSettings {
    public static function settingToken( $token ): void {
        setcookie("_sess_auth", $token, 0, '/');
    }
}
